"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { myTickets } from "@/lib/data";

export default function TicketsPage() {
  const [filter, setFilter] = useState<"all" | "upcoming" | "past" | "transferred">("upcoming");
  const [allTickets, setAllTickets] = useState<any[]>(myTickets);
  const [selectedPass, setSelectedPass] = useState<any | null>(null);
  const [currentQrIndex, setCurrentQrIndex] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedStr = localStorage.getItem("campusx-booked-tickets");
      if (storedStr) {
        try {
          const booked = JSON.parse(storedStr);
          // prepend booked tickets to myTickets
          setAllTickets([...booked, ...myTickets]);
        } catch(e) {}
      }
    }
  }, []);

  const filtered = allTickets.filter(
    (ticket: any) => filter === "all" || ticket.status === filter
  );

  const handleOpenPass = (ticket: any) => {
    setSelectedPass(ticket);
    setCurrentQrIndex(0);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-background pt-32 pb-24">
        <div className="glow-orb w-[400px] h-[400px] top-0 right-[-50px]" style={{ background: "rgba(255, 106, 26, 0.08)" }} />

        <div className="px-[20px] md:px-[64px] py-12 max-w-[1280px] mx-auto">
          <motion.div className="mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
              My Tickets
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              Access your digital passes for upcoming campus experiences. Present these at the venue for entry.
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <div className="flex gap-4 mb-10 border-b border-outline-variant pb-1 overflow-x-auto whitespace-nowrap hide-scrollbar">
            {(["all", "upcoming", "past", "transferred"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`pb-3 font-label-md text-label-md transition-all capitalize border-b-2 relative top-[2px] ${
                  (filter === f)
                    ? "text-[#FF6A1A] border-[#FF6A1A]"
                    : "border-transparent text-on-surface-variant hover:text-on-surface"
                }`}
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                {f} ({f === "all" ? allTickets.length : allTickets.filter(t => t.status === f).length})
              </button>
            ))}
          </div>

          {/* Tickets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {filtered.map((ticket: any, i: number) => (
              <motion.div
                key={ticket.id || i}
                className="bg-[#FCFBF8] rounded-xl border border-[#EBE5DF] overflow-hidden flex flex-col sm:flex-row group hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                {/* Image (Left Side) */}
                <div className="w-full sm:w-[200px] h-[200px] sm:h-auto flex-shrink-0 relative overflow-hidden">
                  <img src={ticket.image} alt={ticket.event} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {ticket.status === "past" && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="text-white/90 font-bold tracking-widest text-xs uppercase">Attended</span>
                    </div>
                  )}
                </div>

                {/* Details (Right Side) */}
                <div className="flex-1 p-6 flex flex-col justify-between relative">
                  <div>
                    {/* Top Row: Tier & QR */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#EBE5DF] text-on-surface-variant bg-white">
                        {ticket.tier || "General Admission"}
                      </span>
                      {ticket.status === "upcoming" && (
                        <span className="material-symbols-outlined text-[#FF6A1A] text-xl opacity-80 group-hover:opacity-100 transition-opacity">
                          qr_code_scanner
                        </span>
                      )}
                    </div>
                    
                    {/* Title */}
                    <h3 className="font-bold text-xl text-on-surface mb-2 leading-tight" style={{ fontFamily: "Playfair Display, serif" }}>
                      {ticket.event}
                    </h3>
                    
                    {/* Date/Location */}
                    <div className="space-y-1.5 mb-4">
                      <p className="flex items-center gap-2 text-sm text-on-surface-variant font-medium" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                        <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                        {ticket.date} {ticket.time ? `• ${ticket.time}` : ""}
                      </p>
                      <p className="flex items-center gap-2 text-sm text-on-surface-variant font-medium" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                        {ticket.location}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Row: Admit & View Pass */}
                  <div className="pt-4 border-t border-[#EBE5DF] flex items-end justify-between mt-auto">
                    <div>
                      <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mb-0.5" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Admit</p>
                      <p className="text-sm font-bold text-on-surface" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                        {(ticket as any).admit || "1 Person"}
                      </p>
                    </div>
                    <button 
                      onClick={() => handleOpenPass(ticket)}
                      className="px-4 py-2 bg-white border border-[#EBE5DF] rounded-md text-xs font-bold text-on-surface hover:bg-[#FF6A1A] hover:text-white hover:border-[#FF6A1A] transition-colors" 
                      style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                    >
                      View Pass
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {filtered.length === 0 && (
              <div className="col-span-1 md:col-span-2 py-12 text-center">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-4">local_activity</span>
                <p className="font-body-lg text-body-lg text-on-surface-variant">No {filter} tickets found.</p>
              </div>
            )}
          </div>
        </div>

        <Footer />
      </div>

      {/* View Pass Modal */}
      {selectedPass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl relative"
          >
            <div className="relative h-32 w-full">
              <img src={selectedPass.image} alt={selectedPass.event} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/30" />
              <button 
                onClick={() => setSelectedPass(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors z-10"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
            
            <div className="p-6 flex flex-col items-center text-center">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#EBE5DF] text-on-surface-variant mb-4">
                {selectedPass.tier || "General Admission"}
              </span>
              <h3 className="font-bold text-2xl text-on-surface mb-2" style={{ fontFamily: "Playfair Display, serif" }}>{selectedPass.event}</h3>
              <p className="text-sm text-on-surface-variant mb-6">{selectedPass.date} • {selectedPass.time || "TBA"}</p>
              
              {/* QR Swiper area */}
              <div className="w-48 h-48 bg-black rounded-xl mb-6 flex items-center justify-center relative overflow-hidden group">
                 {/* Decorative QR code simulation */}
                 <div className="absolute inset-2 border-4 border-white border-dashed opacity-50" />
                 <span className="material-symbols-outlined text-white text-6xl">qr_code_2</span>
                 
                 {/* Scanning line animation */}
                 <motion.div 
                   className="absolute top-0 left-0 right-0 h-1 bg-[#FF6A1A] shadow-[0_0_8px_2px_#FF6A1A]"
                   animate={{ top: ["0%", "100%", "0%"] }}
                   transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                 />
              </div>

              {/* QR Navigation */}
              {selectedPass.ticketCodes && selectedPass.ticketCodes.length > 1 && (
                <div className="flex items-center justify-between w-full mb-6 px-4">
                  <button 
                    onClick={() => setCurrentQrIndex(Math.max(0, currentQrIndex - 1))}
                    disabled={currentQrIndex === 0}
                    className="p-2 rounded-full bg-surface hover:bg-surface-variant disabled:opacity-50 transition-colors"
                  >
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                    Ticket {currentQrIndex + 1} of {selectedPass.ticketCodes.length}
                  </span>
                  <button 
                    onClick={() => setCurrentQrIndex(Math.min(selectedPass.ticketCodes.length - 1, currentQrIndex + 1))}
                    disabled={currentQrIndex === selectedPass.ticketCodes.length - 1}
                    className="p-2 rounded-full bg-surface hover:bg-surface-variant disabled:opacity-50 transition-colors"
                  >
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              )}
              
              <div className="bg-[#FCFBF8] w-full rounded-lg p-3 border border-[#EBE5DF] mb-2 text-left flex justify-between items-center">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Ticket Code</span>
                <span className="font-mono text-sm font-bold text-on-surface">
                  {selectedPass.ticketCodes ? selectedPass.ticketCodes[currentQrIndex] : (selectedPass.ticketCode || `CMPX-${Math.random().toString().slice(2, 8)}`)}
                </span>
              </div>
              
              <div className="bg-[#FCFBF8] w-full rounded-lg p-3 border border-[#EBE5DF] text-left flex justify-between items-center">
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Admit</span>
                <span className="text-sm font-bold text-on-surface">{selectedPass.admit || "1 Person"}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
