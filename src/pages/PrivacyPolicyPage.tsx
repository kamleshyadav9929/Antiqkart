import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd } from "../config/site";

const PrivacyPolicyPage = () => {
  const lastUpdated = "September 28, 2025";

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title="Privacy Policy"
        description="Read AntiqKart's privacy policy, data handling practices, and Amazon Associates affiliate disclosure."
        canonicalPath="/privacy-policy"
        jsonLd={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <Navbar />
      <main className="flex-grow">
        <Layout>
          <div className="max-w-4xl mx-auto py-14 md:py-20 text-[#526058]">
            <div className="text-center mb-12">
              <span className="font-hand text-2xl font-bold text-[#15803D] block mb-1">
                your trust matters
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-extrabold text-[#0F172A]">
                Privacy Policy
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#526058]">
                Last Updated: {lastUpdated}
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-6 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed">
              <section>
                <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2">
                  1. Introduction
                </h2>
                <p>
                  Welcome to AntiqKart. We are committed to protecting your
                  privacy and handling your personal information with care. This
                  Privacy Policy outlines how we collect, use, disclose, and
                  safeguard your information when you visit our website. By
                  using our site, you agree to the collection and use of
                  information in accordance with this policy.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2">
                  2. Information We Collect
                </h2>
                <p className="mb-2">
                  We may collect information about you in a variety of ways. The
                  information we may collect on the Site includes:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong className="text-[#0F172A]">Personal Data:</strong>{" "}
                    Personally identifiable information, such as your name and
                    email address, that you voluntarily give to us when you
                    register with the Site or participate in activities related
                    to the Site.
                  </li>
                  <li>
                    <strong className="text-[#0F172A]">Derivative Data:</strong>{" "}
                    Information our servers automatically collect when you
                    access the Site, such as your IP address, browser type,
                    operating system, and access times.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2">
                  3. How We Use Your Information
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Create and manage your account.</li>
                  <li>Increase the efficiency and operation of the Site.</li>
                  <li>
                    Monitor and analyze usage and trends to improve your
                    experience with the Site.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2">
                  4. Affiliate Disclosure
                </h2>
                <p>
                  AntiqKart is a participant in the Amazon Services LLC
                  Associates Program, an affiliate advertising program designed
                  to provide a means for sites to earn advertising fees by
                  advertising and linking to Amazon.com and affiliated sites.
                  When you click on a product link and make a purchase on
                  Amazon, we may receive a small commission at no extra cost to
                  you.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2">
                  5. Use of Third-Party Services
                </h2>
                <p>
                  Our backend, authentication, and database are powered by
                  Supabase. Data you provide or that is generated through your
                  use of the site is stored on Supabase servers, governed by
                  their Privacy Policy.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2">
                  6. Security of Your Information
                </h2>
                <p>
                  We use administrative, technical, and physical security
                  measures to help protect your personal information. However,
                  no method of data transmission over the internet is 100%
                  secure.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2">
                  7. Children&rsquo;s Privacy
                </h2>
                <p>
                  Our Service does not address anyone under the age of 13. We do
                  not knowingly collect personally identifiable information from
                  anyone under the age of 13.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2">
                  8. Changes to This Privacy Policy
                </h2>
                <p>
                  We may update our Privacy Policy from time to time by posting
                  the new Privacy Policy on this page.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-xl text-[#0F172A] mb-2">
                  9. Contact Us
                </h2>
                <p>
                  If you have any questions about this Privacy Policy, please
                  contact us via our{" "}
                  <Link
                    to="/contact"
                    className="text-[#15803D] font-semibold hover:underline"
                  >
                    Contact Us page
                  </Link>
                  .
                </p>
              </section>
            </div>
          </div>
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;
