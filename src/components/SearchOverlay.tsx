import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import ProductCard from "./ProductCard";
import { X, Search, MapPin, Layers } from "lucide-react";
import { Product } from "../context/cart-context";

interface State {
  id: string;
  name: string;
  image: string;
}

interface Collection {
  id: string;
  name: string;
  image: string;
}

type SearchItem = Product | State | Collection;

const CategoryCard: React.FC<{
  item: State | Collection;
  type: "state" | "collection";
  onSelect: () => void;
}> = ({ item, type, onSelect }) => {
  const getIcon = () => {
    if (type === "state")
      return <MapPin size={18} className="text-[#15803D]" />;
    return <Layers size={18} className="text-[#15803D]" />;
  };
  const href = `/${type}s/${item.name.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <Link
      to={href}
      onClick={onSelect}
      className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-[var(--shadow-card)] transition-all duration-200 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] active:scale-[0.99]"
    >
      <div className="aspect-[4/3] bg-[#EDF1EA] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex-grow p-4 flex justify-between items-center gap-2">
        <h3 className="font-display font-bold text-sm text-[#0F172A] truncate">
          {item.name}
        </h3>
        {getIcon()}
      </div>
    </Link>
  );
};

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [allStates, setAllStates] = useState<State[]>([]);
  const [allCollections, setAllCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      const [productsRes, statesRes, collectionsRes] = await Promise.all([
        supabase
          .from("products")
          .select("id, name, image, price, affiliate_link, rating"),
        supabase.from("states").select("id, name, image"),
        supabase.from("collections").select("id, name, image"),
      ]);
      if (productsRes.data) setAllProducts(productsRes.data as Product[]);
      if (statesRes.data) setAllStates(statesRes.data);
      if (collectionsRes.data) setAllCollections(collectionsRes.data);
      setLoading(false);
    };
    fetchAllData();
  }, []);

  useEffect(() => {
    if (isOpen) {
      setSearchTerm("");
      setTimeout(() => searchInputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  const rankedResults = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();
    if (!query) return [];

    const products = allProducts
      .filter((p) => p.name.toLowerCase().includes(query))
      .slice(0, 12);
    const states = allStates
      .filter((s) => s.name.toLowerCase().includes(query))
      .slice(0, 6);
    const collections = allCollections
      .filter((c) => c.name.toLowerCase().includes(query))
      .slice(0, 6);

    let rank = { products: 1, states: 2, collections: 3 };
    if (allStates.some((s) => s.name.toLowerCase() === query)) {
      rank = { states: 1, products: 2, collections: 3 };
    } else if (allCollections.some((c) => c.name.toLowerCase() === query)) {
      rank = { collections: 1, products: 2, states: 3 };
    }

    const sections = [];
    if (products.length > 0)
      sections.push({
        rank: rank.products,
        title: "Products",
        data: products,
        type: "product" as const,
      });
    if (states.length > 0)
      sections.push({
        rank: rank.states,
        title: "States",
        data: states,
        type: "state" as const,
      });
    if (collections.length > 0)
      sections.push({
        rank: rank.collections,
        title: "Collections",
        data: collections,
        type: "collection" as const,
      });

    return sections.sort((a, b) => a.rank - b.rank);
  }, [searchTerm, allProducts, allStates, allCollections]);

  const hasResults = rankedResults.length > 0;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#F6F7F2]/95 backdrop-blur-md">
      <div className="flex justify-end p-4 md:p-6">
        <button
          onClick={onClose}
          className="w-12 h-12 rounded-full bg-white text-[#526058] hover:text-[#15803D] hover:bg-[#DCFCE7] shadow-[var(--shadow-card)] transition-colors flex items-center justify-center cursor-pointer"
          aria-label="Close search"
        >
          <X size={20} />
        </button>
      </div>
      <div className="flex-shrink-0 px-4 md:px-8 lg:px-16">
        <div className="relative w-full max-w-2xl mx-auto">
          <div className="flex items-center bg-white rounded-[22px] p-2 shadow-[var(--shadow-dock)] focus-within:ring-[3px] focus-within:ring-[#15803D]/14 transition-all">
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search for products, collections, or states..."
              className="w-full bg-transparent text-[#0F172A] placeholder-[#526058] pl-4 pr-2 focus:outline-none text-sm sm:text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              type="button"
              className="flex-shrink-0 w-12 h-12 bg-[#15803D] text-white rounded-[16px] hover:bg-[#166534] transition-colors flex items-center justify-center"
              aria-label="Search"
            >
              <Search size={19} />
            </button>
          </div>
        </div>
      </div>
      <div className="flex-grow overflow-y-auto mt-6 p-3 sm:p-5 lg:px-6">
        <div className="w-full">
          {searchTerm.length > 0 && !loading && hasResults && (
            <div className="space-y-12">
              {rankedResults.map((section) => (
                <section key={section.title}>
                  <h3 className="text-xl font-display font-bold mb-4 text-[#0F172A]">
                    {section.title}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {section.data.map((item: SearchItem) => {
                      if (section.type === "product") {
                        const productItem = item as Product;
                        return (
                          <ProductCard
                            key={`product-${productItem.id}`}
                            product={productItem}
                          />
                        );
                      }
                      return (
                        <CategoryCard
                          key={`${section.type}-${item.id}`}
                          item={item as State | Collection}
                          type={section.type}
                          onSelect={onClose}
                        />
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
          {searchTerm.length > 0 && !loading && !hasResults && (
            <div className="text-center py-16 text-[#526058]">
              <p className="font-hand text-3xl font-bold text-[#15803D] mb-1">
                hmm, nothing yet
              </p>
              <p className="text-xl font-display font-bold text-[#0F172A] mb-2">
                No results found for &ldquo;{searchTerm}&rdquo;
              </p>
              <p className="text-sm">
                Try another craft name, state, or collection keyword.
              </p>
            </div>
          )}
          {searchTerm.length === 0 && (
            <div className="text-center py-16 text-[#526058]">
              <p className="font-hand text-3xl font-bold text-[#15803D] mb-1">
                type to discover
              </p>
              <h2 className="text-2xl font-display font-bold text-[#0F172A]">
                Find your next treasure
              </h2>
              <p className="mt-2 text-sm sm:text-base">
                Discover authentic Indian handicrafts and antiques by searching
                above.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
