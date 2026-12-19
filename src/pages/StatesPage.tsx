import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Layout from "../components/Layout";
import StatesGrid from "../components/StatesGrid";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd, toAbsoluteUrl } from "../config/site";

const StatesPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title="Indian Handicrafts by State"
        description="Discover regional Indian handicrafts from Rajasthan, Kashmir, Bihar, Assam, Kerala, West Bengal, and every state across India."
        canonicalPath="/states"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Indian Handicrafts by State",
            url: toAbsoluteUrl("/states"),
          },
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "States", path: "/states" },
          ]),
        ]}
      />
      <Navbar />
      <main className="flex-grow py-12 md:py-16">
        <Layout>
          <StatesGrid />
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

export default StatesPage;
