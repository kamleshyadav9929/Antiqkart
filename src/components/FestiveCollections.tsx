import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import ProductCard from "./ProductCard";
import SkeletonCard from "./SkeletonCard";
import HorizontalFadeScroll from "./HorizontalFadeScroll";
import { Product } from "../context/cart-context";

const FestiveCollections = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFestiveProducts = async () => {
      setLoading(true);
      try {
        const { data: festivalData, error: festivalError } = await supabase
          .from("festivals")
          .select("id")
          .ilike("name", "%diwali%")
          .maybeSingle();

        let combinedProducts: Product[] = [];

        if (festivalError) {
          console.warn("Festival fetch error:", festivalError.message);
        }

        if (festivalData?.id) {
          const { data: diwaliProducts, error: diwaliError } = await supabase
            .from("products")
            .select("*, collections(name)")
            .eq("festival_id", festivalData.id)
            .order("created_at", { ascending: false });

          if (diwaliError) throw diwaliError;

          combinedProducts = [...(diwaliProducts as Product[])];
        }

        const { data: otherFestiveProducts, error: otherError } = await supabase
          .from("products")
          .select("*, collections(name)")
          .not("festival_id", "is", null)
          .order("created_at", { ascending: false })
          .limit(12);

        if (otherError) throw otherError;

        const otherFiltered = (otherFestiveProducts || []).filter(
          (p) => !combinedProducts.some((dp) => dp.id === p.id)
        );

        combinedProducts = [
          ...combinedProducts,
          ...(otherFiltered as Product[]),
        ];

        setProducts(combinedProducts || []);
      } catch (error) {
        if (error instanceof Error) {
          console.error("Error fetching festive products:", error.message);
        } else {
          console.error("An unknown error occurred:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFestiveProducts();
  }, []);

  return (
    <div className="relative z-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-hand text-2xl font-bold text-[#D97706] block mb-0.5">
            celebrate the season
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[#0F172A]">
            Festive Specials
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#526058]">
            Curated pieces for celebrations, rituals, and seasonal gifting.
          </p>
        </div>
        <Link
          to="/festive-specials"
          className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full bg-white text-sm font-display font-bold text-[#15803D] shadow-[var(--shadow-card)] hover:bg-[#DCFCE7] transition-colors flex-shrink-0 self-start sm:self-auto"
        >
          <span>View festive editions</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <HorizontalFadeScroll>
        {loading
          ? Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="flex-shrink-0 w-52 sm:w-56 lg:w-auto">
                <SkeletonCard />
              </div>
            ))
          : products.slice(0, 12).map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0 w-52 sm:w-56 lg:w-auto flex"
              >
                <ProductCard product={product} />
              </div>
            ))}
      </HorizontalFadeScroll>
    </div>
  );
};

export default FestiveCollections;
