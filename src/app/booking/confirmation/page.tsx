"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { richEventDetailsMap } from "@/lib/data";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get("eventId") || "neon-nights";
  const passType = searchParams.get("passType") || "solo";
  const qty = parseInt(searchParams.get("qty") || "1", 10);
  
  const [event, setEvent] = useState<any>(null);
  const hasSaved = useRef(false);

  useEffect(() => {
    if (hasSaved.current) return;
    hasSaved.current = true;

    let evt = richEventDetailsMap[eventId as keyof typeof richEventDetailsMap];
    if (!evt) {
      const customStr = localStorage.getItem("custom-events");
      if (customStr) {
        const customEvents = JSON.parse(customStr);
        const customEvt = customEvents.find((e: any) => e.id === eventId);
        if (customEvt) {
          evt = { ...customEvt, location: "TBA" };
        }
      }
    }
    setEvent(evt || richEventDetailsMap["neon-nights"]);

    // Save tickets
    if (evt || richEventDetailsMap["neon-nights"]) {
      const actualEvt = evt || richEventDetailsMap["neon-nights"];
      const existingStr = localStorage.getItem("campusx-booked-tickets");
      let bookedTickets = existingStr ? JSON.parse(existingStr) : [];
      
      // Calculate admit count
      const parsedQty = parseInt(qty.toString(), 10) || 1;
      const membersPerPass = passType === "solo" ? 1 : passType === "duo" ? 2 : 4;
      const totalMembers = membersPerPass * parsedQty;
      const admitCount = `${totalMembers} Person${totalMembers > 1 ? "s" : ""}`;
      const tierName = passType === "solo" ? "Solo Pass" : passType === "duo" ? "Duo Pass" : "Squad Pass";

      // Generate distinct QR codes for every individual person booked
      const ticketCodes = [];
      for(let i = 0; i < totalMembers; i++) {
        ticketCodes.push(`CMPX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
      }

      bookedTickets.push({
        id: Math.random().toString(36).substring(7),
        eventId: actualEvt.id || eventId,
        event: actualEvt.title,
        date: actualEvt.date.split("•")[0].trim(),
        time: actualEvt.date.includes("•") ? actualEvt.date.split("•")[1].trim() : "TBA",
        location: actualEvt.location ? actualEvt.location.split(",")[0] : "TBA",
        tier: tierName,
        admit: admitCount,
        ticketCode: ticketCodes[0],
        ticketCodes: ticketCodes,
        status: "upcoming",
        image: actualEvt.image
      });

      localStorage.setItem("campusx-booked-tickets", JSON.stringify(bookedTickets));
      localStorage.setItem(`campusx-booked-${actualEvt.id || eventId}`, "true");
    }
  }, [eventId, passType, qty]);

  if (!event) return <div className="min-h-screen bg-background" />;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-[20px] relative overflow-hidden">
      {/* Glow */}
      <div className="glow-orb w-[500px] h-[500px] top-[-100px] left-1/2 -translate-x-1/2" style={{ background: "#FF6A1A", opacity: 0.1 }} />

      <motion.div
        className="w-full max-w-lg text-center z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Success icon */}
        <motion.div
          className="w-24 h-24 mx-auto mb-8 rounded-full bg-primary-container flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
        >
          <span className="material-symbols-outlined text-5xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
            check_circle
          </span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <h1 className="font-display-lg-mobile text-display-lg-mobile text-on-surface mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            You&apos;re In!
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-10" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
            Your ticket for <strong>{event.title}</strong> has been confirmed. Check your email for the details and QR code.
          </p>

          {/* Ticket */}
          <div className="glass-card rounded-xl p-8 mb-8 text-left">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="font-caption text-caption text-on-surface-variant uppercase tracking-widest mb-1">Event</p>
                <p className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>{event.title}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-primary-container/10 text-primary-container border border-primary-container/30 font-label-md text-label-md text-xs">
                Confirmed
              </span>
            </div>
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <p className="font-caption text-caption text-on-surface-variant uppercase tracking-widest mb-1">Date</p>
                <p className="font-body-md text-body-md text-on-surface">{event.date}</p>
              </div>
              <div>
                <p className="font-caption text-caption text-on-surface-variant uppercase tracking-widest mb-1">Location</p>
                <p className="font-body-md text-body-md text-on-surface">{event.location ? event.location.split(",")[0] : "TBA"}</p>
              </div>
              <div>
                <p className="font-caption text-caption text-on-surface-variant uppercase tracking-widest mb-1">Admit</p>
                <p className="font-label-md text-label-md text-on-surface">{passType === "solo" ? "1 Person" : passType === "duo" ? "2 People" : "4 People"} {passType === "solo" && qty > 1 ? `(x${qty} Tickets)` : ""}</p>
              </div>
              <div>
                <p className="font-caption text-caption text-on-surface-variant uppercase tracking-widest mb-1">Tier</p>
                <p className="font-body-md text-body-md text-on-surface">{passType === "solo" ? "Solo Pass" : passType === "duo" ? "Duo Pass" : "Squad Pass"}</p>
              </div>
            </div>
            {/* QR Placeholder */}
            <div className="w-24 h-24 mx-auto bg-on-surface rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl text-surface" style={{ fontVariationSettings: "'FILL' 1" }}>qr_code_2</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tickets" className="btn-shimmer text-black font-label-md text-label-md px-8 py-4 rounded-lg flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">confirmation_number</span> View My Tickets
            </Link>
            <Link href="/" className="border border-outline-variant text-on-surface font-label-md text-label-md px-8 py-4 rounded-lg hover:bg-surface-container transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">home</span> Back to Home
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ConfirmationContent />
    </Suspense>
  );
}
