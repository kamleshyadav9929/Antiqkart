import React from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd, toAbsoluteUrl } from "../config/site";
import { Product } from "../context/cart-context";

interface State {
  id: string;
  name: string;
  image: string;
}

const StatePage: React.FC = () => {
  const { stateName } = useParams<{ stateName: string }>();
  const [state, setState] = React.useState<State | null>(null);
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchStateAndProducts = async () => {
      setLoading(true);
      const { data: states } = await supabase
        .from("states")
        .select("*")
        .ilike("name", stateName?.replace(/-/g, " ") || "");
      const foundState = states?.[0] || null;
      setState(foundState);

      if (foundState) {
        const { data: productsData } = await supabase
          .from("products")
          .select("*, collections(name)")
          .eq("state_id", foundState.id);
        setProducts(productsData || []);
      } else {
        setProducts([]);
      }
      setLoading(false);
    };
    fetchStateAndProducts();
  }, [stateName]);

  const readableState =
    state?.name ||
    (stateName
      ? stateName
          .replace(/-/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase())
      : "Indian State");
  const canonicalPath = stateName ? `/states/${stateName}` : "/states";

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title={`${readableState} Handicrafts & Regional Art`}
        description={`Explore authentic ${readableState} handicrafts, traditional art, textiles, and antiques curated from local artisans on AntiqKart.`}
        canonicalPath={canonicalPath}
        image={state?.image}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${readableState} Handicrafts`,
            url: toAbsoluteUrl(canonicalPath),
          },
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "States", path: "/states" },
            { name: readableState, path: canonicalPath },
          ]),
        ]}
      />
      <Navbar />
      <main className="flex-grow py-10 md:py-14">
        <Layout>
          {state && (
            <div className="text-center mb-10">
              <img
                src={state.image}
                alt={state.name}
                className="mx-auto w-28 h-28 object-cover rounded-full shadow-[var(--shadow-card)] mb-4"
              />
              <span className="font-hand text-2xl font-bold text-[#15803D] block">
                regional crafts
              </span>
              <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-[#0F172A]">
                {state.name}
              </h1>
            </div>
          )}
          <div>
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {Array.from({ length: 12 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 px-4 bg-white rounded-2xl shadow-[var(--shadow-card)] max-w-lg mx-auto">
                <p className="font-hand text-2xl font-bold text-[#15803D] mb-1">
                  coming soon
                </p>
                <p className="text-lg font-display font-bold text-[#0F172A]">
                  No products found for this state.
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

export default StatePage;
