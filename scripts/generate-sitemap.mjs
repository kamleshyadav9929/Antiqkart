import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function loadEnvFile(filePath) {
  const env = {};
  if (!fs.existsSync(filePath)) return env;
  const content = fs.readFileSync(filePath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, "");
    env[key] = val;
  }
  return env;
}

const fileEnv = loadEnvFile(path.join(rootDir, ".env"));
const siteUrl = (
  process.env.VITE_SITE_URL ||
  fileEnv.VITE_SITE_URL ||
  "https://antiqkart.netlify.app"
).replace(/\/+$/, "");
const supabaseUrl = (
  process.env.VITE_SUPABASE_URL ||
  fileEnv.VITE_SUPABASE_URL ||
  ""
).replace(/\/+$/, "");
const supabaseAnonKey =
  process.env.VITE_SUPABASE_ANON_KEY || fileEnv.VITE_SUPABASE_ANON_KEY || "";

const today = new Date().toISOString().split("T")[0];

const staticRoutes = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/shop", changefreq: "daily", priority: "0.9" },
  { path: "/products", changefreq: "daily", priority: "0.8" },
  { path: "/states", changefreq: "weekly", priority: "0.8" },
  { path: "/collections", changefreq: "weekly", priority: "0.8" },
  { path: "/festive-specials", changefreq: "weekly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.5" },
  { path: "/contact", changefreq: "monthly", priority: "0.5" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
];

function slugify(name) {
  return String(name).toLowerCase().trim().replace(/\s+/g, "-");
}

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function fetchTable(table, select) {
  if (!supabaseUrl || !supabaseAnonKey) return [];
  const url = `${supabaseUrl}/rest/v1/${table}?select=${encodeURIComponent(select)}`;
  const res = await fetch(url, {
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
    },
  });
  if (!res.ok) {
    throw new Error(`Supabase ${table} HTTP ${res.status}`);
  }
  return await res.json();
}

async function main() {
  const urls = staticRoutes.map((route) => ({
    loc: `${siteUrl}${route.path}`,
    lastmod: today,
    changefreq: route.changefreq,
    priority: route.priority,
  }));

  try {
    const [states, collections, festivals] = await Promise.all([
      fetchTable("states", "name"),
      fetchTable("collections", "name"),
      fetchTable("festivals", "slug"),
    ]);

    for (const s of states) {
      if (!s?.name) continue;
      urls.push({
        loc: `${siteUrl}/states/${encodeURIComponent(slugify(s.name))}`,
        lastmod: today,
        changefreq: "weekly",
        priority: "0.7",
      });
    }

    for (const c of collections) {
      if (!c?.name) continue;
      urls.push({
        loc: `${siteUrl}/collections/${encodeURIComponent(slugify(c.name))}`,
        lastmod: today,
        changefreq: "weekly",
        priority: "0.7",
      });
    }

    for (const f of festivals) {
      if (!f?.slug) continue;
      urls.push({
        loc: `${siteUrl}/festive-specials/${encodeURIComponent(f.slug)}`,
        lastmod: today,
        changefreq: "weekly",
        priority: "0.7",
      });
    }

    console.log(
      `Fetched ${states.length} states, ${collections.length} collections, ${festivals.length} festivals.`
    );
  } catch (err) {
    console.warn(
      `Could not fetch dynamic routes from Supabase (${err.message}). Writing static sitemap entries.`
    );
  }

  const seen = new Set();
  const deduped = urls.filter((entry) => {
    if (seen.has(entry.loc)) return false;
    seen.add(entry.loc);
    return true;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${deduped
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  const outPath = path.join(rootDir, "public", "sitemap.xml");
  fs.writeFileSync(outPath, xml, "utf8");
  console.log(`Generated ${outPath} with ${deduped.length} URLs.`);
}

main();
