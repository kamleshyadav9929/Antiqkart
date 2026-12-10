import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Layout from "../components/Layout";
import StatesGrid from "../components/StatesGrid";

const StatesPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2]">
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
