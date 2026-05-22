"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { richEventDetailsMap } from "@/lib/data";

function PaymentPageContent() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get("eventId") || "neon-nights";
  const passType = searchParams.get("passType") || "solo";
  const qty = parseInt(searchParams.get("qty") || "1", 10);
  
  const [event, setEvent] = useState<any>(null);

  useEffect(() => {
    let evt = richEventDetailsMap[eventId as keyof typeof richEventDetailsMap];
    if (!evt) {
      const customStr = localStorage.getItem("custom-events");
      if (customStr) {
        const customEvents = JSON.parse(customStr);
        const customEvt = customEvents.find((e: any) => e.id === eventId);
        if (customEvt) {
          evt = customEvt;
        }
      }
    }
    setEvent(evt || richEventDetailsMap["neon-nights"]);
  }, [eventId]);

  const unitPrice = passType === "solo" ? 15 : passType === "duo" ? 25 : 45;
  const subtotal = unitPrice * qty;
  const serviceFee = subtotal * 0.05; // 5% fee
  const total = subtotal + serviceFee;

  return (
    <div className="antialiased min-h-screen flex flex-col relative overflow-x-hidden bg-background">
      <div className="glow-orb w-[600px] h-[600px] top-[-100px] right-[-100px]" style={{ background: "#FF8C42", opacity: 0.12 }} />

      <main className="flex-grow w-full max-w-[1280px] mx-auto px-[20px] md:px-[64px] py-12 flex flex-col items-center">
        <header className="w-full flex items-center justify-between mb-16 border-b border-outline-variant pb-8">
          <Link href="/booking/attendee" className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
            <span className="font-label-md text-label-md">Back</span>
          </Link>
          <Link href="/" className="font-headline-lg text-headline-lg text-primary tracking-tight" style={{ fontFamily: "Playfair Display, serif" }}>CampusX</Link>
          <div className="w-[88px]" />
        </header>

        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-[24px]">
          {/* Steps */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-24">
              <h2 className="font-headline-md text-headline-md mb-8" style={{ fontFamily: "Playfair Display, serif" }}>Reservation</h2>
              <div className="relative ml-3 progress-line-container">
                {[
                  { step: 1, label: "Select Tickets", done: true },
                  { step: 2, label: "Attendee Details", done: true },
                  { step: 3, label: "Payment Info", active: true },
                ].map((s) => (
                  <div key={s.step} className="relative pl-6 mb-8">
                    <span className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-surface z-10 ${s.active ? "bg-primary active-pulse" : s.done ? "bg-primary" : "bg-surface-variant"}`} />
                    <h3 className={`font-label-md text-label-md mb-1 ${s.active ? "text-primary" : s.done ? "text-secondary" : "text-on-surface-variant"}`}>Step {s.step}</h3>
                    <p className={`font-body-md text-body-md ${s.active ? "text-on-surface" : "text-tertiary"}`}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <motion.div className="lg:col-span-8" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="font-headline-md text-headline-md mb-6 pb-4 border-b border-outline-variant" style={{ fontFamily: "Playfair Display, serif" }}>Payment Info</h2>

            {/* Order Summary */}
            <div className="glass-card-dark rounded-xl p-6 mb-8">
              <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mb-4">Order Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between font-body-md text-body-md">
                  <span className="text-on-surface-variant">{event?.title || "Event Pass"} × {qty} ({passType.charAt(0).toUpperCase() + passType.slice(1)} Pass)</span>
                  <span className="text-on-surface">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-body-md text-body-md">
                  <span className="text-on-surface-variant">Service Fee</span>
                  <span className="text-on-surface">${serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-headline-md text-headline-md pt-3 border-t border-outline-variant" style={{ fontFamily: "Playfair Display, serif" }}>
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Card Number</label>
                <div className="relative">
                  <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors outline-none" />
                  <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-on-surface-variant/50">credit_card</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Expiry</label>
                  <input type="text" placeholder="MM / YY" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors outline-none" />
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">CVV</label>
                  <input type="text" placeholder="•••" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors outline-none" />
                </div>
              </div>
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Name on Card</label>
                <input type="text" placeholder="As it appears on your card" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors outline-none" />
              </div>

              <div className="pt-8 flex justify-between items-center">
                <Link href={`/booking/attendee?eventId=${eventId}&passType=${passType}&qty=${qty}`} className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
                  <span className="material-symbols-outlined">arrow_back</span> Back
                </Link>
                <Link href={`/booking/confirmation?eventId=${eventId}&passType=${passType}&qty=${qty}`} className="btn-shimmer text-black hover:text-white font-label-md text-label-md px-8 py-4 rounded-lg flex items-center gap-2">
                  Confirm &amp; Pay <span className="material-symbols-outlined">lock</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <PaymentPageContent />
    </Suspense>
  );
}
