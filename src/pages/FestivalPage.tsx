import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd, toAbsoluteUrl } from "../config/site";
import { supabase } from "../lib/supabaseClient";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import { Product } from "../context/cart-context";
import { Gift } from "lucide-react";

interface Festival {
  id: number;
  name: string;
  banner_image: string;
}

const FestivalPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [festival, setFestival] = useState<Festival | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFestivalData = async () => {
      if (!slug) return;
      setLoading(true);

      const { data: festivalData, error: festivalError } = await supabase
        .from("festivals")
        .select("id, name, banner_image")
        .eq("slug", slug)
        .single();

      if (festivalError || !festivalData) {
        console.error("Error fetching festival:", festivalError?.message);
        setLoading(false);
        return;
      }
      setFestival(festivalData);

      const { data: productsData, error: productsError } = await supabase
        .from("products")
        .select("id, name, image, price, affiliate_link, rating")
        .eq("festival_id", festivalData.id);

      if (productsError) {
        console.error(
          "Error fetching products for festival:",
          productsError.message
        );
        setProducts([]);
      } else {
        setProducts((productsData as Product[]) || []);
      }
      setLoading(false);
    };

    fetchFestivalData();
  }, [slug]);

  const readableFestival =
    festival?.name ||
    (slug
      ? slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
      : "Festive Specials");
  const canonicalPath = slug
    ? `/festive-specials/${slug}`
    : "/festive-specials";

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title={`${readableFestival} — Festive Handicrafts & Gifts`}
        description={`Celebrate ${readableFestival} with curated Indian handicrafts, festive home decor, brassware, and thoughtful artisan gifts.`}
        canonicalPath={canonicalPath}
        image={festival?.banner_image}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: readableFestival,
            url: toAbsoluteUrl(canonicalPath),
          },
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Festive Specials", path: "/festive-specials" },
            { name: readableFestival, path: canonicalPath },
          ]),
        ]}
      />
      <Navbar />
      <main className="flex-grow">
        <Layout>
          <div className="pt-6 pb-10">
            {loading && !festival ? (
              <div className="h-[42vh] bg-[#EDF1EA] rounded-2xl animate-pulse" />
            ) : festival ? (
              <section className="relative h-[42vh] rounded-2xl overflow-hidden shadow-[var(--shadow-card)] bg-[#EDF1EA]">
                <img
                  src={festival.banner_image}
                  alt={festival.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#0A110E]/45" />
                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white p-6">
                  <span className="font-hand text-3xl font-bold text-[#FEF3C7] mb-1">
                    festive edition
                  </span>
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white">
                    {festival.name}
                  </h1>
                </div>
              </section>
            ) : null}
          </div>

          <div className="pb-14">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {Array.from({ length: 12 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={{ ...product, id: product.id.toString() }}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 px-6 bg-white rounded-2xl shadow-[var(--shadow-card)] max-w-lg mx-auto">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#FEF3C7] flex items-center justify-center text-[#D97706] mb-4">
                  <Gift size={24} />
                </div>
                <h2 className="text-2xl font-display font-bold text-[#0F172A]">
                  No Products Found
                </h2>
                <p className="mt-2 text-sm text-[#526058] max-w-md mx-auto">
                  We are still curating products for this collection. Please
                  check back soon!
                </p>
              </div>
            )}
          </div>
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

export default FestivalPage;
