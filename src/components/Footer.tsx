import { Link } from "react-router-dom";
import { Instagram, Youtube, Send } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#EDF1EA] text-[#526058] mt-16">
      <div className="w-full px-3 sm:px-5 lg:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 gap-x-8 pb-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-10 w-10 rounded-full bg-white p-0.5 shadow-[var(--shadow-card)] flex items-center justify-center overflow-hidden">
                <img
                  src="/logo.png"
                  alt="AntiqKart Logo"
                  className="h-full w-full rounded-full object-cover scale-110"
                />
              </span>
              <span className="text-xl font-display font-extrabold text-[#0F172A] tracking-tight">
                AntiqKart
              </span>
            </Link>
            <p className="text-[#526058] text-sm leading-relaxed max-w-sm mb-6">
              Curated Indian handicrafts, antiques, and regional artistry
              sourced from master workshops across India.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2 max-w-sm bg-white rounded-xl p-1.5 shadow-[var(--shadow-card)]"
            >
              <input
                type="email"
                placeholder="Join our newsletter..."
                className="w-full px-3 py-2 bg-transparent text-sm text-[#0F172A] placeholder-[#526058] focus:outline-none"
                aria-label="Email address"
              />
              <button
                type="submit"
                className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#15803D] text-white hover:bg-[#166534] transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Subscribe to newsletter"
              >
                <Send size={16} />
              </button>
            </form>
          </div>

          <div className="hidden lg:block lg:col-span-1" />

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-[#0F172A] font-display font-bold text-sm mb-4">
                  Explore
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      to="/shop"
                      className="hover:text-[#15803D] transition-colors"
                    >
                      Shop All
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/states"
                      className="hover:text-[#15803D] transition-colors"
                    >
                      States of India
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/collections"
                      className="hover:text-[#15803D] transition-colors"
                    >
                      Collections
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/festive-specials"
                      className="hover:text-[#15803D] transition-colors"
                    >
                      Festive Specials
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[#0F172A] font-display font-bold text-sm mb-4">
                  Company
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      to="/about"
                      className="hover:text-[#15803D] transition-colors"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="hover:text-[#15803D] transition-colors"
                    >
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/privacy-policy"
                      className="hover:text-[#15803D] transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[#0F172A] font-display font-bold text-sm mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-2.5">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white text-[#526058] hover:bg-[#15803D] hover:text-white shadow-[var(--shadow-card)] transition-colors flex items-center justify-center"
                    aria-label="Instagram"
                  >
                    <Instagram size={17} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white text-[#526058] hover:bg-[#15803D] hover:text-white shadow-[var(--shadow-card)] transition-colors flex items-center justify-center"
                    aria-label="Youtube"
                  >
                    <Youtube size={17} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-center text-xs text-[#526058] gap-2">
          <p>&copy; {new Date().getFullYear()} AntiqKart. All rights reserved.</p>
          <div className="flex gap-x-5">
            <Link
              to="/privacy-policy"
              className="hover:text-[#15803D] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact"
              className="hover:text-[#15803D] transition-colors"
            >
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
