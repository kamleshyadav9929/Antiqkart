import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  User,
  ChevronDown,
  ArrowRight,
  LogOut,
} from "lucide-react";
import SearchOverlay from "./SearchOverlay";
import { useCart } from "../hooks/useCart";
import { useUser } from "../hooks/useUser";
import { supabase } from "../lib/supabaseClient";
import { motion, AnimatePresence } from "framer-motion";

interface DropdownItem {
  id: string | number;
  name: string;
  slug: string;
}

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isExploreMenuOpen, setIsExploreMenuOpen] = useState(false);

  const [states, setStates] = useState<DropdownItem[]>([]);
  const [collections, setCollections] = useState<DropdownItem[]>([]);
  const [festivals, setFestivals] = useState<DropdownItem[]>([]);

  const { cartProductDetails } = useCart();
  const { user } = useUser();
  const navigate = useNavigate();
  const exploreMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchDropdownData = async () => {
      const [statesRes, collectionsRes, festivalsRes] = await Promise.all([
        supabase.from("states").select("id, name").limit(5).order("name"),
        supabase.from("collections").select("id, name").limit(5).order("name"),
        supabase
          .from("festivals")
          .select("id, name, slug")
          .limit(5)
          .order("start_date", { ascending: false }),
      ]);

      if (statesRes.data)
        setStates(
          statesRes.data.map((s) => ({
            ...s,
            slug: s.name.toLowerCase().replace(/\s+/g, "-"),
          }))
        );
      if (collectionsRes.data)
        setCollections(
          collectionsRes.data.map((c) => ({
            ...c,
            slug: c.name.toLowerCase().replace(/\s+/g, "-"),
          }))
        );
      if (festivalsRes.data) setFestivals(festivalsRes.data);
    };
    fetchDropdownData();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        exploreMenuRef.current &&
        !exploreMenuRef.current.contains(event.target as Node)
      ) {
        setIsExploreMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleOpenSearch = () => setIsSearchOpen(true);
    window.addEventListener("open-search-overlay", handleOpenSearch);
    return () =>
      window.removeEventListener("open-search-overlay", handleOpenSearch);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";
  }, [isMobileMenuOpen]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const mainNavItems = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const DropdownColumn = ({
    title,
    items,
    basePath,
    viewAllPath,
  }: {
    title: string;
    items: DropdownItem[];
    basePath: string;
    viewAllPath: string;
  }) => (
    <div className="bg-[#EDF1EA]/60 rounded-xl p-5">
      <h3 className="font-display font-bold text-xs text-[#526058] tracking-wider uppercase mb-3">
        {title}
      </h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              to={`${basePath}/${item.slug}`}
              onClick={() => setIsExploreMenuOpen(false)}
              className="text-[#0F172A] hover:text-[#15803D] transition-colors text-sm font-medium block py-1"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        to={viewAllPath}
        onClick={() => setIsExploreMenuOpen(false)}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D] hover:text-[#166534] mt-4 pt-2"
      >
        <span>View all</span>
        <ArrowRight size={14} />
      </Link>
    </div>
  );

  const UserAvatar = ({ size = "w-9 h-9" }: { size?: string }) => {
    if (!user) return null;

    const avatarUrl = user.user_metadata?.avatar_url;

    return avatarUrl ? (
      <img
        src={avatarUrl}
        alt={user.user_metadata?.full_name || "User"}
        className={`${size} rounded-full object-cover`}
      />
    ) : (
      <div
        className={`${size} rounded-full bg-[#DCFCE7] flex items-center justify-center text-[#15803D] font-display font-bold text-sm`}
      >
        {user.email?.charAt(0).toUpperCase() || "A"}
      </div>
    );
  };

  const MobileMenu = () => (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0F172A]/40 backdrop-blur-xs z-40"
            onClick={closeMobileMenu}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed top-4 right-4 bottom-4 w-[calc(100%-2rem)] max-w-sm bg-white z-50 flex flex-col rounded-2xl shadow-[var(--shadow-dock)] overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-xl font-bold text-[#0F172A]">
                Menu
              </span>
              <button
                onClick={closeMobileMenu}
                className="w-12 h-12 rounded-full bg-[#EDF1EA] flex items-center justify-center text-[#0F172A] hover:bg-[#DCFCE7] hover:text-[#15803D] transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="px-4 pb-4 flex-grow overflow-y-auto">
              <ul className="flex flex-col gap-y-1.5">
                {mainNavItems.map((item) => (
                  <li key={item.href}>
                    <NavLink
                      to={item.href}
                      onClick={closeMobileMenu}
                      className={({ isActive }) =>
                        `flex items-center min-h-[48px] px-5 py-3 rounded-full text-base font-semibold transition-colors ${
                          isActive
                            ? "bg-[#15803D]/14 text-[#15803D]"
                            : "text-[#0F172A] hover:bg-[#EDF1EA]"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
                <li className="pt-4 pb-1">
                  <h3 className="px-5 text-xs font-bold text-[#526058] tracking-widest uppercase">
                    Explore
                  </h3>
                </li>
                <li>
                  <Link
                    to="/states"
                    onClick={closeMobileMenu}
                    className="flex items-center min-h-[48px] px-5 py-3 rounded-full text-base font-medium text-[#0F172A] hover:bg-[#EDF1EA]"
                  >
                    States of India
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collections"
                    onClick={closeMobileMenu}
                    className="flex items-center min-h-[48px] px-5 py-3 rounded-full text-base font-medium text-[#0F172A] hover:bg-[#EDF1EA]"
                  >
                    Curated Collections
                  </Link>
                </li>
                <li>
                  <Link
                    to="/festive-specials"
                    onClick={closeMobileMenu}
                    className="flex items-center min-h-[48px] px-5 py-3 rounded-full text-base font-medium text-[#0F172A] hover:bg-[#EDF1EA]"
                  >
                    Festive Specials
                  </Link>
                </li>
              </ul>
            </div>
            <div className="p-4 bg-[#EDF1EA]">
              {user ? (
                <div className="flex items-center gap-x-3">
                  <UserAvatar size="w-11 h-11" />
                  <div className="flex-grow truncate">
                    <p className="font-semibold text-sm text-[#0F172A] truncate">
                      {user.email}
                    </p>
                    <button
                      onClick={handleSignOut}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626] hover:underline mt-0.5 cursor-pointer"
                    >
                      <LogOut size={13} />
                      Sign out
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  to="/auth"
                  onClick={closeMobileMenu}
                  className="w-full min-h-[52px] flex items-center justify-center gap-x-2 py-3 rounded-[18px] font-display font-bold text-sm bg-[#15803D] text-white hover:bg-[#166534] transition-colors"
                >
                  <User size={18} />
                  Sign In / Sign Up
                </Link>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <div className="sticky top-4 z-30 px-3 sm:px-5 lg:px-6 pointer-events-none">
        <header className="pointer-events-auto w-full bg-transparent backdrop-blur-md rounded-[32px]">
          <nav className="relative flex items-center justify-between h-16 px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <Link to="/" className="flex items-center gap-2.5 group">
                <span className="h-11 w-11 rounded-full bg-white p-0.5 shadow-[var(--shadow-card)] flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
                  <img
                    src="/logo.png"
                    alt="AntiqKart Logo"
                    className="h-full w-full rounded-full object-cover scale-110"
                  />
                </span>
                <span className="text-xl md:text-2xl font-display font-extrabold text-[#0F172A] tracking-tight">
                  AntiqKart
                </span>
              </Link>
            </div>

            <div className="hidden md:flex items-center gap-x-1.5">
              {mainNavItems.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    `px-4 py-2.5 text-sm font-semibold rounded-full transition-colors duration-200 ${
                      isActive
                        ? "bg-[#15803D]/14 text-[#15803D]"
                        : "text-[#526058] hover:text-[#0F172A] hover:bg-[#EDF1EA]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div
                ref={exploreMenuRef}
                onMouseEnter={() => setIsExploreMenuOpen(true)}
                onMouseLeave={() => setIsExploreMenuOpen(false)}
                className="relative"
              >
                <button
                  onClick={() => setIsExploreMenuOpen((prev) => !prev)}
                  className={`flex items-center gap-1 px-4 py-2.5 text-sm font-semibold rounded-full transition-colors duration-200 cursor-pointer ${
                    isExploreMenuOpen
                      ? "bg-[#15803D]/14 text-[#15803D]"
                      : "text-[#526058] hover:text-[#0F172A] hover:bg-[#EDF1EA]"
                  }`}
                >
                  <span>Explore</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      isExploreMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isExploreMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="fixed left-1/2 -translate-x-1/2 top-24 w-[min(92vw,54rem)] bg-white rounded-2xl shadow-[var(--shadow-dock)] z-40 p-5"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <DropdownColumn
                          title="Explore by State"
                          items={states}
                          basePath="/states"
                          viewAllPath="/states"
                        />
                        <DropdownColumn
                          title="Curated Collections"
                          items={collections}
                          basePath="/collections"
                          viewAllPath="/collections"
                        />
                        <DropdownColumn
                          title="Festive Specials"
                          items={festivals}
                          basePath="/festive-specials"
                          viewAllPath="/festive-specials"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center gap-x-2">
              <button
                className="w-11 h-11 rounded-full bg-[#EDF1EA] text-[#526058] hover:bg-[#DCFCE7] hover:text-[#15803D] transition-colors flex items-center justify-center cursor-pointer"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
              >
                <Search size={19} />
              </button>
              <Link
                to="/cart"
                className="w-11 h-11 rounded-full bg-[#EDF1EA] text-[#526058] hover:bg-[#DCFCE7] hover:text-[#15803D] transition-colors relative flex items-center justify-center"
                aria-label="Wishlist"
              >
                <ShoppingBag size={19} />
                {cartProductDetails.length > 0 && (
                  <span className="font-metric absolute -top-1 -right-1 text-[11px] bg-[#15803D] text-white font-bold rounded-full h-5 min-w-5 px-1 flex items-center justify-center">
                    {cartProductDetails.length}
                  </span>
                )}
              </Link>
              <div className="hidden md:block">
                {user ? (
                  <button
                    onClick={handleSignOut}
                    className="p-1 rounded-full hover:bg-[#EDF1EA] transition-colors cursor-pointer"
                    title="Sign out"
                    aria-label="Sign Out"
                  >
                    <UserAvatar />
                  </button>
                ) : (
                  <Link
                    to="/auth"
                    className="inline-flex items-center gap-2 px-5 h-11 rounded-full text-sm font-display font-bold bg-[#15803D] text-white hover:bg-[#166534] transition-colors"
                    aria-label="Sign In"
                  >
                    <User size={16} />
                    <span>Sign In</span>
                  </Link>
                )}
              </div>
              <button
                className="md:hidden w-11 h-11 rounded-full bg-[#EDF1EA] text-[#0F172A] flex items-center justify-center cursor-pointer"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </nav>
        </header>
      </div>
      <MobileMenu />
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
};

export default Navbar;
