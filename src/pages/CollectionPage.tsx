import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd, toAbsoluteUrl } from "../config/site";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import { Product } from "../context/cart-context";
import { Layers } from "lucide-react";

interface Collection {
  id: string;
  name: string;
  image: string;
}

const CollectionPage: React.FC = () => {
  const { collectionName } = useParams<{ collectionName: string }>();
  const [collection, setCollection] = useState<Collection | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCollectionAndProducts = async () => {
      if (!collectionName) return;
      setLoading(true);

      const formattedName = collectionName
        .replace(/-/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());

      const { data: collectionsData, error: collectionError } = await supabase
        .from("collections")
        .select("*")
        .eq("name", formattedName)
        .limit(1);

      if (collectionError || !collectionsData || collectionsData.length === 0) {
        console.error("Error fetching collection:", collectionError?.message);
        setLoading(false);
        return;
      }

      const foundCollection = collectionsData[0];
      setCollection(foundCollection);

      if (foundCollection) {
        const { data: productsData, error: productsError } = await supabase
          .from("products")
          .select("*, collections(name)")
          .eq("collection_id", foundCollection.id);

        if (productsError) {
          console.error(
            "Error fetching products for collection:",
            productsError.message
          );
          setProducts([]);
        } else {
          setProducts((productsData as Product[]) || []);
        }
      }
      setLoading(false);
    };

    fetchCollectionAndProducts();
  }, [collectionName]);

  const readableCollection =
    collection?.name ||
    (collectionName
      ? collectionName
          .replace(/-/g, " ")
          .replace(/\b\w/g, (l) => l.toUpperCase())
      : "Collection");
  const canonicalPath = collectionName
    ? `/collections/${collectionName}`
    : "/collections";

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title={`${readableCollection} Collection — Indian Handicrafts`}
        description={`Shop curated ${readableCollection} pieces handcrafted by Indian artisans. Discover timeless decor, gifts, and heritage collectibles.`}
        canonicalPath={canonicalPath}
        image={collection?.image}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${readableCollection} Collection`,
            url: toAbsoluteUrl(canonicalPath),
          },
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Collections", path: "/collections" },
            { name: readableCollection, path: canonicalPath },
          ]),
        ]}
      />
      <Navbar />
      <main className="flex-grow py-12 md:py-16">
        <Layout>
          {loading && !collection ? (
            <div className="animate-pulse text-center mb-12">
              <div className="w-28 h-28 bg-[#EDF1EA] rounded-full mx-auto mb-4" />
              <div className="h-9 bg-[#EDF1EA] rounded-full w-64 mx-auto" />
            </div>
          ) : collection ? (
            <div className="text-center mb-12">
              <span className="font-hand text-2xl font-bold text-[#15803D] block mb-1">
                curated collection
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#0F172A]">
                {collection.name}
              </h1>
              <p className="mt-2 text-[#526058]">
                Explore curated products from the {collection.name} collection.
              </p>
            </div>
          ) : null}

          <div>
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {Array.from({ length: 12 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 px-6 bg-white rounded-2xl shadow-[var(--shadow-card)] max-w-lg mx-auto">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#DCFCE7] flex items-center justify-center text-[#15803D] mb-4">
                  <Layers size={24} />
                </div>
                <h2 className="text-xl font-display font-bold text-[#0F172A]">
                  No Products Found
                </h2>
                <p className="text-[#526058] text-sm mt-2">
                  This collection is currently empty. Please check back later!
                </p>
              </div>
            )}
          </div>
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

export default CollectionPage;
