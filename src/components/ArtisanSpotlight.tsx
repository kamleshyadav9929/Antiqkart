import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { supabase } from "../lib/supabaseClient";
import { Product } from "../context/cart-context";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Story {
  id: number;
  title: string;
  content: string | null;
  image_url: string | null;
  spotlight_image_url: string | null;
  created_at: string;
  is_published: boolean;
}

const SpotlightProductPreview: React.FC<{ product: Product }> = ({
  product,
}) => (
  <a
    href={product.affiliate_link}
    target="_blank"
    rel="noopener noreferrer"
    className="group block rounded-xl overflow-hidden bg-white/15 hover:bg-white/25 transition-all duration-200 active:scale-[0.98]"
  >
    <img
      src={product.image}
      alt={product.name}
      className="w-full h-full object-cover aspect-square transition-transform duration-300 group-hover:scale-105"
    />
  </a>
);

const ArtisanSpotlight: React.FC = () => {
  const [story, setStory] = useState<Story | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const spotlightRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (
        !story ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;

      gsap.fromTo(
        ".spotlight-card",
        { y: 36, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: spotlightRef.current,
            start: "top 92%",
            end: "top 58%",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: spotlightRef, dependencies: [story] }
  );

  useEffect(() => {
    const fetchStoryData = async () => {
      setLoading(true);

      const { data: storyData, error: storyError } = await supabase
        .from("stories")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      if (storyError || !storyData) {
        console.error("Error fetching artisan story:", storyError?.message);
        setLoading(false);
        return;
      }
      setStory(storyData);

      const { data: storyProducts, error: storyProductsError } = await supabase
        .from("story_products")
        .select("product_id")
        .eq("story_id", storyData.id);

      if (storyProductsError) {
        console.error(
          "Error fetching story products:",
          storyProductsError.message
        );
        setLoading(false);
        return;
      }

      const productIds = storyProducts.map((item) => item.product_id);
      if (productIds.length > 0) {
        const { data: productsData, error: productsError } = await supabase
          .from("products")
          .select("*")
          .in("id", productIds);

        if (productsError) {
          console.error(
            "Error fetching spotlight products:",
            productsError.message
          );
        } else {
          setProducts(productsData as Product[]);
        }
      }

      setLoading(false);
    };

    fetchStoryData();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-[520px] bg-[#EDF1EA] animate-pulse rounded-2xl my-12 md:my-16" />
    );
  }

  if (!story) {
    return null;
  }

  const displayImageUrl = story.spotlight_image_url || story.image_url;

  return (
    <section ref={spotlightRef} className="my-12 md:my-16">
      <div className="spotlight-card stacked-hero-card grid lg:grid-cols-2 items-stretch text-white overflow-hidden">
        <div className="w-full h-72 sm:h-96 lg:h-auto lg:min-h-[520px] relative overflow-hidden">
          {displayImageUrl && (
            <img
              src={displayImageUrl}
              alt={story.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <div className="p-7 sm:p-10 md:p-14 flex flex-col justify-center">
          <span className="font-hand text-2xl font-bold text-[#FEF3C7] mb-1">
            artisan spotlight
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-white leading-[1.15] mb-4">
            {story.title}
          </h2>
          <p className="text-[#DCFCE7] text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mb-8">
            {story.content}
          </p>

          {products.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xs uppercase tracking-wider font-bold text-[#DCFCE7]/80 mb-3">
                Featured in this Story
              </h3>
              <div className="grid grid-cols-3 gap-3 max-w-xs">
                {products.map((product) => (
                  <SpotlightProductPreview key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}

          <div>
            <Link
              to="/collections"
              className="min-h-[52px] inline-flex items-center justify-center gap-2 text-sm font-display font-bold text-[#15803D] bg-white hover:bg-[#EDF1EA] px-7 rounded-[18px] shadow-[var(--shadow-card)] transition-colors"
            >
              <span>Explore All Collections</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArtisanSpotlight;
