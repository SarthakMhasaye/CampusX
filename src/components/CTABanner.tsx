"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Full background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/campusxCTA/1920/800"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>

      {/* Animated orb */}
      <div className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#FF6A1A] blur-[150px] opacity-[0.15] pointer-events-none glow-pulse" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-[20px] md:px-[64px]">
        <div className="max-w-2xl">
          <motion.p
            className="font-caption text-caption text-[#FF6A1A] uppercase tracking-[0.25em] mb-4"
            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Don't Miss Out
          </motion.p>

          <motion.h2
            className="text-[32px] md:text-[48px] text-white font-bold leading-tight mb-6"
            style={{ fontFamily: "Playfair Display, serif" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Your Next Unforgettable
            <br />
            <span className="text-[#FF6A1A]">Experience</span> Awaits
          </motion.h2>

          <motion.p
            className="text-white/60 font-body-lg text-body-lg mb-10 max-w-lg leading-relaxed"
            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Join thousands of students who have transformed their campus life. Book tickets to the most sought-after events before they sell out.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              href="/signup"
              className="btn-shimmer text-white px-8 py-4 rounded-xl font-label-md text-label-md transition-all flex items-center gap-2 shadow-lg shadow-orange-500/20 active:scale-95"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
              Get Started Free
            </Link>
            <Link
              href="#events-section"
              className="px-8 py-4 rounded-xl font-label-md text-label-md text-white border border-white/20 hover:border-[#FF6A1A] hover:text-[#FF6A1A] transition-all flex items-center gap-2 backdrop-blur-sm bg-white/5 active:scale-95"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              <span className="material-symbols-outlined text-[20px]">explore</span>
              Browse Events
            </Link>
          </motion.div>

          {/* Mini social proof */}
          <motion.div
            className="mt-10 flex items-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {/* Stacked avatars */}
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-9 h-9 rounded-full border-2 border-black/50 overflow-hidden">
                  <img src={`https://picsum.photos/seed/avatar${i}/100/100`} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-white/50 text-sm" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              <span className="text-white font-semibold">2,400+</span> students joined this month
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
