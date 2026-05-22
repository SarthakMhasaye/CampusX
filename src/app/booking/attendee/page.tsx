"use client";

import { Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";

function AttendeeDetailsContent() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get("eventId") || "neon-nights";
  const passType = searchParams.get("passType") || "solo";
  const qty = searchParams.get("qty") || "1";
  return (
    <div className="antialiased min-h-screen flex flex-col relative overflow-x-hidden bg-background">
      <div className="glow-orb w-[600px] h-[600px] top-[-100px] right-[-100px]" style={{ background: "#FF8C42", opacity: 0.12 }} />

      <main className="flex-grow w-full max-w-[1280px] mx-auto px-[20px] md:px-[64px] py-12 flex flex-col items-center">
        <header className="w-full flex items-center justify-between mb-16 border-b border-outline-variant pb-8">
          <Link href="/booking/select" className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors">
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
                  { step: 1, label: "Select Tickets", done: true, href: "/booking/select" },
                  { step: 2, label: "Attendee Details", active: true, href: "/booking/attendee" },
                  { step: 3, label: "Payment Info", active: false, href: "/booking/payment" },
                ].map((s) => (
                  <div key={s.step} className="relative pl-6 mb-8">
                    <span className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-surface z-10 ${s.active ? "bg-primary active-pulse" : s.done ? "bg-primary" : "bg-surface-variant"}`} />
                    <h3 className={`font-label-md text-label-md mb-1 ${s.active ? "text-primary" : "text-on-surface-variant"}`} style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Step {s.step}</h3>
                    <p className={`font-body-md text-body-md ${s.active ? "text-on-surface" : "text-tertiary"}`} style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div className="lg:col-span-8" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="font-headline-md text-headline-md mb-6 pb-4 border-b border-outline-variant" style={{ fontFamily: "Playfair Display, serif" }}>Attendee Details</h2>
            <div className="space-y-10">
              
              {(passType === "duo" || passType === "squad") && (
                <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant">
                  <h3 className="font-headline-md text-headline-md mb-4" style={{ fontFamily: "Playfair Display, serif" }}>Team Information</h3>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                    Team / Group Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Design Titans"
                    className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors duration-300 outline-none"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  />
                </div>
              )}

              {Array.from({ length: passType === "solo" ? parseInt(qty) : passType === "duo" ? parseInt(qty) * 2 : parseInt(qty) * 4 }).map((_, i) => (
                <div key={i} className="pb-8 border-b border-outline-variant">
                  <h3 className="font-label-md text-label-md text-primary mb-6 uppercase tracking-widest" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                    {i === 0 ? "Lead Attendee" : `Member ${i + 1} Details`}
                  </h3>
                  <div className="space-y-6">
                    {[
                      { label: "Full Name", type: "text", placeholder: "Your full name" },
                      { label: "Student ID", type: "text", placeholder: "e.g. STU-2024-001" },
                      { label: "Email Address", type: "email", placeholder: "you@university.edu" },
                      { label: "Phone Number", type: "tel", placeholder: "+1 (555) 000-0000" },
                    ].map((field) => (
                      <div key={field.label}>
                        <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors duration-300 outline-none"
                          style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              
              <div className="pt-4 flex justify-between items-center">
                <Link href={`/booking/select?eventId=${eventId}&passType=${passType}&qty=${qty}`} className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
                  <span className="material-symbols-outlined">arrow_back</span> Back
                </Link>
                <Link href={`/booking/payment?eventId=${eventId}&passType=${passType}&qty=${qty}`} className="btn-shimmer text-black hover:text-white font-label-md text-label-md px-8 py-4 rounded-lg flex items-center gap-2" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  Continue to Payment <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

export default function AttendeeDetailsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AttendeeDetailsContent />
    </Suspense>
  );
}
