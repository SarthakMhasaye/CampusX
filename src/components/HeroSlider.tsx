"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { heroSlides } from "@/lib/data";
import EventModal from "./EventModal";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [slides, setSlides] = useState(heroSlides);
  const pathname = usePathname();

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadCustom = () => {
      const customStr = localStorage.getItem("custom-events");
      if (customStr) {
        try {
          const customEvents = JSON.parse(customStr);
          setSlides([...customEvents, ...heroSlides]);
        } catch (e) {}
      } else {
        setSlides([...heroSlides]);
      }
    };
    
    loadCustom();
    window.addEventListener("storage", loadCustom);
    window.addEventListener("custom-events-updated", loadCustom);
    return () => {
      window.removeEventListener("storage", loadCustom);
      window.removeEventListener("custom-events-updated", loadCustom);
    };
  }, [pathname]);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isModalOpen) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, isModalOpen, current]);

  const slide = slides[current] || heroSlides[0];

  return (
    <>
      <main 
        ref={containerRef}
        className="relative w-full h-screen overflow-hidden min-h-screen" 
        id="hero-slider"
      >
        {/* Base background */}
        <div className="absolute inset-0 z-0 bg-background" />

        {/* Orange glow */}
        <div className="absolute top-[-10%] right-[10%] w-[40%] h-[50%] rounded-full bg-[#FF6A1A] blur-[120px] glow-pulse mix-blend-overlay z-20 pointer-events-none" />

        {/* Slides */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-10"
          >
            {/* Full width background image with overlays */}
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
              <img
                alt="Hero background"
                src={slide.image}
                className="w-full h-full object-cover object-center transform-gpu"
                style={{ transform: "scale(1.02)" }}
              />
              {/* Overlays for text readability and visual depth */}
              <div className="absolute inset-0 bg-black/40 z-20 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent z-20 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-20 pointer-events-none" />
            </div>

            {/* Content */}
            <div className="container mx-auto max-w-[1280px] px-[20px] md:px-[64px] flex flex-col lg:flex-row items-end pb-24 lg:pb-32 gap-12 lg:gap-8 relative z-30 h-full mt-24">
              {/* Left: Text */}
              <div className="w-full lg:w-3/5 flex flex-col justify-end items-start z-30">
                <motion.div
                  className="mb-6 w-full"
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
                >
                  {slide.lines.map((line, i) => (
                    <h1
                      key={i}
                      className="font-display-lg-mobile lg:font-display-lg text-display-lg-mobile lg:text-display-lg text-on-surface font-bold uppercase leading-tight"
                      style={{ fontFamily: "Playfair Display, serif" }}
                    >
                      {line}
                    </h1>
                  ))}
                </motion.div>

                <motion.p
                  className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
                >
                  The event where experienced UX &amp; Design Professionals in Europe meet to learn,
                  get inspired and connect. Tickets on sale.
                </motion.p>

                <motion.div
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
                >
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#FF6A1A] to-[#FC8A40] text-white rounded-2xl font-label-md text-label-md font-bold transition-all shadow-[0_0_20px_rgba(255,106,26,0.4)] hover:shadow-[0_0_30px_rgba(255,106,26,0.6)] hover:-translate-y-1 active:scale-95 cursor-pointer text-center w-fit"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  >
                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>confirmation_number</span>
                    <span className="relative z-10 font-bold tracking-wide">Get Tickets</span>
                  </button>
                </motion.div>
              </div>

              {/* Right: Cards */}
              <div className="w-full lg:w-2/5 relative flex flex-col items-end gap-6 z-30">
                {/* Feature card */}
                <motion.div
                  className="glass-card rounded-xl p-5 flex items-center gap-4 float-anim-delay lg:mr-12 w-full max-w-sm hover:scale-105 transition-transform cursor-pointer"
                  onClick={() => setIsModalOpen(true)}
                  initial={{ x: 15, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
                >
                  <div className="w-12 h-12 rounded-full bg-[#FF6A1A] flex items-center justify-center text-white flex-shrink-0 group-hover:shadow-[0_0_15px_#FF6A1A] transition-shadow">
                    <span className="material-symbols-outlined">{slide.feature.icon}</span>
                  </div>
                  <div>
                    <div
                      className="font-label-md text-label-md text-on-surface font-bold"
                      style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                    >
                      {slide.feature.title}
                    </div>
                    <div
                      className="font-caption text-caption text-on-surface-variant"
                      style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                    >
                      {slide.feature.sub}
                    </div>
                  </div>
                </motion.div>

                {/* Review card */}
                <motion.div
                  className="glass-card rounded-xl p-6 w-full max-w-sm float-anim"
                  initial={{ x: 15, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
                >
                  <div className="flex items-center gap-1 mb-3 text-[#FF6A1A]">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-base"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <h3
                    className="font-label-md text-label-md text-on-surface font-bold uppercase tracking-wider mb-2"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  >
                    {slide.review.name}
                  </h3>
                  <p
                    className="font-body-md text-body-md text-on-surface-variant text-sm italic"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  >
                    {slide.review.text}
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === current ? "w-8 bg-primary-container" : "w-2 bg-outline-variant"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </main>

      {/* Event Modal */}
      <EventModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        eventId={slide.id} 
      />
    </>
  );
}
