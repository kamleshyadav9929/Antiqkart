import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import SEO from "../components/SEO";
import { MapPin, Layers, Package } from "lucide-react";

interface SearchResult {
  id: string;
  name: string;
  result_type: "product" | "state" | "collection";
  image: string;
  link: string;
}

const SearchResultCard = ({ result }: { result: SearchResult }) => {
  const getIcon = () => {
    switch (result.result_type) {
      case "product":
        return <Package size={18} className="text-[#15803D]" />;
      case "state":
        return <MapPin size={18} className="text-[#15803D]" />;
      case "collection":
        return <Layers size={18} className="text-[#15803D]" />;
      default:
        return null;
    }
  };

  if (result.result_type === "product") {
    return (
      <ProductCard
        product={{
          id: result.id,
          name: result.name,
          image: result.image,
          affiliate_link: result.link,
        }}
      />
    );
  }

  return (
    <a
      href={result.link}
      className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-[var(--shadow-card)] transition-all duration-200 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] active:scale-[0.99]"
    >
      <div className="aspect-[4/3] bg-[#EDF1EA] overflow-hidden">
        <img
          src={result.image}
          alt={result.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex-grow p-4 flex justify-between items-center gap-2">
        <h3 className="font-display font-bold text-sm text-[#0F172A] truncate">
          {result.name}
        </h3>
        {getIcon()}
      </div>
    </a>
  );
};

const SearchPage = () => {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const q = searchParams.get("q") || "";
    setQuery(q);

    const performSearch = async () => {
      if (!q) {
        setResults([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      const { data, error } = await supabase.rpc("search_all", {
        search_term: q,
      });

      if (error) {
        console.error("Error performing search:", error);
        setResults([]);
      } else {
        setResults(data || []);
      }
      setLoading(false);
    };

    performSearch();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title={query ? `Search results for "${query}"` : "Search Crafts"}
        description="Search authentic Indian handicrafts, regional art, collections, and state specialties on AntiqKart."
        canonicalPath="/search"
        noindex
      />
      <Navbar />
      <main className="flex-grow py-12">
        <Layout>
          <span className="font-hand text-2xl font-bold text-[#15803D] block mb-1">
            search results
          </span>
          <h1 className="text-3xl md:text-4xl font-display font-extrabold text-[#0F172A] mb-8">
            Results for &ldquo;{query}&rdquo;
          </h1>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : results.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {results.map((result) => (
                <SearchResultCard
                  key={`${result.result_type}-${result.id}`}
                  result={result}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-6 bg-white rounded-2xl shadow-[var(--shadow-card)] max-w-lg mx-auto">
              <p className="font-hand text-2xl font-bold text-[#15803D] mb-1">
                nothing found
              </p>
              <p className="text-[#526058] text-sm">
                No results found for your search. Try another keyword.
              </p>
            </div>
          )}
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

export default SearchPage;
