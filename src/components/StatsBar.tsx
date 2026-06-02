"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 2000;
          const stepTime = 16;
          const steps = duration / stepTime;
          const increment = target / steps;
          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, stepTime);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { icon: "groups", value: 12450, suffix: "+", label: "Attendees This Year" },
  { icon: "event", value: 84, suffix: "", label: "Events Hosted" },
  { icon: "star", value: 4.9, suffix: "/5", label: "Average Rating" },
  { icon: "public", value: 32, suffix: "+", label: "Global Partners" },
];

export default function StatsBar() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Subtle accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[#FF6A1A] blur-[160px] opacity-[0.06] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-[20px] md:px-[64px] py-16 md:py-24">
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="relative flex flex-col items-center text-center group glass-card p-8 rounded-[32px] hover:-translate-y-2 transition-transform duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Icon circle */}
              <div className="w-14 h-14 rounded-full bg-[#FF6A1A]/10 flex items-center justify-center mb-4 group-hover:bg-[#FF6A1A]/20 transition-colors duration-500">
                <span className="material-symbols-outlined text-[#FF6A1A] text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>{stat.icon}</span>
              </div>

              {/* Counter */}
              <p
                className="text-[36px] md:text-[44px] font-bold text-on-surface leading-none mb-2"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                {stat.value === 4.9 ? (
                  <>{stat.value}{stat.suffix}</>
                ) : (
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                )}
              </p>

              {/* Label */}
              <p
                className="font-label-md text-label-md text-on-surface-variant tracking-wider uppercase"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                {stat.label}
              </p>

              {/* Decorative line */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-px bg-[#FF6A1A]/20 group-hover:w-20 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
