import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Collections from "../components/Collections";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd, toAbsoluteUrl } from "../config/site";

const CollectionsPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title="Curated Indian Craft Collections"
        description="Explore curated collections of Indian handicrafts, traditional art, brass home decor, pottery, and heirloom textiles."
        canonicalPath="/collections"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Curated Collections",
            url: toAbsoluteUrl("/collections"),
          },
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Collections", path: "/collections" },
          ]),
        ]}
      />
      <Navbar />
      <main className="flex-grow py-12 md:py-16">
        <Layout>
          <Collections showAll={true} />
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

export default CollectionsPage;
