import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";

const Hero = () => {
  const handleSearchClick = () => {
    window.dispatchEvent(new CustomEvent("open-search-overlay"));
  };

  return (
    <section className="bg-[#F6F7F2] min-h-[calc(100svh-5rem)] flex items-center justify-center py-12">
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
            Discover the Soul of Indian Artistry
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#526058] max-w-xl mx-auto leading-relaxed">
            Authentic handicrafts and antiques curated from master artisans
            across India.
          </p>

          <div className="mt-8 max-w-lg mx-auto">
            <button
              onClick={handleSearchClick}
              className="group w-full flex items-center text-left bg-white rounded-[20px] p-2 shadow-[var(--shadow-card)] hover:shadow-[0_10px_28px_rgba(15,23,42,0.08)] active:scale-[0.99] transition-all cursor-pointer"
            >
              <span className="pl-3 pr-2 text-[#526058] flex items-center gap-3 flex-grow text-sm sm:text-base">
                <Search size={18} className="text-[#15803D] flex-shrink-0" />
                <span className="truncate">
                  Search crafts, states, or collections...
                </span>
              </span>
              <span className="flex-shrink-0 bg-[#15803D] text-white text-xs sm:text-sm font-display font-bold rounded-[14px] px-5 py-2.5 group-hover:bg-[#166534] transition-colors">
                Search
              </span>
            </button>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/shop"
              className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2 bg-[#15803D] text-white font-display font-bold px-7 rounded-[18px] hover:bg-[#166534] active:scale-[0.99] transition-all text-sm"
            >
              <span>Explore the Shop</span>
              <ArrowRight size={17} />
            </Link>
            <Link
              to="/states"
              className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center bg-[#EDF1EA] text-[#15803D] font-display font-semibold px-7 rounded-[18px] hover:bg-[#DCFCE7] active:scale-[0.99] transition-all text-sm"
            >
              Browse by State
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
