import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Search, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  const handleSearchClick = () => {
    window.dispatchEvent(new CustomEvent("open-search-overlay"));
  };

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        bgRef.current,
        { scale: 1.08 },
        { scale: 1, duration: 1.4, ease: "power2.out" },
        0
      )
        .from(
          ".hero-anim",
          {
            y: 24,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            clearProps: "transform",
          },
          0.1
        );

      gsap.to(bgRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative -mt-20 pt-28 pb-16 min-h-screen flex items-center justify-center overflow-hidden bg-[#F6F7F2]"
    >
      {/* Background Image with GSAP Parallax */}
      <img
        ref={bgRef}
        src="/hero.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
      />
      {/* Soft Tonal Wash for Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#F6F7F2]/85 via-[#F6F7F2]/72 to-[#F6F7F2]"
      />

      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="hero-anim text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-[#0F172A] leading-[1.12] tracking-tight">
          Discover the Soul of Indian Artistry
        </h1>

        <div className="hero-anim mt-8 max-w-lg mx-auto">
          <button
            onClick={handleSearchClick}
            className="group w-full flex items-center text-left bg-white rounded-xl p-1.5 shadow-[var(--shadow-card)] hover:shadow-[0_10px_28px_rgba(15,23,42,0.08)] active:scale-[0.99] transition-all cursor-pointer"
          >
            <span className="pl-3 pr-2 text-[#526058] flex items-center gap-3 flex-grow text-sm sm:text-base">
              <Search size={18} className="text-[#15803D] flex-shrink-0" />
              <span className="truncate">
                Search crafts, states, or collections...
              </span>
            </span>
            <span className="flex-shrink-0 bg-[#15803D] text-white text-xs sm:text-sm font-display font-bold rounded-lg px-5 py-2.5 group-hover:bg-[#166534] transition-colors">
              Search
            </span>
          </button>
        </div>

        <div className="hero-anim mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/shop"
            className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2 bg-[#15803D] text-white font-display font-bold px-7 rounded-xl hover:bg-[#166534] active:scale-[0.99] transition-all text-sm"
          >
            <span>Explore the Shop</span>
            <ArrowRight size={17} />
          </Link>
          <Link
            to="/states"
            className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center bg-white/90 text-[#15803D] font-display font-semibold px-7 rounded-xl shadow-[var(--shadow-card)] hover:bg-[#DCFCE7] active:scale-[0.99] transition-all text-sm"
          >
            Browse by State
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
