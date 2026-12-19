import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import { buildBreadcrumbJsonLd } from "../config/site";
import { supabase } from "../lib/supabaseClient";
import { Mail, Phone, Send, CheckCircle2, ExternalLink } from "lucide-react";

const SUPPORT_EMAIL = "9929raoyadav6@gmail.com";

const ContactUsPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent" | "mailto">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(
      `AntiqKart Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill in your name, email address, and message.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("contact_messages").insert([
        {
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        },
      ]);

      if (error) {
        // Fallback to user's email client if contact_messages table is not configured
        window.location.href = buildMailtoUrl();
        setStatus("mailto");
      } else {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      window.location.href = buildMailtoUrl();
      setStatus("mailto");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F6F7F2]">
      <SEO
        title="Contact Us — Get In Touch"
        description="Questions, feedback, artisan features, or gifting inquiries? Contact the AntiqKart team via email, phone, or our message form."
        canonicalPath="/contact"
        jsonLd={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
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
                    content={SUPPORT_EMAIL}
                    link={`mailto:${SUPPORT_EMAIL}`}
                  />
                  <InfoCard
                    icon={<Phone size={20} />}
                    title="Call Us"
                    content="+91 6377964293"
                    link="tel:+916377964293"
                  />
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-[var(--shadow-card)]">
                  {status === "sent" ? (
                    <div className="text-center py-6 space-y-3">
                      <div className="w-12 h-12 mx-auto rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center">
                        <CheckCircle2 size={24} />
                      </div>
                      <h2 className="text-xl font-display font-bold text-[#0F172A]">
                        Message Sent
                      </h2>
                      <p className="text-sm text-[#526058]">
                        Thank you for reaching out. We&rsquo;ll get back to you
                        soon.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStatus("idle")}
                        className="mt-2 min-h-[44px] px-5 rounded-[18px] bg-[#EDF1EA] text-[#15803D] text-sm font-display font-bold hover:bg-[#DCFCE7] transition-colors cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {errorMsg && (
                        <div className="p-3.5 rounded-[18px] bg-[#FEE2E2] text-[#DC2626] text-sm font-medium">
                          {errorMsg}
                        </div>
                      )}
                      {status === "mailto" && (
                        <div className="p-3.5 rounded-[18px] bg-[#DCFCE7] text-[#15803D] text-sm space-y-2">
                          <p className="font-semibold">
                            Your email app should open with your message ready to
                            send.
                          </p>
                          <a
                            href={buildMailtoUrl()}
                            className="inline-flex items-center gap-1.5 font-bold underline"
                          >
                            <span>Click here if it didn&rsquo;t open</span>
                            <ExternalLink size={14} />
                          </a>
                        </div>
                      )}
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
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3 bg-[#EDF1EA] rounded-[18px] text-sm text-[#0F172A] placeholder-[#526058] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/14 transition"
                          placeholder="Your name"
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
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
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
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full px-4 py-3 bg-[#EDF1EA] rounded-[18px] text-sm text-[#0F172A] placeholder-[#526058] focus:outline-none focus:ring-[3px] focus:ring-[#15803D]/14 transition"
                          placeholder="Your message..."
                        />
                      </div>
                      <div>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full min-h-[52px] inline-flex items-center justify-center gap-x-2 px-5 bg-[#15803D] text-white font-display font-bold rounded-[18px] hover:bg-[#166534] disabled:opacity-60 transition-colors text-sm cursor-pointer"
                        >
                          <span>{submitting ? "Sending..." : "Send Message"}</span>
                          <Send size={16} />
                        </button>
                      </div>
                    </form>
                  )}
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
