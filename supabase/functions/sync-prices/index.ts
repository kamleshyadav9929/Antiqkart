import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const AMAZON_DOMAIN = "amazon.in";
const KEEPA_INDIA_DOMAIN_ID = 10; // Keepa domain 10 = amazon.in

interface ProductRow {
  id: string;
  name: string;
  price: number | null;
  asin: string | null;
  affiliate_link: string;
  price_updated_at: string | null;
}

const ASIN_REGEX = /(?:\/dp\/|\/gp\/product\/|\/product\/|[?&]asin=)([A-Z0-9]{10})/i;

async function resolveAsin(link: string): Promise<string | null> {
  const direct = link.match(ASIN_REGEX);
  if (direct?.[1]) return direct[1].toUpperCase();

  // Follow short links (e.g., amzn.to) to extract the canonical /dp/ASIN
  try {
    const res = await fetch(link, { method: "HEAD", redirect: "follow" });
    const matched = res.url.match(ASIN_REGEX);
    if (matched?.[1]) return matched[1].toUpperCase();
  } catch {
    // Ignore redirect resolution errors
  }
  return null;
}

async function fetchPriceRainforest(
  asin: string,
  apiKey: string
): Promise<number | null> {
  const url = new URL("https://api.rainforestapi.com/request");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("type", "product");
  url.searchParams.set("amazon_domain", AMAZON_DOMAIN);
  url.searchParams.set("asin", asin);

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Rainforest HTTP ${res.status}`);
  }
  const data = await res.json();
  const value =
    data?.product?.buybox_winner?.price?.value ??
    data?.product?.price?.value ??
    null;

  return typeof value === "number" && value > 0 ? Math.round(value) : null;
}

async function fetchPriceKeepa(
  asin: string,
  apiKey: string
): Promise<number | null> {
  const url = new URL("https://api.keepa.com/product");
  url.searchParams.set("key", apiKey);
  url.searchParams.set("domain", String(KEEPA_INDIA_DOMAIN_ID));
  url.searchParams.set("asin", asin);
  url.searchParams.set("stats", "1");

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Keepa HTTP ${res.status}`);
  }
  const data = await res.json();
  const product = data?.products?.[0];
  const current: number[] | undefined = product?.stats?.current;
  if (!Array.isArray(current)) return null;

  // Keepa index 0 = Amazon price, 1 = Marketplace New price (stored in paise; -1 = unavailable)
  const raw =
    current[0] && current[0] > 0
      ? current[0]
      : current[1] && current[1] > 0
      ? current[1]
      : null;

  return raw ? Math.round(raw / 100) : null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { status: 200 });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const syncSecret = Deno.env.get("SYNC_SECRET") || serviceRoleKey;
  const rainforestKey = Deno.env.get("RAINFOREST_API_KEY");
  const keepaKey = Deno.env.get("KEEPA_API_KEY");

  const authHeader = req.headers.get("Authorization")?.replace("Bearer ", "");
  if (!syncSecret || authHeader !== syncSecret) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (!supabaseUrl || !serviceRoleKey) {
    return new Response(
      JSON.stringify({ error: "Missing Supabase environment variables" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  if (!rainforestKey && !keepaKey) {
    return new Response(
      JSON.stringify({
        error: "Set either RAINFOREST_API_KEY or KEEPA_API_KEY secret",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  let batchSize = 25;
  let staleHours = 12;
  try {
    const body = await req.json();
    if (typeof body?.batchSize === "number") batchSize = body.batchSize;
    if (typeof body?.staleHours === "number") staleHours = body.staleHours;
  } catch {
    // Use defaults if no JSON body provided
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey);
  const cutoffIso = new Date(
    Date.now() - staleHours * 60 * 60 * 1000
  ).toISOString();

  const { data: products, error: fetchError } = await supabase
    .from("products")
    .select("id, name, price, asin, affiliate_link, price_updated_at")
    .or(`price_updated_at.is.null,price_updated_at.lt.${cutoffIso}`)
    .order("price_updated_at", { ascending: true, nullsFirst: true })
    .limit(batchSize);

  if (fetchError) {
    return new Response(JSON.stringify({ error: fetchError.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const summary = {
    provider: rainforestKey ? "rainforest" : "keepa",
    checked: products?.length ?? 0,
    updated: 0,
    skipped: 0,
    errors: [] as Array<{ id: string; reason: string }>,
  };

  for (const row of (products as ProductRow[]) ?? []) {
    try {
      const asin = row.asin || (await resolveAsin(row.affiliate_link));
      if (!asin) {
        summary.skipped++;
        summary.errors.push({ id: row.id, reason: "Could not resolve ASIN" });
        continue;
      }

      const livePrice = rainforestKey
        ? await fetchPriceRainforest(asin, rainforestKey)
        : await fetchPriceKeepa(asin, keepaKey!);

      const updatePayload: Record<string, unknown> = {
        asin,
        price_updated_at: new Date().toISOString(),
      };
      if (livePrice !== null) {
        updatePayload.price = livePrice;
      }

      const { error: updateError } = await supabase
        .from("products")
        .update(updatePayload)
        .eq("id", row.id);

      if (updateError) {
        summary.errors.push({ id: row.id, reason: updateError.message });
      } else {
        summary.updated++;
      }
    } catch (err) {
      summary.errors.push({
        id: row.id,
        reason: err instanceof Error ? err.message : "Unknown error",
      });
    }
  }

  return new Response(JSON.stringify(summary), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
});
