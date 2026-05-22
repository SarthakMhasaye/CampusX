"use client";

import { motion } from "framer-motion";
import OrganizerSidebar from "@/components/OrganizerSidebar";

export default function TeamManagementPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <OrganizerSidebar />
      <main className="flex-1 md:ml-64 relative overflow-x-hidden pt-16 md:pt-0">
        <div className="glow-orb w-[400px] h-[400px] top-0 right-0" style={{ background: "rgba(255,140,66,0.08)" }} />

        <div className="px-[20px] md:px-[64px] py-12 max-w-[1280px] mx-auto relative z-10">
          {/* Page Header */}
          <motion.div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant pb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div>
              <h1 className="font-display-lg-mobile md:font-display-lg text-primary mb-4" style={{ fontFamily: "Playfair Display, serif" }}>Team Management</h1>
              <p className="font-body-lg text-on-surface-variant max-w-2xl" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                Curate your elite event staff. Assign roles, manage permissions, and ensure flawless execution across all CampusX experiences.
              </p>
            </div>
            <button className="self-start md:self-auto bg-primary text-on-primary px-6 py-3 font-label-md text-label-md rounded flex items-center gap-2 hover:bg-surface-tint transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-[18px]">person_add</span>
              Invite Member
            </button>
          </motion.div>

          {/* Bento Grid Layout for Team Management */}
          <motion.div className="grid grid-cols-1 md:grid-cols-12 gap-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}>
            {/* Quick Stats / Overview Card */}
            <div className="md:col-span-4 bg-surface-container-lowest p-8 rounded-xl border border-outline-variant flex flex-col justify-between shadow-sm">
              <div>
                <p className="font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Active Roster</p>
                <p className="font-display-lg-mobile text-primary" style={{ fontFamily: "Playfair Display, serif" }}>12</p>
              </div>
              <div className="mt-8 space-y-4">
                <div className="flex justify-between items-center border-b border-outline-variant pb-2">
                  <span className="font-body-md text-on-surface-variant">Admins</span>
                  <span className="font-label-md text-label-md text-on-surface">3</span>
                </div>
                <div className="flex justify-between items-center border-b border-outline-variant pb-2">
                  <span className="font-body-md text-on-surface-variant">Moderators</span>
                  <span className="font-label-md text-label-md text-on-surface">9</span>
                </div>
                <div className="flex justify-between items-center pb-2">
                  <span className="font-body-md text-on-surface-variant">Pending Invites</span>
                  <span className="font-label-md text-label-md text-secondary">2</span>
                </div>
              </div>
            </div>

            {/* Team List Section */}
            <div className="md:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-sm">
              <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container">
                <h3 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Team Directory</h3>
                <div className="flex gap-2">
                  <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"><span className="material-symbols-outlined">filter_list</span></button>
                  <button className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"><span className="material-symbols-outlined">search</span></button>
                </div>
              </div>
              <ul className="divide-y divide-outline-variant">
                {/* Member Item 1 */}
                <li className="p-6 hover:bg-surface-container-low transition-colors group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img alt="Sarah Jenkins" className="w-12 h-12 rounded-full object-cover border border-outline-variant" src="https://picsum.photos/seed/sarah/150/150" />
                    <div>
                      <p className="font-label-md text-label-md text-on-surface" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Sarah Jenkins</p>
                      <p className="font-caption text-caption text-on-surface-variant">sarah.j@campusx.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <span className="inline-block px-3 py-1 border border-outline-variant rounded font-caption text-caption text-on-surface-variant bg-surface">Admin</span>
                    <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"><span className="material-symbols-outlined">more_vert</span></button>
                  </div>
                </li>
                {/* Member Item 2 */}
                <li className="p-6 hover:bg-surface-container-low transition-colors group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full border border-outline-variant bg-surface-container flex items-center justify-center font-headline-md text-primary" style={{ fontFamily: "Playfair Display, serif" }}>MR</div>
                    <div>
                      <p className="font-label-md text-label-md text-on-surface" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Marcus Reed</p>
                      <p className="font-caption text-caption text-on-surface-variant">m.reed@campusx.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <span className="inline-block px-3 py-1 border border-outline-variant rounded font-caption text-caption text-on-surface-variant bg-surface">Moderator</span>
                    <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"><span className="material-symbols-outlined">more_vert</span></button>
                  </div>
                </li>
                {/* Member Item 3 */}
                <li className="p-6 hover:bg-surface-container-low transition-colors group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img alt="David Chen" className="w-12 h-12 rounded-full object-cover border border-outline-variant" src="https://picsum.photos/seed/david/150/150" />
                    <div>
                      <p className="font-label-md text-label-md text-on-surface" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>David Chen</p>
                      <p className="font-caption text-caption text-on-surface-variant">david.c@campusx.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <span className="inline-block px-3 py-1 border border-outline-variant rounded font-caption text-caption text-on-surface-variant bg-surface">Moderator</span>
                    <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"><span className="material-symbols-outlined">more_vert</span></button>
                  </div>
                </li>
              </ul>
              <div className="p-4 border-t border-outline-variant text-center bg-surface-container">
                <button className="font-label-md text-label-md text-primary hover:text-surface-tint transition-colors cursor-pointer">View All Members</button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
