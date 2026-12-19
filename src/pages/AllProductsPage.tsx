import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd, toAbsoluteUrl } from "../config/site";
import { Product } from "../context/cart-context";

interface CollectionWithProducts {
  id: string;
  name: string;
  products: Product[];
}

const AllProductsPage = () => {
  const [collectionsWithProducts, setCollectionsWithProducts] = useState<
    CollectionWithProducts[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductsByCollection = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("collections").select(`
          id,
          name,
          products (
            id,
            name,
            image,
            price,
            affiliate_link
          )
        `);

      if (error) {
        console.error("Error fetching products by collection:", error.message);
      } else {
        setCollectionsWithProducts((data as CollectionWithProducts[]) || []);
      }
      setLoading(false);
    };

    fetchProductsByCollection();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title="All Handcrafted Products by Collection"
        description="Browse the complete AntiqKart catalog of authentic Indian handicrafts, regional art, brassware, and festive gifts grouped by collection."
        canonicalPath="/products"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "All Products",
            url: toAbsoluteUrl("/products"),
          },
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "All Products", path: "/products" },
          ]),
        ]}
      />
      <Navbar />
      <main className="flex-grow py-12 md:py-16">
        <Layout>
          <div className="text-center mb-12">
            <span className="font-hand text-2xl font-bold text-[#15803D] block mb-1">
              complete catalog
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#0F172A]">
              All Products
            </h1>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : (
            collectionsWithProducts.map(
              (collection) =>
                collection.products.length > 0 && (
                  <section key={collection.id} className="mb-14">
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-[#0F172A] mb-6">
                      {collection.name}
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {collection.products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  </section>
                )
            )
          )}
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

export default AllProductsPage;
