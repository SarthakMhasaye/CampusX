"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-background pt-32 pb-24 relative overflow-hidden">
        {/* Decorative Glow Orbs */}
        <div className="glow-orb w-[600px] h-[600px] top-[-100px] right-[-200px]" style={{ background: "rgba(255, 106, 26, 0.08)" }} />
        <div className="glow-orb w-[600px] h-[600px] bottom-[20%] left-[-200px]" style={{ background: "rgba(252, 138, 64, 0.05)" }} />

        <div className="max-w-[1280px] mx-auto px-[20px] md:px-[64px] relative z-10">
          
          {/* 1. Hero Section */}
          <motion.section 
            className="mb-24 md:mb-32 text-center max-w-4xl mx-auto pt-10"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span variants={fadeUp} className="font-label-md text-label-md text-[#FF6A1A] uppercase tracking-widest block mb-4 font-bold">
              Our Vision
            </motion.span>
            <motion.h1 variants={fadeUp} className="font-headline-lg text-[44px] md:text-[64px] text-on-surface mb-6 leading-tight" style={{ fontFamily: "Playfair Display, serif" }}>
              Redefining the Premium <br/> Event Experience
            </motion.h1>
            <motion.p variants={fadeUp} className="font-body-lg text-[18px] md:text-[22px] text-on-surface-variant leading-relaxed" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              QYU is the world’s premier event management and discovery platform. We bridge the gap between high-end venues and discerning attendees, transforming standard ticketing into an immersive, luxurious digital experience.
            </motion.p>
          </motion.section>

          {/* Container Scroll with Glassmorphic Feature Grid */}
          <section className="mb-10 w-full">
            <ContainerScroll
              titleComponent={
                <motion.h2 variants={fadeUp} className="font-headline-lg text-[40px] md:text-[56px] text-on-surface mb-8 leading-tight" style={{ fontFamily: "Playfair Display, serif" }}>
                  Unleash the power of <br />
                  <span className="text-[#FF6A1A] font-bold mt-1">Premium Ticketing</span>
                </motion.h2>
              }
            >
              <div className="w-full h-full relative p-4 md:p-8 bg-gradient-to-br from-[#EBE5DB] via-[#F4EFEA] to-[#FFE8D6] overflow-hidden rounded-[24px]">
                {/* Background glow for the grid */}
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/40 blur-[80px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FF6A1A]/10 blur-[80px] rounded-full pointer-events-none" />
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10 h-full overflow-y-auto hide-scrollbar pb-10">
                  {[
                    { icon: "analytics", title: "Enterprise Management", desc: "Unify your entire event lifecycle with a centralized, real-time command center designed for scale.", color: "from-white/60 to-[#FFF0E5]/60" },
                    { icon: "pie_chart", title: "Predictive Analytics", desc: "Leverage machine learning insights to forecast attendance trends and optimize revenue streams.", color: "from-white/60 to-[#F5E6D3]/60" },
                    { icon: "auto_awesome", title: "Smart CRM", desc: "Cultivate high-value attendee relationships through personalized, automated engagement workflows.", color: "from-white/60 to-[#FFE1CC]/60" },
                    { icon: "event", title: "Resource Orchestration", desc: "Coordinate complex logistics, multi-tiered access protocols, and team deployments with precision.", color: "from-white/60 to-[#F2E8DC]/60" },
                    { icon: "campaign", title: "Growth Engine", desc: "Drive unparalleled conversion rates using our native, AI-assisted promotional toolkits.", color: "from-white/60 to-[#FFD6B3]/60" },
                    { icon: "security", title: "Zero-Trust Security", desc: "Protect your brand with bank-grade encryption, dynamic QR provisioning, and rigorous access controls.", color: "from-white/60 to-[#E8E2D9]/60" }
                  ].map((item, i) => (
                    <Link 
                      href="#"
                      key={i} 
                      className={`block relative overflow-hidden rounded-[24px] p-6 flex flex-col justify-between bg-gradient-to-br ${item.color} backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-transform hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(255,106,26,0.1)] cursor-pointer group`}
                    >
                      {/* Inner Rim Light */}
                      <div className="absolute inset-0 shadow-[inset_0_2px_4px_rgba(255,255,255,0.9)] rounded-[24px] pointer-events-none" />
                      
                      <div>
                        <div className="flex justify-between items-start mb-6">
                          <div className="w-12 h-12 bg-white/80 rounded-2xl flex items-center justify-center shadow-sm border border-white">
                            <span className="material-symbols-outlined text-[#FF6A1A]">{item.icon}</span>
                          </div>
                          <span className="material-symbols-outlined text-black/20 text-sm">favorite</span>
                        </div>
                        <h3 className="font-bold text-xl text-on-surface mb-2" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>{item.title}</h3>
                        <p className="text-on-surface-variant/80 text-sm leading-relaxed mb-6 font-medium" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                          {item.desc}
                        </p>
                      </div>
                      
                      <div className="flex justify-end">
                        <div className="bg-black/5 backdrop-blur-sm px-4 py-1.5 rounded-full border border-black/5 text-xs font-bold text-on-surface/60 flex items-center gap-1 transition-all group-hover:bg-[#FF6A1A]/10 group-hover:text-[#FF6A1A]">
                          <span className="w-2 h-2 rounded-full bg-[#FF6A1A]"></span>
                          Active
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </ContainerScroll>
          </section>

          {/* 3. Feature Grid */}
          <motion.section 
            className="mb-24 md:mb-32"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <div className="text-center mb-16">
              <motion.h2 variants={fadeUp} className="font-headline-md text-[36px] text-on-surface mb-4" style={{ fontFamily: "Playfair Display, serif" }}>The QYU Ecosystem</motion.h2>
              <motion.p variants={fadeUp} className="text-on-surface-variant max-w-2xl mx-auto text-lg">A dual-sided platform empowering both organizations to host flawlessly and attendees to discover effortlessly.</motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <motion.div variants={fadeUp} className="glass-card rounded-[32px] p-8 md:p-12 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-500">
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#FF6A1A]/10 flex items-center justify-center mb-8">
                    <span className="material-symbols-outlined text-[#FF6A1A] text-3xl">confirmation_number</span>
                  </div>
                  <h2 className="font-headline-md text-2xl text-on-surface mb-4" style={{ fontFamily: "Playfair Display, serif" }}>For Attendees</h2>
                  <p className="font-body-md text-on-surface-variant leading-relaxed mb-8" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                    Discover curated global events, reserve premium tiers, secure your tickets with cryptographic QR authentication, and manage your social calendar in a stunning cinematic UI.
                  </p>
                </div>
                <ul className="space-y-4 font-label-md text-on-surface">
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-[#FF6A1A]">check_circle</span> Immersive Visual Discovery</li>
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-[#FF6A1A]">check_circle</span> 1-Click Seamless Checkout</li>
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-[#FF6A1A]">check_circle</span> Dedicated Ticket Pocket</li>
                </ul>
              </motion.div>

              <motion.div variants={fadeUp} className="glass-card rounded-[32px] p-8 md:p-12 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-500">
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#FF6A1A]/10 flex items-center justify-center mb-8">
                    <span className="material-symbols-outlined text-[#FF6A1A] text-3xl">query_stats</span>
                  </div>
                  <h2 className="font-headline-md text-2xl text-on-surface mb-4" style={{ fontFamily: "Playfair Display, serif" }}>For Organizations</h2>
                  <p className="font-body-md text-on-surface-variant leading-relaxed mb-8" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                    Publish gorgeous events with rich editorial layouts, analyze performance metrics in real-time, track sales with visual charts, and manage massive attendee rosters instantly.
                  </p>
                </div>
                <ul className="space-y-4 font-label-md text-on-surface">
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-[#FF6A1A]">check_circle</span> Enterprise Analytics Dashboard</li>
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-[#FF6A1A]">check_circle</span> Instant Publishing Workflows</li>
                  <li className="flex items-center gap-3"><span className="material-symbols-outlined text-[#FF6A1A]">check_circle</span> Team & Access Administration</li>
                </ul>
              </motion.div>
            </div>
          </motion.section>

          {/* 4. Stats section */}
          <motion.div 
            className="glass-panel rounded-[40px] p-10 md:p-20 text-center relative overflow-hidden mb-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#FF6A1A]/10 rounded-full blur-[100px]" />
            <h2 className="font-headline-md text-[36px] text-on-surface mb-12 relative z-10" style={{ fontFamily: "Playfair Display, serif" }}>QYU Global Impact</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
              {[
                { number: "250+", label: "Global Partners" },
                { number: "1M+", label: "Tickets Processed" },
                { number: "99.9%", label: "Platform Uptime" },
                { number: "$50M+", label: "Gross Managed Sales" },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center">
                  <p className="font-display-lg text-[40px] md:text-[56px] text-[#FF6A1A] mb-2 font-bold" style={{ fontFamily: "Playfair Display, serif" }}>{stat.number}</p>
                  <p className="font-label-md text-on-surface-variant uppercase tracking-widest text-sm">{stat.label}</p>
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
