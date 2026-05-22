"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import EventModal from "./EventModal";
import { richEventDetailsMap } from "../lib/data";

interface EventCardData {
  id: string;
  image: string;
  category: string;
  title: string;
  description: string;
}

interface EventCarouselProps {
  title: string;
  events: EventCardData[];
  id?: string;
}

function sortByDate(list: EventCardData[]) {
  return [...list].sort((a: any, b: any) => {
    const dateA = richEventDetailsMap[a.id as keyof typeof richEventDetailsMap]?.date || a.date || "";
    const dateB = richEventDetailsMap[b.id as keyof typeof richEventDetailsMap]?.date || b.date || "";
    const tA = new Date(dateA.split("•")[0].trim() + " 2024").getTime() || 0;
    const tB = new Date(dateB.split("•")[0].trim() + " 2024").getTime() || 0;
    return tA - tB;
  });
}

export default function EventCarousel({ title, events, id }: EventCarouselProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Start with server-safe sorted defaults (no localStorage on SSR)
  const [allEvents, setAllEvents] = useState<EventCardData[]>(() =>
    id === "upcoming-ateliers" ? sortByDate(events) : events
  );

  // Load custom events from localStorage after hydration + listen for live updates
  useEffect(() => {
    if (id !== "upcoming-ateliers") return;

    const loadCustom = () => {
      const customStr = localStorage.getItem("custom-events");
      if (customStr) {
        try {
          const customEvents = JSON.parse(customStr);
          setAllEvents(sortByDate([...customEvents, ...events]));
        } catch (e) {
          setAllEvents(sortByDate(events));
        }
      } else {
        setAllEvents(sortByDate(events));
      }
    };

    // Load once immediately after hydration
    loadCustom();

    window.addEventListener("storage", loadCustom);
    window.addEventListener("custom-events-updated", loadCustom);
    return () => {
      window.removeEventListener("storage", loadCustom);
      window.removeEventListener("custom-events-updated", loadCustom);
    };
  }, [events, id]);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const offset = direction === "left" ? -400 : 400;
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="mb-16" id={id}>
        <div className="px-[20px] md:px-[64px] mb-6 flex items-center justify-between">
          <motion.h2
            className="font-headline-md text-headline-md text-on-surface font-bold"
            style={{ fontFamily: "Playfair Display, serif" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {title}
          </motion.h2>

          {/* Premium Navigation Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleScroll("left")}
              className="w-10 h-10 rounded-full border border-outline/30 bg-surface/50 backdrop-blur-sm flex items-center justify-center text-on-surface hover:text-[#FF6A1A] hover:border-[#FF6A1A] active:scale-95 transition-all duration-300 cursor-pointer outline-none"
              aria-label="Scroll left"
            >
              <span className="material-symbols-outlined text-xl font-bold">chevron_left</span>
            </button>
            <button
              onClick={() => handleScroll("right")}
              className="w-10 h-10 rounded-full border border-outline/30 bg-surface/50 backdrop-blur-sm flex items-center justify-center text-on-surface hover:text-[#FF6A1A] hover:border-[#FF6A1A] active:scale-95 transition-all duration-300 cursor-pointer outline-none"
              aria-label="Scroll right"
            >
              <span className="material-symbols-outlined text-xl font-bold">chevron_right</span>
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto hide-scrollbar gap-6 px-[20px] md:px-[64px] pb-8 snap-x snap-mandatory min-h-[300px] scroll-smooth"
        >
          {allEvents.map((event, i) => {
            const details = richEventDetailsMap[event.id as keyof typeof richEventDetailsMap];
            return (
              <motion.div
                key={event.id}
                className="snap-start flex-none w-[300px] md:w-[380px] group cursor-pointer bg-surface/30 rounded-2xl p-3 border border-outline/5 hover:border-[#FF6A1A]/20 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(255,106,26,0.06)] hover:-translate-y-1"
                onClick={() => {
                  setSelectedEventId(event.id);
                  setIsModalOpen(true);
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              >
                <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-surface-container-high">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[0.8s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                    style={{ backgroundImage: `url('${event.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                  
                  {/* Premium floating glass tag */}
                  <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-md px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase text-on-surface border border-outline/10 shadow-sm">
                    {event.category}
                  </div>
                </div>

                {/* Event Metadata (Real Date & Location) */}
                {(details || (event as any).date) && (
                  <div className="flex items-center gap-2.5 text-[11px] font-semibold text-[#FF6A1A] tracking-wider uppercase mb-2" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                    <span>{details ? details.date.split("•")[0].trim() : (event as any).date}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A1A]/30" />
                    <span className="truncate max-w-[160px]">{details ? details.location.split(",")[0] : "TBD"}</span>
                  </div>
                )}

                <h3
                  className="font-label-md text-lg text-on-surface font-bold mb-1.5 group-hover:text-[#FF6A1A] transition-colors duration-300"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  {event.title}
                </h3>
                <p
                  className="font-body-md text-sm text-on-surface-variant line-clamp-2 leading-relaxed"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  {event.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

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
