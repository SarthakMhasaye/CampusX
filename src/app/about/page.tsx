"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-background pt-32 pb-24 relative overflow-hidden">
        {/* Decorative Glow Orbs */}
        <div className="glow-orb w-[500px] h-[500px] top-0 right-[-100px]" style={{ background: "rgba(255, 106, 26, 0.08)" }} />
        <div className="glow-orb w-[500px] h-[500px] bottom-0 left-[-100px]" style={{ background: "rgba(252, 138, 64, 0.05)" }} />

        <div className="max-w-[1280px] mx-auto px-[20px] md:px-[64px]">
          {/* Hero Section */}
          <motion.div 
            className="mb-16 md:mb-24 text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-label-md text-label-md text-primary uppercase tracking-widest block mb-4">Our Vision</span>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6" style={{ fontFamily: "Playfair Display, serif" }}>
              Crafting Immersive Campus Experiences
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              CampusX is the premier event ticketing and experiential platform designed exclusively for high-fidelity college activities. We bridge the gap between students and organizers, making event production premium, beautiful, and effortless.
            </p>
          </motion.div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-20 md:mb-28">
            <motion.div 
              className="glass-card rounded-[24px] p-8 md:p-12 flex flex-col justify-between border border-[#D9D1C7]"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <div>
                <span className="material-symbols-outlined text-primary-container text-4xl mb-6">confirmation_number</span>
                <h2 className="font-headline-md text-headline-md text-on-surface mb-4" style={{ fontFamily: "Playfair Display, serif" }}>For Students</h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-6" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  Discover curated campus events, reserve tiers from general admission to VIP access, keep your tickets safe with QR authentication, and bookmark events you love.
                </p>
              </div>
              <ul className="space-y-3 font-label-md text-label-md text-on-surface">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Immersive Visual Modals
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> 3-Step Seamless Checkout
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Personal Ticket Pocket
                </li>
              </ul>
            </motion.div>

            <motion.div 
              className="glass-card rounded-[24px] p-8 md:p-12 flex flex-col justify-between border border-[#D9D1C7]"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <div>
                <span className="material-symbols-outlined text-primary-container text-4xl mb-6">query_stats</span>
                <h2 className="font-headline-md text-headline-md text-on-surface mb-4" style={{ fontFamily: "Playfair Display, serif" }}>For Organizers</h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-6" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  Publish gorgeous events with rich editorial layouts, analyze performance metrics in real-time, track sales with visual charts, and manage attendee data instantly.
                </p>
              </div>
              <ul className="space-y-3 font-label-md text-label-md text-on-surface">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Bento Analytics Dashboard
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Instant Publishing Flow
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Premium Team Administration
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Stats section */}
          <motion.div 
            className="glass-panel rounded-[24px] border border-[#D9D1C7] p-8 md:p-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <h2 className="font-headline-md text-headline-md text-on-surface mb-8" style={{ fontFamily: "Playfair Display, serif" }}>CampusX by the Numbers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "50+", label: "Active Campus Clubs" },
                { number: "10k+", label: "Tickets Reserved" },
                { number: "99.8%", label: "CSAT Rating" },
                { number: "$120k+", label: "Gross Managed Sales" },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="font-display-lg text-primary mb-2" style={{ fontFamily: "Playfair Display, serif" }}>{stat.number}</p>
                  <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
}
