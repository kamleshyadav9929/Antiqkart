import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { supabase } from "../lib/supabaseClient";
import HorizontalFadeScroll from "./HorizontalFadeScroll";

interface Collection {
  id: string;
  name: string;
  image: string;
}

interface CollectionsProps {
  showAll?: boolean;
}

const Collections: React.FC<CollectionsProps> = ({ showAll = false }) => {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCollections = async () => {
      setLoading(true);
      let query = supabase.from("collections").select("id, name, image");

      if (!showAll) {
        query = query.limit(12);
      }

      const { data, error } = await query;

      if (error) {
        console.error("Collections fetch error:", error.message);
      } else {
        setCollections(data || []);
      }
      setLoading(false);
    };

    fetchCollections();
  }, [showAll]);

  const CollectionCard = ({ collection }: { collection: Collection }) => (
    <div className="flex-shrink-0 w-48 sm:w-52 md:w-56 lg:w-auto">
      <Link
        to={`/collections/${collection.name
          .toLowerCase()
          .replace(/\s+/g, "-")}`}
        className="group block bg-white rounded-xl p-2.5 shadow-[var(--shadow-card)] transition-all duration-200 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] active:scale-[0.99]"
      >
        <div className="aspect-square bg-[#EDF1EA] rounded-lg overflow-hidden">
          <img
            src={collection.image}
            alt={collection.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <h3 className="mt-3 px-1 text-sm font-display font-bold text-[#0F172A] group-hover:text-[#15803D] transition-colors truncate">
          {collection.name}
        </h3>
      </Link>
    </div>
  );

  const SkeletonCard = () => (
    <div className="flex-shrink-0 w-48 sm:w-52 md:w-56 lg:w-auto bg-white rounded-xl p-2.5 shadow-[var(--shadow-card)] animate-pulse">
      <div className="aspect-square bg-[#EDF1EA] rounded-lg" />
      <div className="h-4 mt-3 bg-[#EDF1EA] rounded-full w-3/4" />
    </div>
  );

  return (
    <div className="relative z-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-hand text-2xl font-bold text-[#15803D] block mb-0.5">
            thoughtfully grouped
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[#0F172A]">
            Handpicked Collections
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#526058]">
            Expertly curated themes for the discerning collector.
          </p>
        </div>
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full bg-[#EDF1EA] text-sm font-display font-bold text-[#15803D] hover:bg-[#DCFCE7] transition-colors flex-shrink-0 self-start sm:self-auto"
        >
          <span>View all collections</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <HorizontalFadeScroll>
        {loading
          ? Array.from({ length: 12 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          : collections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
      </HorizontalFadeScroll>
    </div>
  );
};

export default Collections;
