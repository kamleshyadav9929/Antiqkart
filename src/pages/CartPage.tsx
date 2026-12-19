import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import SEO from "../components/SEO";
import { ShoppingBag, ArrowRight } from "lucide-react";

const CartPage = () => {
  const { cartProductDetails, loading } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title="Your Wishlist"
        description="View your saved Indian handicrafts and antiques on AntiqKart."
        canonicalPath="/cart"
        noindex
      />
      <Navbar />
      <main className="flex-grow">
        <Layout>
          <div className="py-14 md:py-20">
            <div className="max-w-2xl mx-auto text-center">
              <span className="font-hand text-2xl font-bold text-[#15803D] block mb-1">
                saved treasures
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#0F172A]">
                Your Wishlist
              </h1>
              <p className="mt-3 text-base text-[#526058]">
                Handcrafted pieces you have saved for later.
              </p>
            </div>

            <div className="mt-12">
              {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <SkeletonCard key={index} />
                  ))}
                </div>
              ) : cartProductDetails.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
                  {cartProductDetails.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 px-6 bg-white rounded-2xl shadow-[var(--shadow-card)] max-w-xl mx-auto">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#DCFCE7] flex items-center justify-center text-[#15803D]">
                    <ShoppingBag size={26} />
                  </div>
                  <p className="font-hand text-2xl font-bold text-[#15803D] mt-5">
                    nothing saved yet
                  </p>
                  <h2 className="mt-1 text-2xl font-display font-bold text-[#0F172A]">
                    Your wishlist is empty
                  </h2>
                  <p className="mt-2 text-sm text-[#526058]">
                    Explore our curated crafts and save your favorites here.
                  </p>
                  <Link
                    to="/shop"
                    className="mt-6 min-h-[52px] inline-flex items-center gap-2 px-7 rounded-[18px] bg-[#15803D] text-white text-sm font-display font-bold hover:bg-[#166534] transition-colors"
                  >
                    <span>Continue Shopping</span>
                    <ArrowRight size={17} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

export default CartPage;
