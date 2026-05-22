"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import OrganizerSidebar from "@/components/OrganizerSidebar";

export default function OrganizerSettingsPage() {
  const [orgName, setOrgName] = useState("Student Council");
  const [orgEmail, setOrgEmail] = useState("council@university.edu");

  useEffect(() => {
    const savedName = localStorage.getItem("user-name");
    const savedEmail = localStorage.getItem("user-email");
    if (savedName) setOrgName(savedName);
    if (savedEmail) setOrgEmail(savedEmail);
  }, []);

  return (
    <div className="flex min-h-screen bg-background">
      <OrganizerSidebar />
      <main className="flex-1 md:ml-64 relative overflow-x-hidden pt-16 md:pt-0">
        <div className="glow-orb w-[400px] h-[400px] top-0 right-0" style={{ background: "rgba(255,140,66,0.08)" }} />

        <div className="px-[20px] md:px-[64px] py-12 max-w-[1280px] mx-auto">
          <motion.div className="mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
              Organizer Settings
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              Manage your organization profile and preferences.
            </p>
          </motion.div>

          <motion.div className="max-w-2xl space-y-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}>
            {/* Organization Info */}
            <section>
              <h2 className="font-headline-md text-headline-md text-on-surface mb-8 pb-4 border-b border-outline-variant" style={{ fontFamily: "Playfair Display, serif" }}>Organization Info</h2>
              <div className="space-y-8">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Organization Name</label>
                  <input
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface transition-colors outline-none"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Contact Email</label>
                  <input
                    type="email"
                    value={orgEmail}
                    onChange={(e) => setOrgEmail(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface transition-colors outline-none"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Website</label>
                  <input
                    type="text"
                    defaultValue="https://council.university.edu"
                    className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface transition-colors outline-none"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Bio</label>
                  <input
                    type="text"
                    defaultValue="The official student events body of our university."
                    className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface transition-colors outline-none"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  />
                </div>
              </div>
            </section>

            {/* Billing */}
            <section>
              <h2 className="font-headline-md text-headline-md text-on-surface mb-8 pb-4 border-b border-outline-variant" style={{ fontFamily: "Playfair Display, serif" }}>Billing</h2>
              <div className="bg-surface-container rounded-xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center border border-outline-variant gap-4">
                <div>
                  <p className="font-label-md text-label-md text-on-surface mb-1">Elite Plan</p>
                  <p className="font-caption text-caption text-on-surface-variant">Renews Nov 1, 2026</p>
                </div>
                <button className="bg-primary text-on-primary hover:opacity-90 font-label-md text-label-md px-5 py-2 rounded-lg text-sm cursor-pointer whitespace-nowrap">Manage Plan</button>
              </div>
            </section>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => {
                  localStorage.setItem("user-name", orgName);
                  localStorage.setItem("user-email", orgEmail);
                  alert("Organizer settings saved successfully!");
                }}
                className="bg-primary text-on-primary hover:opacity-90 font-label-md text-label-md px-8 py-4 rounded-lg flex items-center gap-2 cursor-pointer"
              >
                Save Changes <span className="material-symbols-outlined">check</span>
              </button>
              <button className="border border-outline-variant text-on-surface font-label-md text-label-md px-8 py-4 rounded-lg hover:bg-surface-container transition-all cursor-pointer">
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
