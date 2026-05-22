"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// FAQ Items Data
const faqs = [
  {
    question: "How do I upgrade to an Elite Tier organizer account?",
    answer: "Elite Tier is currently available by application only. To be considered, ensure your organizer profile is complete and submit a portfolio of past events through our contact form. Our editorial team reviews applications bi-weekly.",
  },
  {
    question: "What happens if an event is canceled?",
    answer: "In the rare event of a cancellation, all ticket holders will receive an immediate notification via email and SMS. Full refunds are automatically processed to the original payment method within 3-5 business days.",
  },
  {
    question: "Can I transfer my RSVP to another user?",
    answer: "RSVP transfers are permitted up to 24 hours before the event start time. Navigate to 'My Tickets', select the event, and choose 'Transfer Ticket' to enter the recipient's email address.",
  },
];

// Bento Categories Data
const categories = [
  {
    id: "getting-started",
    icon: "auto_awesome",
    title: "Getting Started",
    description: "Everything you need to know about setting up your profile, curating your first event list, and understanding our editorial tiers.",
    span: "md:col-span-8",
    color: "text-primary",
  },
  {
    id: "ticketing-access",
    icon: "event_seat",
    title: "Ticketing & Access",
    description: "Manage RSVPs, understand VIP access protocols, and troubleshoot entry issues.",
    span: "md:col-span-4",
    color: "text-secondary",
  },
  {
    id: "account-settings",
    icon: "account_circle",
    title: "Account Settings",
    description: "Update payment methods, privacy controls, and notification preferences.",
    span: "md:col-span-4",
    color: "text-tertiary",
  },
  {
    id: "venue-policies",
    icon: "stadium",
    title: "Venue Policies",
    description: "Details on dress codes, age restrictions, and accessibility features across our curated network of spaces.",
    span: "md:col-span-8",
    color: "text-primary-container",
  },
];

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  
  // Support Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }
    setFormSubmitted(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setTopic("General Inquiry");
      setMessage("");
      setFormSubmitted(false);
      alert("Thank you! Your concierge support request has been submitted successfully.");
    }, 1500);
  };

  // Filter bento cards or help content based on search query
  const filteredCategories = categories.filter(
    (c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Navbar />
      
      <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col relative overflow-x-hidden pt-28">
        {/* Global Atmospheric Glows */}
        <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-secondary-container/10 blur-[100px] rounded-full pointer-events-none z-0" />
        <div className="absolute top-[40%] right-[-300px] w-[600px] h-[600px] bg-primary/10 blur-[100px] rounded-full pointer-events-none z-0" />

        <main className="flex-grow relative z-10 max-w-[1280px] mx-auto w-full px-[20px] md:px-[64px] py-12 md:py-20">
          
          {/* Header Section */}
          <header className="text-center mb-20 max-w-3xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              How can we help you?
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="font-body-lg text-body-lg text-on-surface-variant mb-10"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              Search our extensive knowledge base or explore curated editorial guides for navigating the CampusX experience.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative w-full max-w-2xl mx-auto"
            >
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[24px]">search</span>
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for events, ticketing, or account policies..." 
                className="w-full bg-surface-container-lowest border border-outline-variant/60 rounded-full py-4 pl-14 pr-6 font-body-md text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              />
            </motion.div>
          </header>

          {/* Bento Grid Categories */}
          <section className="mb-24">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredCategories.length > 0 ? (
                  filteredCategories.map((cat, idx) => (
                    <motion.div
                      key={cat.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className={`${cat.span} bg-surface-container-lowest p-8 md:p-10 border border-outline-variant/50 rounded-xl group hover:bg-surface-container transition-all duration-300 relative overflow-hidden flex flex-col justify-between`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-surface-container-low opacity-40 pointer-events-none" />
                      <div className="relative z-10 flex flex-col h-full justify-between">
                        <div>
                          <span className={`material-symbols-outlined text-[44px] ${cat.color} mb-6 block`}>{cat.icon}</span>
                          <h2 className="font-headline-md text-headline-md text-on-surface mb-3" style={{ fontFamily: "Playfair Display, serif" }}>{cat.title}</h2>
                          <p className="font-body-md text-body-md text-on-surface-variant mb-6" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>{cat.description}</p>
                        </div>
                        {cat.id === "getting-started" && (
                          <span className="font-label-md text-label-md text-primary flex items-center gap-2 group-hover:gap-4 transition-all cursor-pointer" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                            Explore Guide <span className="material-symbols-outlined text-sm">arrow_forward</span>
                          </span>
                        )}
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="col-span-12 text-center py-12"
                  >
                    <span className="material-symbols-outlined text-[64px] text-on-surface-variant/40 mb-4">search_off</span>
                    <h3 className="font-headline-md text-headline-md text-on-surface mb-2" style={{ fontFamily: "Playfair Display, serif" }}>No matching help topics found</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Try searching for standard terms like &quot;getting started&quot;, &quot;tickets&quot;, or &quot;policies&quot;.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-24 max-w-4xl mx-auto">
            <h2 
              className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-12 text-center"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Frequently Asked Questions
            </h2>
            <div className="border-t border-outline-variant/60">
              {faqs.map((faq, idx) => (
                <div key={idx} className="py-6 border-b border-outline-variant/60">
                  <button 
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full flex justify-between items-center text-left group cursor-pointer"
                  >
                    <span 
                      className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors pr-4"
                      style={{ fontFamily: "Playfair Display, serif" }}
                    >
                      {faq.question}
                    </span>
                    <motion.span 
                      animate={{ rotate: openFaqIndex === idx ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors text-[28px]"
                    >
                      expand_more
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaqIndex === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden font-body-md text-body-md text-on-surface-variant leading-relaxed"
                        style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </section>

          {/* Concierge Support Form */}
          <section className="max-w-3xl mx-auto bg-surface-container-lowest border border-outline-variant/50 p-8 md:p-12 relative overflow-hidden rounded-xl">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-surface-container-low rounded-full blur-3xl opacity-50" />
            <div className="relative z-10">
              <h2 
                className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-3"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Still need assistance?
              </h2>
              <p 
                className="font-body-md text-body-md text-on-surface-variant mb-8"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                Reach out to our concierge support team. We aim to respond to all inquiries within 24 hours.
              </p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest" htmlFor="name" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Name</label>
                    <input 
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe" 
                      className="w-full bg-transparent border-0 border-b border-outline-variant/80 py-2 px-0 font-body-md text-body-md text-on-surface focus:ring-0 focus:border-primary transition-colors outline-none"
                      style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                    />
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest" htmlFor="email" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Email Address</label>
                    <input 
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@example.com" 
                      className="w-full bg-transparent border-0 border-b border-outline-variant/80 py-2 px-0 font-body-md text-body-md text-on-surface focus:ring-0 focus:border-primary transition-colors outline-none"
                      style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest" htmlFor="topic" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Topic</label>
                  <select 
                    id="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-outline-variant/80 py-2 px-0 font-body-md text-body-md text-on-surface focus:ring-0 focus:border-primary transition-colors outline-none cursor-pointer"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  >
                    <option>General Inquiry</option>
                    <option>Ticketing Issue</option>
                    <option>Organizer Account</option>
                    <option>Press/Media</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest" htmlFor="message" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Message</label>
                  <textarea 
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you today?" 
                    rows={4}
                    className="w-full bg-transparent border-0 border-b border-outline-variant/80 py-2 px-0 font-body-md text-body-md text-on-surface focus:ring-0 focus:border-primary transition-colors resize-none outline-none"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={formSubmitted}
                  className="bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded-lg hover:opacity-95 transition-opacity w-full md:w-auto mt-4 cursor-pointer flex items-center justify-center gap-2"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  {formSubmitted ? "Sending Request..." : "Submit Request"}
                  {!formSubmitted && <span className="material-symbols-outlined text-sm">send</span>}
                </button>
              </form>
            </div>
          </section>

        </main>
      </div>

      <Footer />
    </>
  );
}
