"use client";

import { motion } from "framer-motion";

const categories = [
  {
    icon: "psychology",
    title: "Tech & AI",
    desc: "Cutting-edge summits on artificial intelligence, ethics, and innovation.",
    color: "#FF6A1A",
    bg: "https://picsum.photos/seed/catTech/800/600",
  },
  {
    icon: "music_note",
    title: "Music & Sound",
    desc: "Live performances, DJ sets, and immersive sonic experiences.",
    color: "#FC8A40",
    bg: "https://picsum.photos/seed/catMusic/800/600",
  },
  {
    icon: "palette",
    title: "Arts & Culture",
    desc: "Symposiums, gallery walks, and avant-garde installations.",
    color: "#a43d00",
    bg: "https://picsum.photos/seed/catArt/800/600",
  },
  {
    icon: "school",
    title: "Masterclasses",
    desc: "Intensive workshops led by industry pioneers and professors.",
    color: "#9b4500",
    bg: "https://picsum.photos/seed/catMaster/800/600",
  },
  {
    icon: "groups",
    title: "Networking",
    desc: "Connect with like-minded students and industry professionals.",
    color: "#FF6A1A",
    bg: "https://picsum.photos/seed/catNetwork/800/600",
  },
  {
    icon: "auto_stories",
    title: "Literature",
    desc: "Guest lectures, readings, and literary discourse events.",
    color: "#a43d00",
    bg: "https://picsum.photos/seed/catLit/800/600",
  },
];

export default function CategoryGrid() {
  return (
    <section className="relative overflow-hidden bg-background py-16 md:py-24">
      {/* Background orbs */}
      <div className="absolute top-[10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-[#FF6A1A] blur-[120px] opacity-[0.05] pointer-events-none" />
      <div className="absolute bottom-[5%] left-[-8%] w-[350px] h-[350px] rounded-full bg-[#a43d00] blur-[120px] opacity-[0.04] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-[20px] md:px-[64px]">
        {/* Section Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p
              className="font-caption text-caption text-[#FF6A1A] uppercase tracking-[0.2em] mb-2"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              Discover
            </p>
            <h2
              className="font-headline-md text-headline-md md:text-[32px] text-on-surface font-bold"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Explore by Category
            </h2>
          </div>
          <p
            className="font-body-md text-body-md text-on-surface-variant max-w-md"
            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
          >
            From groundbreaking tech talks to intimate gallery walks — find the experience that speaks to you.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              className="group relative rounded-2xl overflow-hidden cursor-pointer h-[220px] md:h-[260px]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => {
                const el = document.getElementById("events-section");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              {/* BG Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${cat.bg}')` }}
              />

              {/* Overlays */}
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-colors duration-500" />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${cat.color}33 0%, transparent 60%)`,
                }}
              />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-8">
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110"
                  style={{ backgroundColor: `${cat.color}30` }}
                >
                  <span
                    className="material-symbols-outlined text-[22px]"
                    style={{ color: cat.color, fontVariationSettings: "'FILL' 1" }}
                  >
                    {cat.icon}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="text-white font-bold text-lg mb-1 group-hover:translate-x-1 transition-transform duration-500"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  {cat.title}
                </h3>

                {/* Description (slides up on hover) */}
                <p
                  className="text-white/60 text-sm leading-relaxed max-h-0 overflow-hidden group-hover:max-h-[60px] transition-all duration-500"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  {cat.desc}
                </p>

                {/* Explore arrow */}
                <div className="flex items-center gap-1 mt-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: cat.color, fontFamily: "Hanken Grotesk, sans-serif" }}>
                    Explore
                  </span>
                  <span className="material-symbols-outlined text-sm" style={{ color: cat.color }}>arrow_forward</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
