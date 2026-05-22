"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OrganizerSidebar from "@/components/OrganizerSidebar";

export default function CreateEventPage() {
  const [role, setRole] = useState<string | null>(null);
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");

  useEffect(() => {
    setRole(localStorage.getItem("user-role"));
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newEvent = {
      id: Math.random().toString(36).substring(7),
      title: eventName || "Untitled Event",
      date: eventDate || "TBD",
      image: `https://picsum.photos/seed/${Math.random()}/1920/1080`,
      lines: [(eventName || "NEW EVENT").toUpperCase().substring(0, 20), "COMING SOON"],
      feature: { icon: "star", title: "New Highlight", sub: "Special event added" },
      review: { name: "Organizer", text: "Brand new event curated just for you." },
      category: "General",
      description: "An exclusive new event added to the platform.",
      organizerEmail: localStorage.getItem("user-email") || "guest"
    };
    
    const existingStr = localStorage.getItem("custom-events");
    const existing = existingStr ? JSON.parse(existingStr) : [];
    localStorage.setItem("custom-events", JSON.stringify([...existing, newEvent]));
    alert("Event Published Successfully!");
    
    setEventName("");
    setEventDate("");
    e.currentTarget.reset();
  };

  const isOrganizer = role === "organizer";

  return (
    <div className="flex min-h-screen bg-background">
      {isOrganizer ? (
        <OrganizerSidebar />
      ) : (
        <Navbar />
      )}

      <main className={`flex-1 relative overflow-x-hidden ${isOrganizer ? "md:ml-64 pt-16 md:pt-0" : "pt-32"}`}>
        <div className="glow-orb w-[500px] h-[500px] top-0 right-[-100px]" style={{ background: "#FF8C42", opacity: 0.1 }} />

        <div className="px-[20px] md:px-[64px] py-12 max-w-[1280px] mx-auto">
          <motion.div className="mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
              Create New Event
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              Fill in the details below to publish your event to the CampusX community.
            </p>
          </motion.div>

          <motion.div className="max-w-2xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7 }}>
            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Event Name */}
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Event Name</label>
                <input type="text" value={eventName} onChange={(e) => setEventName(e.target.value)} placeholder="e.g. The Neon Architecture Summit" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors outline-none" style={{ fontFamily: "Hanken Grotesk, sans-serif" }} />
              </div>

              {/* Category */}
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Category</label>
                <select className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface transition-colors outline-none appearance-none cursor-pointer" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  <option>Tech &amp; Future</option>
                  <option>Music Sessions</option>
                  <option>Culture &amp; Arts</option>
                  <option>Masterclass</option>
                  <option>Lecture Series</option>
                  <option>Leadership</option>
                </select>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Date</label>
                  <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface transition-colors outline-none" />
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Time</label>
                  <input type="time" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface transition-colors outline-none" />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Location / Venue</label>
                <input type="text" placeholder="e.g. Main Auditorium, West Wing" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors outline-none" style={{ fontFamily: "Hanken Grotesk, sans-serif" }} />
              </div>

              {/* Description */}
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Description</label>
                <textarea rows={5} placeholder="Tell attendees what makes this event unmissable..." className="w-full bg-transparent border border-[#D9D1C7] focus:border-primary rounded-lg px-4 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors outline-none resize-none" style={{ fontFamily: "Hanken Grotesk, sans-serif" }} />
              </div>

              {/* Pass Types */}
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-4 uppercase tracking-widest">Available Pass Types</label>
                <div className="space-y-4">
                  {[
                    { id: "solo", label: "Solo Pass", desc: "1 Person Entry", price: "$15.00" },
                    { id: "duo", label: "Duo Pass", desc: "2 People Entry (Shared QR)", price: "$25.00" },
                    { id: "group", label: "Squad Pass", desc: "4 People Entry (Shared QR)", price: "$45.00" },
                  ].map((pass) => (
                    <label key={pass.id} className="bg-surface-container rounded-xl p-5 flex items-center justify-between border border-outline-variant cursor-pointer group hover:border-[#FF6A1A] transition-colors">
                      <div className="flex items-center gap-4">
                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-outline-variant text-[#FF6A1A] focus:ring-[#FF6A1A]" />
                        <div>
                          <p className="font-label-md text-label-md text-on-surface">{pass.label}</p>
                          <p className="font-caption text-caption text-on-surface-variant">{pass.desc}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-headline-md text-headline-md" style={{ fontFamily: "Playfair Display, serif" }}>{pass.price}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Cover Image Upload */}
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest">Cover Image</label>
                <div className="border-2 border-dashed border-outline-variant rounded-xl p-6 md:p-12 flex flex-col items-center justify-center gap-3 hover:border-secondary transition-colors cursor-pointer group bg-surface-container-lowest">
                  <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-secondary transition-colors">upload</span>
                  <p className="font-body-md text-body-md text-on-surface-variant text-center">Drag &amp; drop or click to upload</p>
                  <p className="font-caption text-caption text-outline">PNG, JPG up to 10MB</p>
                </div>
              </div>

              {/* Organizer Details */}
              <div className="pt-8 border-t border-outline-variant">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-6" style={{ fontFamily: "Playfair Display, serif" }}>Organizer Info</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-6">
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest text-xs">Organizer Name</label>
                    <input type="text" placeholder="e.g. Design Lab" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors outline-none" style={{ fontFamily: "Hanken Grotesk, sans-serif" }} />
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest text-xs">Role / Title</label>
                    <input type="text" placeholder="e.g. Education Guild" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors outline-none" style={{ fontFamily: "Hanken Grotesk, sans-serif" }} />
                  </div>
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest text-xs">Organizer Image URL</label>
                  <input type="text" placeholder="https://..." className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors outline-none" style={{ fontFamily: "Hanken Grotesk, sans-serif" }} />
                </div>
              </div>

              {/* Schedule */}
              <div className="pt-8 border-t border-outline-variant">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Schedule</h3>
                  <button type="button" className="text-[#FF6A1A] font-label-md text-label-md flex items-center gap-1 hover:underline">
                    <span className="material-symbols-outlined text-[18px]">add</span> Add Item
                  </button>
                </div>
                <div className="bg-surface-container rounded-xl p-5 border border-outline-variant space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="sm:col-span-1">
                      <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest text-xs">Time</label>
                      <input type="text" placeholder="e.g. 6:00 PM" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2 font-body-md text-body-md text-on-surface outline-none transition-colors" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest text-xs">Title</label>
                      <input type="text" placeholder="e.g. Intro to Typography" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2 font-body-md text-body-md text-on-surface outline-none transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest text-xs">Description</label>
                    <input type="text" placeholder="Brief description of the session..." className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2 font-body-md text-body-md text-on-surface outline-none transition-colors" />
                  </div>
                </div>
              </div>

              {/* Speakers */}
              <div className="pt-8 border-t border-outline-variant">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Speakers & Artists</h3>
                  <button type="button" className="text-[#FF6A1A] font-label-md text-label-md flex items-center gap-1 hover:underline">
                    <span className="material-symbols-outlined text-[18px]">add</span> Add Speaker
                  </button>
                </div>
                <div className="bg-surface-container rounded-xl p-5 border border-outline-variant space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest text-xs">Name</label>
                      <input type="text" placeholder="Speaker Name" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2 font-body-md text-body-md text-on-surface outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest text-xs">Role / Title</label>
                      <input type="text" placeholder="e.g. UX Designer" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2 font-body-md text-body-md text-on-surface outline-none transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest text-xs">Image URL</label>
                    <input type="text" placeholder="https://..." className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2 font-body-md text-body-md text-on-surface outline-none transition-colors" />
                  </div>
                </div>
              </div>

              {/* Gallery */}
              <div className="pt-8 border-t border-outline-variant">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-6" style={{ fontFamily: "Playfair Display, serif" }}>Gallery Images</h3>
                <div className="border-2 border-dashed border-outline-variant rounded-xl p-6 md:p-8 flex flex-col items-center justify-center gap-3 hover:border-[#FF6A1A] transition-colors cursor-pointer group bg-surface-container-lowest mb-4">
                  <span className="material-symbols-outlined text-3xl text-on-surface-variant group-hover:text-[#FF6A1A] transition-colors">add_photo_alternate</span>
                  <p className="font-body-md text-body-md text-on-surface-variant text-center">Upload gallery images</p>
                </div>
              </div>

              {/* Lineup */}
              <div className="pt-8 border-t border-outline-variant">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Lineup</h3>
                  <button type="button" className="text-[#FF6A1A] font-label-md text-label-md flex items-center gap-1 hover:underline">
                    <span className="material-symbols-outlined text-[18px]">add</span> Add Lineup Member
                  </button>
                </div>
                <div className="bg-surface-container rounded-xl p-5 border border-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest text-xs">Name</label>
                    <input type="text" placeholder="Artist Name" className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2 font-body-md text-body-md text-on-surface outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest text-xs">Image URL</label>
                    <input type="text" placeholder="https://..." className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2 font-body-md text-body-md text-on-surface outline-none transition-colors" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button type="button" className="flex-grow border border-outline-variant text-on-surface font-label-md text-label-md py-4 rounded-lg hover:bg-surface-container transition-all cursor-pointer">
                  Save Draft
                </button>
                <button type="submit" className="flex-grow bg-primary text-on-primary hover:opacity-90 font-label-md text-label-md py-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer">
                  Publish Event <span className="material-symbols-outlined">rocket_launch</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {!isOrganizer && <Footer />}
      </main>
    </div>
  );
}
