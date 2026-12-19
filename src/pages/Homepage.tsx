import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrendingProducts from "../components/TrendingProducts";
import FestiveCollections from "../components/FestiveCollections";
import StatesGrid from "../components/StatesGrid";
import Collections from "../components/Collections";
import Layout from "../components/Layout";
import Footer from "../components/Footer";
import NewArrivals from "../components/NewArrivals";
import ArtisanSpotlight from "../components/ArtisanSpotlight";
import HomePageNav from "../components/HomePageNav";
import GsapSection from "../components/GsapSection";
import SEO from "../components/SEO";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "../config/site";

const Homepage = () => {
  const Section = ({
    children,
    className = "bg-[#F6F7F2]",
    id,
  }: {
    children: React.ReactNode;
    className?: string;
    id?: string;
  }) => (
    <GsapSection id={id} className={`py-14 md:py-20 ${className} relative`}>
      <Layout>{children}</Layout>
    </GsapSection>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
      <SEO
        title={DEFAULT_TITLE}
        description={DEFAULT_DESCRIPTION}
        canonicalPath="/"
      />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <HomePageNav />

        <Section id="new-arrivals" className="bg-[#F6F7F2]">
          <NewArrivals />
        </Section>

        <Section id="festive-specials" className="bg-[#EDF1EA]">
          <FestiveCollections />
        </Section>

        <Layout>
          <ArtisanSpotlight />
        </Layout>

        <Section id="collections" className="bg-[#F6F7F2]">
          <Collections />
        </Section>

        <Section id="trending-products" className="bg-[#EDF1EA]">
          <TrendingProducts />
        </Section>

        <Section className="bg-[#F6F7F2]">
          <StatesGrid />
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default Homepage;
