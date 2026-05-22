"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { richEventDetailsMap } from "@/lib/data";

function BookingSelectContent() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get("eventId") || "neon-nights";
  const [selected, setSelected] = useState<"solo" | "duo" | "squad">("solo");
  const [qty, setQty] = useState(1);
  const [event, setEvent] = useState<any>(null);

  useEffect(() => {
    let evt = richEventDetailsMap[eventId as keyof typeof richEventDetailsMap];
    if (!evt) {
      const customStr = localStorage.getItem("custom-events");
      if (customStr) {
        const customEvents = JSON.parse(customStr);
        const customEvt = customEvents.find((e: any) => e.id === eventId);
        if (customEvt) {
          evt = {
            id: customEvt.id,
            image: customEvt.image,
            category: customEvt.category || "Custom Event",
            title: customEvt.title,
            date: customEvt.date,
            location: "TBA",
          } as any;
        }
      }
    }
    setEvent(evt || richEventDetailsMap["neon-nights"]);
  }, [eventId]);

  if (!event) return null;

  return (
    <div className="antialiased min-h-screen flex flex-col relative overflow-x-hidden bg-background">
      {/* Ambient Glow */}
      <div className="glow-orb w-[600px] h-[600px] top-[-100px] right-[-100px]" style={{ background: "#FF8C42", opacity: 0.12 }} />
      <div className="glow-orb w-[400px] h-[400px] bottom-[10%] left-[-50px]" style={{ background: "#FF8C42", opacity: 0.12 }} />

      <main className="flex-grow w-full max-w-[1280px] mx-auto px-[20px] md:px-[64px] py-12 flex flex-col items-center">
        {/* Header */}
        <header className="w-full flex items-center justify-between mb-16 border-b border-outline-variant pb-8">
          <Link href="/" className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
            <span className="font-label-md text-label-md" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Back to Details</span>
          </Link>
          <Link href="/" className="font-headline-lg text-headline-lg text-primary tracking-tight" style={{ fontFamily: "Playfair Display, serif" }}>CampusX</Link>
          <div className="w-[88px]" />
        </header>

        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-[24px]">
          {/* Left: Steps */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-24">
              <h2 className="font-headline-md text-headline-md mb-8" style={{ fontFamily: "Playfair Display, serif" }}>Reservation</h2>
              <div className="relative ml-3">
                <div className="progress-line-container">
                  {/* Progress fill */}
                  <div className="absolute left-[-1px] top-[10px] w-px bg-primary z-10" style={{ height: "15%" }} />
                  <ul className="relative space-y-8">
                    {[
                      { step: 1, label: "Select Tickets", active: true, href: `/booking/select?eventId=${eventId}` },
                      { step: 2, label: "Attendee Details", active: false, href: `/booking/attendee?eventId=${eventId}` },
                      { step: 3, label: "Payment Info", active: false, href: `/booking/payment?eventId=${eventId}` },
                    ].map((s) => (
                      <li key={s.step} className="relative pl-6">
                        <span className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-surface z-10 ${s.active ? "bg-primary active-pulse" : "bg-surface-variant"}`} />
                        <h3 className={`font-label-md text-label-md mb-1 ${s.active ? "text-primary" : "text-on-surface-variant"}`} style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                          Step {s.step}
                        </h3>
                        <p className={`font-body-md text-body-md ${s.active ? "text-on-surface" : "text-tertiary"}`} style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                          {s.label}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <motion.div
            className="lg:col-span-8 overflow-hidden py-2 px-2 -mx-2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {/* Event Summary */}
            <div className="glass-card-dark rounded-xl p-8 mb-12 shadow-sm flex flex-col md:flex-row gap-6 items-start">
              <div className="w-24 h-24 rounded-lg bg-surface-variant flex-shrink-0 overflow-hidden">
                <img
                  alt="Event Thumbnail"
                  className="w-full h-full object-cover"
                  src={event.image}
                />
              </div>
              <div className="flex-grow">
                <div className="font-caption text-caption text-outline mb-2 uppercase tracking-widest border border-outline-variant rounded-full px-3 py-1 inline-block" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  {event.category || "Event"}
                </div>
                <h1 className="font-headline-md text-headline-md mb-2" style={{ fontFamily: "Playfair Display, serif" }}>{event.title}</h1>
                <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-2 mb-1" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  <span className="material-symbols-outlined text-sm">calendar_today</span> {event.date}
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-2" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  <span className="material-symbols-outlined text-sm">location_on</span> {event.location}
                </p>
              </div>
            </div>

            {/* Ticket Selection */}
            <div className="space-y-8">
              <h2 className="font-headline-md text-headline-md mb-6 pb-4 border-b border-outline-variant" style={{ fontFamily: "Playfair Display, serif" }}>Select Your Tier</h2>

              {/* Solo */}
              <label className="block relative cursor-pointer group" onClick={() => setSelected("solo")}>
                <div className={`glass-card-dark rounded-xl p-6 border-2 transition-all duration-300 hover:bg-surface-container-low flex justify-between items-center ${selected === "solo" ? "border-primary shadow-primary-glow" : "border-transparent"}`}>
                  <div>
                    <h3 className="font-label-md text-label-md mb-1" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Solo Pass</h3>
                    <p className="font-caption text-caption text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Entry for 1 person. Separate QR code.</p>
                  </div>
                  <div className="text-right">
                    <span className="font-headline-md text-headline-md block mb-1" style={{ fontFamily: "Playfair Display, serif" }}>$15.00</span>
                    <span className="font-caption text-caption text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Standard Rate</span>
                  </div>
                </div>
                {selected === "solo" && (
                  <div className="absolute top-1/2 -translate-y-1/2 right-6">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                )}
              </label>

              {/* Duo */}
              <label className="block relative cursor-pointer group" onClick={() => setSelected("duo" as any)}>
                <div className={`glass-card-dark rounded-xl p-6 border-2 transition-all duration-300 hover:bg-surface-container-low flex justify-between items-center ${selected === "duo" as any ? "border-primary shadow-primary-glow" : "border-transparent"}`}>
                  <div>
                    <h3 className="font-label-md text-label-md mb-1" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Duo Pass</h3>
                    <p className="font-caption text-caption text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Entry for 2 people. 1 shared QR code.</p>
                  </div>
                  <div className="text-right">
                    <span className="font-headline-md text-headline-md block mb-1" style={{ fontFamily: "Playfair Display, serif" }}>$25.00</span>
                    <span className="font-caption text-caption text-primary" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Save $5.00</span>
                  </div>
                </div>
                {selected === "duo" as any && (
                  <div className="absolute top-1/2 -translate-y-1/2 right-6">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                )}
              </label>

              {/* Squad */}
              <label className="block relative cursor-pointer group" onClick={() => setSelected("squad" as any)}>
                <div className={`glass-card-dark rounded-xl p-6 border-2 transition-all duration-300 hover:bg-surface-container-low flex justify-between items-center ${selected === "squad" as any ? "border-primary shadow-primary-glow" : "border-transparent"}`}>
                  <div>
                    <h3 className="font-label-md text-label-md mb-1" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Squad Pass</h3>
                    <p className="font-caption text-caption text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Entry for 4 people. 1 shared QR code.</p>
                  </div>
                  <div className="text-right">
                    <span className="font-headline-md text-headline-md block mb-1" style={{ fontFamily: "Playfair Display, serif" }}>$45.00</span>
                    <span className="font-caption text-caption text-primary" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Best Value</span>
                  </div>
                </div>
                {selected === "squad" as any && (
                  <div className="absolute top-1/2 -translate-y-1/2 right-6">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                )}
              </label>

              {/* Quantity */}
              <div className="flex items-center justify-between pt-6 border-t border-outline-variant">
                <span className="font-label-md text-label-md" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Quantity</span>
                <div className="flex items-center gap-4 bg-surface-container-low rounded-lg p-1 border border-outline-variant">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-8 h-8 flex items-center justify-center rounded text-on-surface hover:bg-surface-variant transition-colors">
                    <span className="material-symbols-outlined text-sm">remove</span>
                  </button>
                  <span className="font-body-md text-body-md w-8 text-center">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="w-8 h-8 flex items-center justify-center rounded text-on-surface hover:bg-surface-variant transition-colors">
                    <span className="material-symbols-outlined text-sm">add</span>
                  </button>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-8 flex justify-end">
                <Link href={`/booking/attendee?eventId=${eventId}&passType=${selected}&qty=${qty}`} className="btn-shimmer text-black hover:text-white font-label-md text-label-md px-8 py-4 rounded-lg flex items-center gap-2" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  Continue to Details <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

export default function BookingSelectPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <BookingSelectContent />
    </Suspense>
  );
}
