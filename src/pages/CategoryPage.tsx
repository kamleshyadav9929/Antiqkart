import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd, slugify, toAbsoluteUrl } from "../config/site";
import { Search } from "lucide-react";
import { Product } from "../context/cart-context";

const CategoryPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryName, setCategoryName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const pathParts = window.location.pathname.split("/");
    const categorySlug = pathParts[pathParts.length - 1];
    const category = categorySlug
      .replace(/-/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());
    setCategoryName(category);

    const fetchProducts = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("category", category);

      if (error) {
        console.error("Error fetching products:", error.message);
      } else {
        setProducts((data as Product[]) || []);
      }
      setLoading(false);
    };

    if (category) {
      fetchProducts();
    }
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const canonicalPath = categoryName
    ? `/category/${slugify(categoryName)}`
    : "/shop";

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title={`${categoryName || "Category"} — Indian Handicrafts`}
        description={`Shop curated ${categoryName || "handcrafted"} Indian decor, antiques, and artisan-made treasures on AntiqKart.`}
        canonicalPath={canonicalPath}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: categoryName || "Category",
            url: toAbsoluteUrl(canonicalPath),
          },
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
            { name: categoryName || "Category", path: canonicalPath },
          ]),
        ]}
      />
      <Navbar />
      <main className="flex-grow py-12">
        <Layout>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#0F172A]">
              {categoryName}
            </h1>
            <div className="w-full max-w-xs">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#EDF1EA] rounded-[18px] text-sm text-[#0F172A] placeholder-[#526058] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/14"
                />
                <div className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-[#526058]">
                  <Search size={18} />
                </div>
              </div>
            </div>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {Array.from({ length: 12 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

export default CategoryPage;
