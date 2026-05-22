"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import OrganizerSidebar from "@/components/OrganizerSidebar";
import { analyticsData } from "@/lib/data";

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<"1W" | "1M" | "1Y">("1M");

  return (
    <div className="flex min-h-screen bg-background">
      <OrganizerSidebar />

      <main className="flex-1 md:ml-64 relative overflow-x-hidden pt-16 md:pt-0">
        {/* Ambient Glow */}
        <div className="glow-orb w-[300px] h-[300px] top-20 right-20" style={{ background: "#ff8c42", opacity: 0.1 }} />

        <div className="px-[20px] md:px-[64px] py-12 max-w-[1280px] mx-auto">
          {/* Page Title */}
          <motion.div className="mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-2" style={{ fontFamily: "Playfair Display, serif" }}>
              Performance Insights
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              A comprehensive breakdown of your recent event metrics, highlighting engagement trends and demographic distributions.
            </p>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[24px]">
            {/* KPI Cards */}
            {analyticsData.kpis.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                className="lg:col-span-4 bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-border relative overflow-hidden group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex justify-between items-start mb-6">
                  <span className="font-label-md text-label-md text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>{kpi.label}</span>
                  <span className="material-symbols-outlined text-secondary">{kpi.icon}</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2" style={{ fontFamily: "Playfair Display, serif" }}>{kpi.value}</h2>
                <p className="font-caption text-caption text-secondary flex items-center gap-1" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  {kpi.change}
                </p>
              </motion.div>
            ))}

            {/* Chart */}
            <motion.div
              className="lg:col-span-8 bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-border h-[400px] flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Revenue Over Time</h3>
                <div className="flex gap-2">
                  {(["1W", "1M", "1Y"] as const).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPeriod(p)}
                      className={`font-caption text-caption px-3 py-1 rounded border transition-colors cursor-pointer ${
                        period === p
                          ? "border-secondary text-secondary bg-surface"
                          : "border-outline-variant text-on-surface-variant hover:border-secondary"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1 bg-surface-container flex items-end gap-2 p-4 rounded border border-outline-variant/30 overflow-x-auto">
                {analyticsData.chart.map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 min-w-[12px] bg-secondary rounded-t hover:bg-primary transition-colors cursor-pointer"
                    style={{ height: `${h}%` }}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.5 + i * 0.06, duration: 0.6, ease: "easeOut" }}
                    title={`$${h}k`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Demographics */}
            <motion.div
              className="lg:col-span-4 bg-surface-container-lowest p-6 md:p-8 rounded-xl editorial-border flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h3 className="font-headline-md text-headline-md text-on-surface mb-6" style={{ fontFamily: "Playfair Display, serif" }}>Top Demographics</h3>
              <ul className="flex flex-col gap-4 flex-1">
                {analyticsData.demographics.map((d) => (
                  <li key={d.label} className="flex items-center justify-between pb-4 border-b border-outline-variant/50 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${d.bg} flex items-center justify-center ${d.text} font-label-md text-xs`}>{d.age}</div>
                      <span className="font-body-md text-body-md text-on-surface text-sm">{d.label}</span>
                    </div>
                    <span className="font-label-md text-label-md text-on-surface-variant">{d.pct}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full py-16 px-6 bg-surface-container-low border-t border-outline-variant">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <span className="font-headline-md text-headline-md text-primary" style={{ fontFamily: "Playfair Display, serif" }}>CampusX</span>
            <ul className="flex flex-wrap justify-center gap-6">
              {["Privacy Policy", "Terms of Service", "Contact", "Press Kit"].map((l) => (
                <li key={l}>
                  <a href="#" className="font-body-md text-body-md text-on-surface-variant opacity-70 hover:opacity-100 hover:text-primary transition-opacity">{l}</a>
                </li>
              ))}
            </ul>
            <span className="font-caption text-caption text-on-surface-variant opacity-70">© 2026 CampusX Editorial. All Rights Reserved.</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
