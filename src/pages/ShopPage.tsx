import React from "react";
import { supabase } from "../lib/supabaseClient";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd, toAbsoluteUrl } from "../config/site";
import {
  SlidersHorizontal,
  X,
  Search,
  ChevronDown,
  Check,
  ShoppingBag,
} from "lucide-react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "../context/cart-context";

interface Collection {
  id: string;
  name: string;
  image: string;
}

interface State {
  id: string;
  name: string;
}

const sortOptions = [
  { value: "latest", label: "Latest Arrivals" },
  { value: "popularity", label: "Popularity" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

const CustomDropdown = ({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (value: string) => void;
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const selectedLabel = sortOptions.find(
    (opt) => opt.value === selected
  )?.label;

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      )
        setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full sm:w-auto" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full min-w-max sm:w-48 bg-[#EDF1EA] rounded-[18px] py-2.5 px-4 text-sm font-semibold text-[#0F172A] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/14 transition-colors hover:bg-[#DCFCE7] hover:text-[#15803D] cursor-pointer"
      >
        <span>{selectedLabel}</span>
        <ChevronDown
          size={16}
          className={`transform transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-10 top-full right-0 mt-2 w-full bg-white rounded-[20px] shadow-[var(--shadow-dock)] overflow-hidden p-1.5"
          >
            {sortOptions.map((option) => (
              <li
                key={option.value}
                onClick={() => {
                  onSelect(option.value);
                  setIsOpen(false);
                }}
                className={`flex justify-between items-center px-3.5 py-2.5 text-sm rounded-[14px] cursor-pointer transition-colors ${
                  selected === option.value
                    ? "bg-[#DCFCE7] text-[#15803D] font-semibold"
                    : "text-[#0F172A] hover:bg-[#EDF1EA]"
                }`}
              >
                {option.label}
                {selected === option.value && (
                  <Check size={16} className="text-[#15803D]" />
                )}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

const ShopPage = () => {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [collections, setCollections] = React.useState<Collection[]>([]);
  const [states, setStates] = React.useState<State[]>([]);
  const [loading, setLoading] = React.useState(true);

  // --- PRICE SLIDER STATE ---
  // Default to a higher range initially
  const [priceRange, setPriceRange] = React.useState<[number, number]>([
    0, 50000,
  ]);
  // tempPriceRange updates on slide, priceRange updates on release
  const [tempPriceRange, setTempPriceRange] = React.useState<[number, number]>([
    0, 50000,
  ]);

  const [selectedCollections, setSelectedCollections] = React.useState<
    string[]
  >([]);
  const [selectedStates, setSelectedStates] = React.useState<string[]>([]);
  const [sortBy, setSortBy] = React.useState("latest");
  const [searchTerm, setSearchTerm] = React.useState("");
  const [isFilterOpen, setIsFilterOpen] = React.useState(false);

  React.useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [productRes, collectionRes, stateRes] = await Promise.all([
        supabase.from("products").select("*, collections(name)"),
        supabase.from("collections").select("id, name, image").order("name"),
        supabase.from("states").select("id, name").order("name"),
      ]);

      if (productRes.data) setProducts(productRes.data as Product[]);
      if (collectionRes.data) setCollections(collectionRes.data);
      if (stateRes.data) setStates(stateRes.data as State[]);
      setLoading(false);
    };
    fetchData();
  }, []);

  // --- DYNAMIC MAX PRICE CALCULATION ---
  const maxPrice = React.useMemo(() => {
    if (products.length === 0) return 50000; // Default max price
    // Find the highest price and round up to the nearest 1000 for a clean slider
    const max = Math.max(...products.map((p) => p.price || 0));
    return Math.ceil(max / 1000) * 1000;
  }, [products]);

  // --- EFFECT TO UPDATE SLIDER RANGE WHEN PRODUCTS LOAD ---
  React.useEffect(() => {
    // Set the slider's range to match the calculated max price
    setPriceRange([0, maxPrice]);
    setTempPriceRange([0, maxPrice]);
  }, [maxPrice]);

  const filteredAndSortedProducts = React.useMemo(() => {
    let filtered = [...products]
      .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .filter(
        (p) =>
          (p.price || 0) >= priceRange[0] && (p.price || 0) <= priceRange[1]
      );

    if (selectedCollections.length > 0)
      filtered = filtered.filter(
        (p) => p.collection_id && selectedCollections.includes(p.collection_id)
      );
    if (selectedStates.length > 0)
      filtered = filtered.filter(
        (p) => p.state_id && selectedStates.includes(p.state_id)
      );

    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case "price-desc":
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case "popularity":
        filtered.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
        break;
      default:
        filtered.sort(
          (a, b) =>
            new Date(b.created_at || 0).getTime() -
            new Date(a.created_at || 0).getTime()
        );
        break;
    }
    return filtered;
  }, [
    products,
    searchTerm,
    selectedCollections,
    selectedStates,
    priceRange,
    sortBy,
  ]);

  const clearFilters = () => {
    setSelectedCollections([]);
    setSelectedStates([]);
    setPriceRange([0, maxPrice]);
    setTempPriceRange([0, maxPrice]);
    setSearchTerm("");
    setSortBy("latest");
  };

  const toggleSelection = (
    id: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const filterContent = (
    <>
      <div className="md:hidden">
        <FilterSection title="Sort By">
          <CustomDropdown selected={sortBy} onSelect={setSortBy} />
        </FilterSection>
      </div>
      <FilterSection title="Price Range (₹)">
        <div className="px-2">
          <Slider
            range
            min={0}
            max={maxPrice}
            step={10}
            value={tempPriceRange}
            onChange={(val) => setTempPriceRange(val as [number, number])}
            onChangeComplete={(val) => setPriceRange(val as [number, number])}
            className="antiq-slider mt-2"
          />
        </div>
        <div className="flex justify-between font-metric text-sm mt-2 font-bold text-[#0F172A]">
          <span>₹{tempPriceRange[0].toLocaleString("en-IN")}</span>
          <span>
            {tempPriceRange[1] >= maxPrice
              ? `₹${maxPrice.toLocaleString("en-IN")}+`
              : `₹${tempPriceRange[1].toLocaleString("en-IN")}`}
          </span>
        </div>
      </FilterSection>
      <FilterSection title="Collections">
        {collections.map((c) => (
          <Checkbox
            key={c.id}
            id={`col-${c.id}`}
            label={c.name}
            checked={selectedCollections.includes(c.id)}
            onChange={() => toggleSelection(c.id, setSelectedCollections)}
          />
        ))}
      </FilterSection>
      <FilterSection title="States">
        {states.map((s) => (
          <Checkbox
            key={s.id}
            id={`state-${s.id}`}
            label={s.name}
            checked={selectedStates.includes(s.id)}
            onChange={() => toggleSelection(s.id, setSelectedStates)}
          />
        ))}
      </FilterSection>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title="Shop Authentic Indian Handicrafts & Antiques"
        description="Filter and discover handcrafted Indian home decor, brassware, paintings, textiles, and antiques by state, collection, and price range."
        canonicalPath="/shop"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Shop Indian Handicrafts & Antiques",
            url: toAbsoluteUrl("/shop"),
          },
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
          ]),
        ]}
      />
      <Navbar />
      <div className="flex-grow bg-[#F6F7F2]">
        <Layout>
          <div className="pt-8 pb-4">
            <div className="bg-white rounded-xl p-3 shadow-[var(--shadow-card)] flex flex-row justify-between items-center gap-3">
              <div className="relative flex-grow max-w-xl">
                <input
                  type="text"
                  placeholder="Search handcrafted products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-[#EDF1EA] rounded-[18px] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/14 text-sm text-[#0F172A] placeholder-[#526058]"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#526058]">
                  <Search size={18} />
                </div>
              </div>
              <div className="hidden sm:block">
                <CustomDropdown selected={sortBy} onSelect={setSortBy} />
              </div>
              <button
                className="md:hidden flex-shrink-0 w-12 h-12 rounded-[18px] bg-[#EDF1EA] text-[#0F172A] hover:bg-[#DCFCE7] hover:text-[#15803D] transition-colors flex items-center justify-center cursor-pointer"
                onClick={() => setIsFilterOpen(true)}
                aria-label="Open filters"
              >
                <SlidersHorizontal size={18} />
              </button>
            </div>
          </div>

          <div className="py-6 md:py-8">
            <div className="md:grid md:grid-cols-12 md:gap-8">
              <aside className="hidden md:block md:col-span-3">
                <div className="bg-white rounded-xl shadow-[var(--shadow-card)] p-5 sticky top-24">
                  <h2 className="text-lg font-display font-bold text-[#0F172A] mb-2">
                    Filters
                  </h2>
                  {filterContent}
                  <button
                    onClick={clearFilters}
                    className="w-full mt-5 min-h-[48px] text-xs font-display font-bold py-2.5 px-4 rounded-[18px] bg-[#EDF1EA] text-[#15803D] hover:bg-[#DCFCE7] transition-colors cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                </div>
              </aside>

              <div className="md:col-span-9">
                {loading ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <SkeletonCard key={i} />
                    ))}
                  </div>
                ) : filteredAndSortedProducts.length > 0 ? (
                  <motion.div
                    layout
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                  >
                    <AnimatePresence>
                      {filteredAndSortedProducts.map((product) => (
                        <motion.div
                          key={product.id}
                          className="h-full"
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ProductCard product={product} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <div className="text-center py-20 px-4 bg-white rounded-2xl shadow-[var(--shadow-card)]">
                    <ShoppingBag
                      size={44}
                      className="mx-auto text-[#15803D] mb-4"
                    />
                    <p className="font-hand text-2xl font-bold text-[#15803D]">
                      nothing matched
                    </p>
                    <p className="text-xl font-display font-bold text-[#0F172A]">
                      No matching treasures found
                    </p>
                    <p className="text-[#526058] text-sm mt-2">
                      Try adjusting your filters or search term.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Layout>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            className="fixed inset-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-xs"
              onClick={() => setIsFilterOpen(false)}
            />
            <motion.div
              className="absolute top-4 right-4 bottom-4 w-[calc(100%-2rem)] max-w-sm bg-white rounded-[28px] shadow-[var(--shadow-dock)] flex flex-col overflow-hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="flex justify-between items-center p-5 bg-[#F6F7F2]">
                <h2 className="text-lg font-display font-bold text-[#0F172A]">
                  Filters
                </h2>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="w-11 h-11 rounded-full bg-white text-[#526058] hover:text-[#15803D] flex items-center justify-center"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-grow p-5 overflow-y-auto">
                {filterContent}
              </div>
              <div className="p-4 bg-[#F6F7F2] flex gap-x-3">
                <button
                  onClick={() => {
                    clearFilters();
                    setIsFilterOpen(false);
                  }}
                  className="w-1/2 min-h-[48px] text-sm font-display font-semibold rounded-[18px] bg-[#EDF1EA] text-[#15803D]"
                >
                  Clear
                </button>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="w-1/2 min-h-[48px] text-sm font-display font-bold text-white bg-[#15803D] rounded-[18px]"
                >
                  Show Results
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Footer />
    </div>
  );
};

const FilterSection = ({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`py-3.5 ${className || ""}`}>
    <h3 className="font-display font-bold text-sm text-[#0F172A] mb-2.5">
      {title}
    </h3>
    <div className="space-y-2">{children}</div>
  </div>
);

const Checkbox = ({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) => (
  <label
    htmlFor={id}
    className="flex items-center text-sm text-[#526058] cursor-pointer hover:text-[#15803D] transition-colors py-0.5"
  >
    <input
      type="checkbox"
      id={id}
      checked={checked}
      onChange={onChange}
      className="h-4 w-4 rounded accent-[#15803D]"
    />
    <span className="ml-3">{label}</span>
  </label>
);

export default ShopPage;
