"use client";

import { useEffect, useRef } from "react";

export default function MarqueeTicker() {
  const items = [
    "✦ AI Ethics Summit",
    "✦ Underground Sound",
    "✦ Avant-Garde Symposium",
    "✦ Digital Brutalism",
    "✦ Design Leadership",
    "✦ Neon Nights Festival",
    "✦ Modernism in Literature",
    "✦ The Future of UX",
  ];

  const marqueeContent = items.join("   ");
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const speedRef = useRef(1);
  const targetSpeedRef = useRef(1);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      if (delta > 2) {
        targetSpeedRef.current = 1.5;   // scroll DOWN → move left
      } else if (delta < -2) {
        targetSpeedRef.current = -1.5;  // scroll UP → move right
      }

      lastScrollY = currentScrollY;
    };

    const animate = () => {
      if (trackRef.current) {
        // Smoothly interpolate toward target speed
        speedRef.current += (targetSpeedRef.current - speedRef.current) * 0.04;

        posRef.current += speedRef.current;

        const halfWidth = trackRef.current.scrollWidth / 2;

        if (posRef.current >= halfWidth) {
          posRef.current -= halfWidth;
        } else if (posRef.current <= 0) {
          posRef.current += halfWidth;
        }

        trackRef.current.style.transform = `translateX(${-posRef.current}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="relative overflow-hidden bg-on-surface py-4 z-10">
      {/* Gradient edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-on-surface to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-on-surface to-transparent z-10 pointer-events-none" />

      <div
        ref={trackRef}
        className="flex whitespace-nowrap will-change-transform"
      >
        <span
          className="inline-block whitespace-nowrap text-surface font-label-md text-label-md tracking-[0.25em] uppercase"
          style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
        >
          {marqueeContent}
        </span>
        <span
          className="inline-block whitespace-nowrap text-surface font-label-md text-label-md tracking-[0.25em] uppercase ml-12"
          style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
        >
          {marqueeContent}
        </span>
      </div>
    </div>
  );
}
