import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Layout from "../components/Layout";
import { supabase } from "../lib/supabaseClient";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd, toAbsoluteUrl } from "../config/site";
import { ArrowRight } from "lucide-react";

interface Festival {
  id: number;
  name: string;
  slug: string;
  banner_image: string;
}

const FestiveLandingPage = () => {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFestivals = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("festivals")
        .select("id, name, slug, banner_image")
        .order("start_date", { ascending: false });

      if (error) {
        console.error("Error fetching festivals:", error.message);
      } else {
        setFestivals(data || []);
      }
      setLoading(false);
    };
    fetchFestivals();
  }, []);

  const FestivalCard = ({ festival }: { festival: Festival }) => (
    <Link
      to={`/festive-specials/${festival.slug}`}
      className="group block rounded-xl overflow-hidden bg-white shadow-[var(--shadow-card)] transition-all duration-200 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] active:scale-[0.99]"
    >
      <div className="aspect-[4/3] bg-[#EDF1EA] overflow-hidden">
        <img
          src={festival.banner_image}
          alt={festival.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center gap-2">
          <h2 className="text-base sm:text-lg font-display font-bold text-[#0F172A] truncate">
            {festival.name}
          </h2>
          <div className="w-9 h-9 flex-shrink-0 rounded-full bg-[#EDF1EA] group-hover:bg-[#15803D] text-[#15803D] group-hover:text-white flex items-center justify-center transition-colors">
            <ArrowRight size={16} />
          </div>
        </div>
      </div>
    </Link>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title="Festive Specials & Indian Gift Collections"
        description="Shop curated festive handicrafts, Diwali decor, brass diyas, pooja essentials, and seasonal gifts inspired by Indian celebrations."
        canonicalPath="/festive-specials"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Festive Collections",
            url: toAbsoluteUrl("/festive-specials"),
          },
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Festive Specials", path: "/festive-specials" },
          ]),
        ]}
      />
      <Navbar />
      <main className="flex-grow">
        <Layout>
          <div className="py-14 md:py-16 text-center">
            <span className="font-hand text-2xl font-bold text-[#D97706] block mb-1">
              celebrate with craft
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-[#0F172A]">
              Festive Collections
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#526058] max-w-2xl mx-auto">
              Explore our curated collections for every celebration.
            </p>
          </div>
          <div className="pb-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl p-3 shadow-[var(--shadow-card)] animate-pulse"
                  >
                    <div className="aspect-[4/3] bg-[#EDF1EA] rounded-lg" />
                    <div className="h-5 mt-3 bg-[#EDF1EA] rounded-full w-3/4" />
                  </div>
                ))
              : festivals.map((festival) => (
                  <FestivalCard key={festival.id} festival={festival} />
                ))}
          </div>
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

export default FestiveLandingPage;
