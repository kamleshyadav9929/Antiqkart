import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd } from "../config/site";
import { Hand, Heart, Gem, ArrowRight } from "lucide-react";

const AboutUsPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title="About AntiqKart — Curating Indian Craftsmanship"
        description="Learn how AntiqKart discovers, vets, and curates authentic Indian handicrafts, regional art, and timeless antiques from artisans across India."
        canonicalPath="/about"
        jsonLd={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <Navbar />
      <main className="flex-grow">
        <Layout>
          <div className="py-14 md:py-20">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="font-hand text-2xl font-bold text-[#15803D] block mb-1">
                our story &amp; mission
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-extrabold text-[#0F172A]">
                The Heart of Indian Craftsmanship
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#526058]">
                A curated journey into India&rsquo;s artistic heritage,
                bringing timeless treasures to your doorstep.
              </p>
            </div>

            <section className="mb-12 max-w-4xl mx-auto">
              <div className="bg-[#FEF3C7] p-6 sm:p-8 rounded-2xl">
                <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2">
                  Affiliate Disclosure
                </h2>
                <div className="text-sm sm:text-base text-[#526058] space-y-2 leading-relaxed">
                  <p className="font-semibold text-[#0F172A]">
                    As an Amazon Associate, we earn from qualifying purchases.
                  </p>
                  <p>
                    Here at AntiqKart, our goal is to connect you with the best
                    of Indian artistry. To support our platform and research, we
                    participate in affiliate marketing programs. When you
                    purchase a product through a link on our site, we may
                    receive a small commission at no extra cost to you. This
                    helps us continue our mission without influencing our
                    curation process.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-12 max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-[var(--shadow-card)]">
              <h2 className="font-display font-bold text-2xl text-[#0F172A] mb-4">
                Our Story
              </h2>
              <div className="text-[#526058] text-sm sm:text-base space-y-4 leading-relaxed">
                <p>
                  AntiqKart was born from a deep-rooted passion for
                  India&rsquo;s artistic traditions. We explore vibrant
                  villages, bustling city markets, and remote artisan
                  communities to discover timeless treasures handcrafted by
                  skilled artisans who have inherited their craft through
                  generations.
                </p>
                <p>
                  Our mission is twofold: to bring you authentic, high-quality
                  artifacts that tell a story, and to empower the talented
                  artisans who create them.
                </p>
              </div>
            </section>

            <section className="mb-14 max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-[var(--shadow-card)]">
              <h2 className="font-display font-bold text-2xl text-[#0F172A] mb-4">
                Our Curation Process
              </h2>
              <div className="text-[#526058] text-sm sm:text-base space-y-4 leading-relaxed">
                <p>
                  Transparency is at the core of what we do. We are curators and
                  storytellers, not direct sellers:
                </p>
                <ul className="space-y-2.5 list-disc pl-5">
                  <li>
                    <strong className="text-[#0F172A]">
                      Extensive Research:
                    </strong>{" "}
                    We identify products that exemplify authentic craftsmanship,
                    cultural significance, and lasting quality.
                  </li>
                  <li>
                    <strong className="text-[#0F172A]">Verification:</strong> We
                    vet products and sellers to ensure they align with
                    authenticity and fair practice.
                  </li>
                  <li>
                    <strong className="text-[#0F172A]">
                      Affiliate Linking:
                    </strong>{" "}
                    We connect you to these products on established marketplaces
                    like Amazon so you shop on a secure, familiar platform.
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-14 max-w-4xl mx-auto">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-center text-[#0F172A] mb-8">
                Our Guiding Principles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-center">
                <div className="bg-white p-6 rounded-xl shadow-[var(--shadow-card)]">
                  <div className="w-14 h-14 mx-auto mb-4 bg-[#DCFCE7] rounded-full text-[#15803D] flex items-center justify-center">
                    <Hand size={26} />
                  </div>
                  <h3 className="text-lg font-display font-bold text-[#0F172A]">
                    Authentic Craftsmanship
                  </h3>
                  <p className="mt-2 text-sm text-[#526058]">
                    We celebrate items genuinely handcrafted by master artisans
                    using traditional techniques.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-[var(--shadow-card)]">
                  <div className="w-14 h-14 mx-auto mb-4 bg-[#DCFCE7] rounded-full text-[#15803D] flex items-center justify-center">
                    <Heart size={26} />
                  </div>
                  <h3 className="text-lg font-display font-bold text-[#0F172A]">
                    Ethical Curation
                  </h3>
                  <p className="mt-2 text-sm text-[#526058]">
                    We showcase products from creators and sellers who value
                    fair trade and art preservation.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-[var(--shadow-card)]">
                  <div className="w-14 h-14 mx-auto mb-4 bg-[#DCFCE7] rounded-full text-[#15803D] flex items-center justify-center">
                    <Gem size={26} />
                  </div>
                  <h3 className="text-lg font-display font-bold text-[#0F172A]">
                    Timeless Quality
                  </h3>
                  <p className="mt-2 text-sm text-[#526058]">
                    We select the finest pieces built to last and be cherished
                    for generations.
                  </p>
                </div>
              </div>
            </section>

            <section className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[#0F172A]">
                Explore Our Collection
              </h2>
              <p className="mt-3 text-base text-[#526058] mb-7">
                Begin your journey into the rich tapestry of Indian art.
              </p>
              <Link
                to="/shop"
                className="min-h-[52px] inline-flex items-center gap-2 bg-[#15803D] text-white font-display font-bold px-8 rounded-[18px] hover:bg-[#166534] transition-colors text-sm"
              >
                <span>Shop Now</span>
                <ArrowRight size={18} />
              </Link>
            </section>
          </div>
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUsPage;
