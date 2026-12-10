import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Layout from "../components/Layout";
import { Mail, Phone, Send } from "lucide-react";

const ContactUsPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#F6F7F2]">
      <Navbar />
      <main className="flex-grow flex items-center">
        <Layout>
          <div className="py-12 md:py-16">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <span className="font-hand text-2xl font-bold text-[#15803D] block mb-1">
                  we&rsquo;d love to hear from you
                </span>
                <h1 className="text-3xl md:text-5xl font-display font-extrabold text-[#0F172A]">
                  Get In Touch
                </h1>
                <p className="mt-3 text-base text-[#526058]">
                  Have a question or feedback? Fill out the form below to reach
                  us.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-8 items-center">
                <div className="space-y-4">
                  <InfoCard
                    icon={<Mail size={20} />}
                    title="Email Us"
                    content="9929raoyadav6@gmail.com"
                    link="mailto:9929raoyadav6@gmail.com"
                  />
                  <InfoCard
                    icon={<Phone size={20} />}
                    title="Call Us"
                    content="+91 6377964293"
                    link="tel:+916377964293"
                  />
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-[var(--shadow-card)]">
                  <form
                    onSubmit={(e) => e.preventDefault()}
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-bold text-[#0F172A] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="w-full px-4 py-3 bg-[#EDF1EA] rounded-[18px] text-sm text-[#0F172A] placeholder-[#526058] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/14 transition"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold text-[#0F172A] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-3 bg-[#EDF1EA] rounded-[18px] text-sm text-[#0F172A] placeholder-[#526058] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/14 transition"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-bold text-[#0F172A] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="w-full px-4 py-3 bg-[#EDF1EA] rounded-[18px] text-sm text-[#0F172A] placeholder-[#526058] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/14 transition"
                        placeholder="Your message..."
                      />
                    </div>
                    <div>
                      <button
                        type="submit"
                        className="w-full min-h-[52px] inline-flex items-center justify-center gap-x-2 px-5 bg-[#15803D] text-white font-display font-bold rounded-[18px] hover:bg-[#166534] transition-colors text-sm cursor-pointer"
                      >
                        <span>Send Message</span>
                        <Send size={16} />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </Layout>
      </main>
      <Footer />
    </div>
  );
};

interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  content: string;
  link?: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ icon, title, content, link }) => {
  const contentElement = link ? (
    <a
      href={link}
      className="text-[#15803D] hover:underline break-words text-sm sm:text-base font-medium"
    >
      {content}
    </a>
  ) : (
    <p className="text-[#526058] break-words text-sm sm:text-base">{content}</p>
  );

  return (
    <div className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-[var(--shadow-card)]">
      <div className="flex-shrink-0 w-12 h-12 bg-[#DCFCE7] rounded-full text-[#15803D] flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h3 className="text-base font-display font-bold text-[#0F172A]">
          {title}
        </h3>
        {contentElement}
      </div>
    </div>
  );
};

export default ContactUsPage;
