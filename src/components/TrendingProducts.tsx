import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import ProductCard from "./ProductCard";
import SkeletonCard from "./SkeletonCard";
import HorizontalFadeScroll from "./HorizontalFadeScroll";
import { Product } from "../context/cart-context";

const TrendingProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrendingProducts = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("products")
        .select("id, name, image, price, affiliate_link, rating")
        .eq("is_trending", true)
        .order("popularity", { ascending: false })
        .limit(12);

      if (error) {
        console.error("Error fetching trending products:", error.message);
      } else if (data) {
        setProducts(data as Product[]);
      }
      setLoading(false);
    };

    fetchTrendingProducts();
  }, []);

  return (
    <div className="relative z-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-hand text-2xl font-bold text-[#15803D] block mb-0.5">
            collector favorites
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[#0F172A]">
            Popular Right Now
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#526058]">
            Most-loved crafts and trending pieces across AntiqKart.
          </p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full bg-white text-sm font-display font-bold text-[#15803D] shadow-[var(--shadow-card)] hover:bg-[#DCFCE7] transition-colors flex-shrink-0 self-start sm:self-auto"
        >
          <span>Browse all crafts</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <HorizontalFadeScroll>
        {loading
          ? Array.from({ length: 12 }).map((_, index) => (
              <div key={index} className="flex-shrink-0 w-52 sm:w-56 lg:w-auto">
                <SkeletonCard />
              </div>
            ))
          : products.slice(0, 12).map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0 w-52 sm:w-56 lg:w-auto flex"
              >
                <ProductCard product={product} tag="Trending" />
              </div>
            ))}
      </HorizontalFadeScroll>
    </div>
  );
};

export default TrendingProducts;
