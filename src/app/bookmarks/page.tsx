"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { richEventDetailsMap } from "@/lib/data";
import EventModal from "@/components/EventModal";

export default function BookmarksPage() {
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [activeBookmarks, setActiveBookmarks] = useState<Array<{ id: string; image: string; category: string; title: string; description: string }>>([]);

  const loadBookmarks = () => {
    const saved = localStorage.getItem("campusx-bookmarks");
    let currentBookmarks: string[] = ["1", "2", "3", "5", "6"]; // Default bookmarked event IDs
    if (saved !== null) {
      try {
        currentBookmarks = JSON.parse(saved);
      } catch {
        currentBookmarks = ["1", "2", "3", "5", "6"];
      }
    } else {
      localStorage.setItem("campusx-bookmarks", JSON.stringify(currentBookmarks));
    }

    let customEvents: any[] = [];
    const customStr = localStorage.getItem("custom-events");
    if (customStr) {
      try {
        customEvents = JSON.parse(customStr);
      } catch {}
    }
    
    const list = currentBookmarks.map(id => {
      let details: any = richEventDetailsMap[id as keyof typeof richEventDetailsMap];
      if (!details) {
        const customEvt = customEvents.find(e => e.id === id);
        if (customEvt) {
          details = {
            id: customEvt.id,
            image: customEvt.image,
            category: customEvt.category || "Custom Event",
            title: customEvt.title,
            description: customEvt.description || "A newly created event.",
          };
        }
      }
      if (!details) return null;
      return {
        id,
        image: details.image,
        category: details.category,
        title: details.title,
        description: details.description
      };
    }).filter(Boolean) as Array<{ id: string; image: string; category: string; title: string; description: string }>;
    
    setActiveBookmarks(list);
  };

  useEffect(() => {
    setMounted(true);
    loadBookmarks();
    window.addEventListener("bookmarks-changed", loadBookmarks);
    return () => {
      window.removeEventListener("bookmarks-changed", loadBookmarks);
    };
  }, []);

  const handleRemoveBookmark = (id: string) => {
    const saved = localStorage.getItem("campusx-bookmarks");
    let currentBookmarks: string[] = ["1", "2", "3", "5", "6"];
    if (saved !== null) {
      try {
        currentBookmarks = JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    const updated = currentBookmarks.filter(item => item !== id);
    localStorage.setItem("campusx-bookmarks", JSON.stringify(updated));
    window.dispatchEvent(new Event("bookmarks-changed"));
  };

  if (!mounted) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-background pt-32 pb-24" />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-background pt-32 pb-24">
        {/* Glow */}
        <div className="glow-orb w-[500px] h-[500px] top-0 right-[-100px]" style={{ background: "rgba(255, 106, 26, 0.08)" }} />

        <div className="max-w-[1280px] mx-auto px-[20px] md:px-[64px]">
          {/* Header */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
              My Bookmarks
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              Events you&apos;ve saved for later.
            </p>
          </motion.div>

          {/* Grid */}
          <AnimatePresence mode="popLayout">
            {activeBookmarks.length === 0 ? (
              <motion.div 
                className="flex flex-col items-center justify-center text-center py-20 px-6 bg-surface-container/30 backdrop-blur-md rounded-2xl border border-outline-variant max-w-2xl mx-auto"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
              >
                <span className="material-symbols-outlined text-[64px] text-on-surface-variant/40 mb-4">bookmark_border</span>
                <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2" style={{ fontFamily: "Playfair Display, serif" }}>No Saved Events</h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mb-6" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  You haven&apos;t bookmarked any events yet. Explore events on the home page and like them to save them here!
                </p>
                <Link href="/" className="px-6 py-3 bg-[#FF6A1A] hover:bg-[#FF6A1A]/90 text-white rounded-xl font-label-md text-label-md transition-all shadow-lg shadow-orange-500/20 active:scale-95">
                  Explore Events
                </Link>
              </motion.div>
            ) : (
              <div 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {activeBookmarks.map((event, i) => (
                  <motion.div
                    key={event.id}
                    className="group cursor-pointer"
                    onClick={() => {
                      setSelectedEventId(event.id);
                      setIsModalOpen(true);
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                    transition={{ delay: i * 0.04, duration: 0.5, ease: "easeOut" }}
                  >
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-surface-container-high transition-transform duration-500 group-hover:scale-105 group-hover:shadow-2xl">
                      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${event.image}')` }} />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                      <div className="absolute top-4 left-4 bg-surface/80 backdrop-blur-sm px-3 py-1 rounded-full text-caption font-bold text-on-surface">
                        {event.category}
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation(); // Avoid triggering open modal
                          handleRemoveBookmark(event.id);
                        }}
                        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-surface/80 backdrop-blur-sm text-primary-container hover:scale-110 transition-transform z-10"
                      >
                        <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>bookmark</span>
                      </button>
                    </div>
                    <h3 className="font-label-md text-lg text-on-surface font-bold mb-1 group-hover:text-[#FF6A1A] transition-colors" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                      {event.title}
                    </h3>
                    <p className="font-body-md text-sm text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                      {event.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Footer />
      <EventModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setSelectedEventId(null);
        }} 
        eventId={selectedEventId || undefined}
      />
    </>
  );
}
