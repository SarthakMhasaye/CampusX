"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import { richEventDetailsMap, myTickets } from "../lib/data";

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventId?: string;
}

const TABS = ["About", "Schedule", "Speakers", "Gallery", "Reviews"];

export default function EventModal({ isOpen, onClose, eventId }: EventModalProps) {
  const [activeTab, setActiveTab] = useState("About");
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [localReviews, setLocalReviews] = useState<any[]>([]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Resolve active event or fallback to standard neon-nights
  const event = useMemo(() => {
    let evt = richEventDetailsMap[(eventId as keyof typeof richEventDetailsMap)];
    if (!evt && typeof window !== "undefined") {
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
            capacity: "TBA",
            price: "TBA",
            about: customEvt.description || "A newly created event.",
            organizer: { name: "CampusX Organizer", role: "Event Curator", image: customEvt.image },
            schedule: [],
            speakers: [],
            gallery: [customEvt.image],
            reviews: []
          };
        }
      }
    }
    return evt || richEventDetailsMap["neon-nights"];
  }, [eventId]);

  // Sync local reviews when event changes
  useEffect(() => {
    if (event) {
      const savedReviewsStr = localStorage.getItem(`campusx-reviews-${event.id || eventId}`);
      let savedReviews = [];
      if (savedReviewsStr) {
         try { savedReviews = JSON.parse(savedReviewsStr); } catch {}
      }
      setLocalReviews(savedReviews.length > 0 ? savedReviews : (event.reviews || []));
      setIsWritingReview(false);
      setReviewText("");
      setReviewRating(5);
    }
  }, [event, eventId]);

  const isEventOver = useMemo(() => {
    if (!event || !event.date) return false;
    let dateStr = event.date;
    if (dateStr.includes("•")) {
      dateStr = dateStr.split("•")[0] + " " + new Date().getFullYear();
    }
    const evtTime = new Date(dateStr).getTime();
    return !isNaN(evtTime) && evtTime < Date.now();
  }, [event]);

  const hasTicket = useMemo(() => {
    if (!event) return false;
    if (typeof window === "undefined") return false;
    const bookedLocally = localStorage.getItem(`campusx-booked-${event.id || eventId}`);
    if (bookedLocally) return true;
    return myTickets.some(t => t.event === event.title);
  }, [event, eventId]);

  const canWriteReview = isEventOver && hasTicket;

  const submitReview = () => {
    if (!reviewText.trim()) return;
    const newReview = {
      initials: "ME",
      name: "Current User",
      role: "Attendee",
      rating: reviewRating,
      color: "bg-primary/20 text-primary",
      stars: "text-primary",
      review: reviewText,
    };
    const updatedReviews = [newReview, ...localReviews];
    setLocalReviews(updatedReviews);
    localStorage.setItem(`campusx-reviews-${event?.id || eventId}`, JSON.stringify(updatedReviews));
    setIsWritingReview(false);
    setReviewText("");
  };

  // Sync bookmark state whenever eventId, isOpen, or event changes
  useEffect(() => {
    if (!isOpen || !event) return;
    
    const saved = localStorage.getItem("campusx-bookmarks");
    let currentBookmarks: string[] = ["1", "2", "3", "5", "6"]; // default bookmarked event IDs
    if (saved !== null) {
      try {
        currentBookmarks = JSON.parse(saved);
      } catch {
        currentBookmarks = ["1", "2", "3", "5", "6"];
      }
    } else {
      localStorage.setItem("campusx-bookmarks", JSON.stringify(currentBookmarks));
    }
    
    const targetId = event?.id || eventId || "neon-nights";
    setIsBookmarked(currentBookmarks.includes(targetId));
  }, [isOpen, eventId, event]);

  const handleLikeToggle = () => {
    const targetId = event?.id || eventId || "neon-nights";
    const saved = localStorage.getItem("campusx-bookmarks");
    let currentBookmarks: string[] = ["1", "2", "3", "5", "6"];
    if (saved !== null) {
      try {
        currentBookmarks = JSON.parse(saved);
      } catch {
        currentBookmarks = ["1", "2", "3", "5", "6"];
      }
    }
    
    let updated: string[];
    if (currentBookmarks.includes(targetId)) {
      updated = currentBookmarks.filter(id => id !== targetId);
      setIsBookmarked(false);
    } else {
      updated = [...currentBookmarks, targetId];
      setIsBookmarked(true);
    }
    
    localStorage.setItem("campusx-bookmarks", JSON.stringify(updated));
    // Dispatch local custom event so that pages like Bookmarks update instantly
    window.dispatchEvent(new Event("bookmarks-changed"));
  };

  const scrollTo = (id: string) => {
    document.getElementById(`modal-${id}`)?.scrollIntoView({ behavior: "smooth" });
    setActiveTab(id);
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: event.title,
          text: `Check out ${event.title} on CampusX!`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      }
    } catch (err) {
      console.error("Share failed", err);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 lg:p-6 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          {/* Blurred background */}
          <div className="fixed inset-0 z-0">
            <img src={event.image} alt="" className="w-full h-full object-cover opacity-20 blur-2xl scale-110" />
            <div className="absolute inset-0 bg-background/90 backdrop-blur-3xl" />
          </div>

          {/* Modal canvas */}
          <motion.div
            className="relative w-full max-w-screen-xl mx-auto z-10 glass-panel cinematic-shadow rounded-[24px] overflow-hidden flex flex-col max-h-[calc(100vh-64px)] lg:max-h-[85vh]"
            style={{ background: "rgba(252,249,248,0.85)" }}
            initial={{ scale: 0.96, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 24, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-[60] w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-high/50 backdrop-blur-md border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors group"
            >
              <span className="material-symbols-outlined transition-transform group-hover:scale-110">close</span>
            </button>

            {/* Scrollable body */}
            <div className="overflow-y-auto flex-1 scroll-smooth" id="modal-scroll-container">

              {/* ── Cinematic Hero (Split Optimized Panel) ── */}
              <div className="relative w-full flex flex-col lg:flex-row overflow-hidden border-b border-outline-variant shrink-0" style={{ background: "rgba(252,249,248,0.95)" }}>
                {/* Left Side: Title & Meta Info */}
                <div className="w-full lg:w-[55%] p-8 lg:p-12 flex flex-col justify-center relative z-20">
                  <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-2">
                      <span className="px-3.5 py-1 rounded-full bg-[#FF6A1A]/10 text-[#FF6A1A] border border-[#FF6A1A]/20 font-label-md text-xs uppercase tracking-wider font-bold">
                        Featured {event.category}
                      </span>
                    </div>
                    <h1 className="text-[32px] sm:text-[38px] lg:text-[44px] text-on-surface font-bold leading-tight" style={{ fontFamily: "Playfair Display, serif" }}>
                      {event.title}
                    </h1>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-6 text-on-surface-variant font-label-md text-label-md mt-2">
                      <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-[#FF6A1A] text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
                        <span className="font-semibold">{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-[#FF6A1A] text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                        <span className="font-semibold">{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side: Image Banner & Booking Actions */}
                <div className="w-full lg:w-[45%] relative min-h-[350px] lg:min-h-[440px] overflow-hidden bg-black flex flex-col justify-end p-8 lg:p-10">
                  <div className="absolute inset-0 z-0 slow-zoom">
                    <img 
                      src={event.image} 
                      alt={event.title} 
                      className="w-full h-full object-cover scale-[1.08]" 
                    />
                  </div>
                  {/* Subtle dark gradient overlay to make buttons and progress bar pop */}
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                  
                  {/* Progress & Actions container */}
                  <div className="relative z-20 w-full flex flex-col gap-6 mt-auto">
                    <div className="w-full bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10 flex flex-col gap-2">
                      <div className="flex justify-between items-center w-full">
                        <span className="font-label-md text-xs text-white/95 font-bold uppercase tracking-wider">Tickets Sold</span>
                        <span className="font-label-md text-xs text-[#FF6A1A] font-bold">{event.ticketsSold}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-[#FF6A1A] rounded-full" style={{ width: `${event.ticketsSold}%` }} />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 w-full">
                      <Link
                        href={`/booking/select?eventId=${event?.id || eventId || "neon-nights"}`}
                        onClick={onClose}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FF6A1A] hover:bg-[#FF6A1A]/90 text-white rounded-xl font-label-md text-label-md font-bold transition-all shadow-lg shadow-orange-500/20 active:scale-95 cursor-pointer text-center"
                      >
                        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>confirmation_number</span>
                        Book Ticket
                      </Link>
                      <button 
                        onClick={handleLikeToggle}
                        className={`w-12 h-12 flex items-center justify-center backdrop-blur-md border rounded-xl hover:scale-105 transition-all active:scale-95 group ${
                          isBookmarked 
                            ? "bg-[#FF6A1A]/20 border-[#FF6A1A] text-[#FF6A1A] shadow-md" 
                            : "bg-white/10 border-white/20 text-white hover:text-[#FF6A1A]"
                        }`}
                      >
                        <span 
                          className="material-symbols-outlined group-hover:scale-110 transition-transform text-xl"
                          style={{ fontVariationSettings: isBookmarked ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          favorite
                        </span>
                      </button>
                      <button onClick={handleShare} className="w-12 h-12 flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-xl hover:scale-105 hover:text-[#FF6A1A] transition-all active:scale-95 group">
                        <span className="material-symbols-outlined group-hover:scale-110 transition-transform text-xl">share</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Content body ── */}
              <div className="relative z-30 bg-background/95 w-full">

                {/* Sticky tab nav */}
                <div className="sticky top-0 z-40 bg-surface/90 backdrop-blur-xl border-b border-outline-variant px-10 pt-4">
                  <nav className="flex gap-10 overflow-x-auto hide-scrollbar">
                    {TABS.map((tab) => (
                      <button
                        key={tab}
                        onClick={() => scrollTo(tab)}
                        className={`pb-4 font-label-md text-label-md whitespace-nowrap transition-colors ${
                          activeTab === tab
                            ? "text-primary-container border-b-2 border-primary-container"
                            : "text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">

                  {/* ── Left column ── */}
                  <div className="lg:col-span-8 flex flex-col gap-10">

                    {/* About */}
                    <div className="flex flex-col gap-10 pt-4" id="modal-About">
                      <section className="flex flex-col gap-6">
                        <h2 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Experience the Future</h2>
                        <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                          {event.description}
                        </p>
                      </section>
                      <section className="flex flex-col gap-4">
                        <div className="flex flex-wrap gap-2">
                          {[event.category, "Interdisciplinary", "Campus Life"].map((t) => (
                            <span key={t} className="px-4 py-2 rounded-full bg-surface-container-high border border-outline-variant font-label-md text-label-md text-on-surface">{t}</span>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-4 py-2 rounded-full bg-primary-container/10 border border-primary-container/30 font-label-md text-label-md text-primary-container">Energetic</span>
                          <span className="px-4 py-2 rounded-full bg-secondary-container/10 border border-secondary-container/30 font-label-md text-label-md text-secondary-container">Exciting</span>
                          <span className="px-4 py-2 rounded-full bg-primary-container/10 border border-primary-container/30 font-label-md text-label-md text-primary-container flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">trending_up</span> Trending
                          </span>
                        </div>
                      </section>
                    </div>

                    {/* Schedule */}
                    {event.schedule && event.schedule.length > 0 && (
                      <section className="flex flex-col gap-6 pt-8 border-t border-outline-variant" id="modal-Schedule">
                        <h2 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Schedule</h2>
                        <div className="flex flex-col gap-4">
                          {event.schedule.map((s, index) => (
                            <div key={index} className="flex gap-4 items-start p-4 bg-surface-container rounded-xl border border-outline-variant hover:border-primary-container/50 transition-colors">
                              <div className="font-label-md text-label-md text-primary-container w-24 shrink-0 mt-1">{s.time}</div>
                              <div>
                                <h3 className="font-label-md text-label-md text-on-surface">{s.title}</h3>
                                <p className="font-body-md text-body-md text-on-surface-variant text-sm mt-1">{s.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Speakers */}
                    {event.speakers && event.speakers.length > 0 && (
                      <section className="flex flex-col gap-6 pt-8 border-t border-outline-variant" id="modal-Speakers">
                        <h2 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Speakers & Artists</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {event.speakers.map((p, index) => (
                            <div key={index} className="flex items-center gap-4 p-4 bg-surface-container rounded-xl border border-outline-variant group cursor-pointer hover:bg-surface-container-high transition-colors">
                              <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-transparent group-hover:border-primary-container transition-colors">
                                <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <h3 className="font-label-md text-label-md text-on-surface group-hover:text-primary-container transition-colors">{p.name}</h3>
                                <p className="font-body-md text-body-md text-on-surface-variant text-sm">{p.role}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Gallery */}
                    {event.gallery && event.gallery.length > 0 && (
                      <section className="flex flex-col gap-6 pt-8 border-t border-outline-variant" id="modal-Gallery">
                        <h2 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Gallery</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {event.gallery.map((src, i) => (
                            <div key={i} className="aspect-square rounded-xl overflow-hidden border border-outline-variant">
                              <img src={src} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Reviews */}
                    <section className="flex flex-col gap-6 pt-8 border-t border-outline-variant" id="modal-Reviews">
                      <div className="flex justify-between items-center">
                        <h2 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Reviews</h2>
                        {!isWritingReview && canWriteReview && (
                          <button onClick={() => setIsWritingReview(true)} className="px-4 py-2 bg-[#FF6A1A] hover:bg-[#FF6A1A]/90 text-white rounded-xl font-label-md text-sm transition-all shadow-md active:scale-95">
                            Write a Review
                          </button>
                        )}
                        {!isWritingReview && !canWriteReview && (
                          <p className="text-on-surface-variant font-body-md italic text-sm">
                            {!isEventOver ? "Reviews will be available after the event." : "You must attend to review."}
                          </p>
                        )}
                      </div>

                      {isWritingReview && (
                        <div className="p-5 bg-surface-container rounded-xl border border-[#FF6A1A]/30 flex flex-col gap-4 float-anim">
                          <div className="flex items-center gap-2">
                            <span className="font-label-md text-on-surface">Your Rating:</span>
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <span 
                                  key={star} 
                                  onClick={() => setReviewRating(star)}
                                  className={`material-symbols-outlined cursor-pointer text-[24px] hover:scale-110 transition-transform ${star <= reviewRating ? "text-[#FF6A1A]" : "text-outline-variant"}`} 
                                  style={{ fontVariationSettings: "'FILL' 1" }}
                                >
                                  star
                                </span>
                              ))}
                            </div>
                          </div>
                          <textarea 
                            className="w-full bg-surface p-4 rounded-xl border border-outline-variant focus:outline-none focus:border-[#FF6A1A] text-on-surface placeholder:text-on-surface-variant/50 resize-none font-body-md" 
                            rows={3} 
                            placeholder="Share your experience..."
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                          />
                          <div className="flex gap-3 justify-end mt-1">
                            <button onClick={() => setIsWritingReview(false)} className="px-5 py-2 font-label-md text-on-surface-variant hover:text-on-surface transition-colors rounded-lg">Cancel</button>
                            <button onClick={submitReview} className="px-5 py-2 bg-[#FF6A1A] hover:bg-[#FF6A1A]/90 text-white rounded-xl font-label-md transition-all active:scale-95 shadow-md">Submit</button>
                          </div>
                        </div>
                      )}

                      {localReviews.length > 0 ? (
                        <div className="flex flex-col gap-4">
                          {localReviews.map((r, index) => (
                            <div key={index} className="p-6 bg-surface-container rounded-xl border border-outline-variant">
                              <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                  <div className={`w-10 h-10 rounded-full ${r.color} flex items-center justify-center font-label-md text-label-md`}>{r.initials}</div>
                                  <div>
                                    <p className="font-label-md text-label-md text-on-surface">{r.name}</p>
                                    <p className="font-caption text-caption text-on-surface-variant">{r.role}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <span key={i} className={`material-symbols-outlined text-[18px] ${i < r.rating ? r.stars : "text-outline-variant"}`} style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                  ))}
                                </div>
                              </div>
                              <p className="font-body-md text-body-md text-on-surface-variant">{r.review}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-on-surface-variant font-body-md italic mt-2">No reviews yet. Be the first to write one!</p>
                      )}
                    </section>
                  </div>

                  {/* ── Right sidebar ── */}
                  <div className="lg:col-span-4 flex flex-col gap-6">

                    {/* Organizer */}
                    <div className="glass-panel p-6 rounded-xl flex flex-col gap-4 sticky top-[90px]">
                      <h3 className="font-caption text-caption text-on-surface-variant uppercase tracking-wider">Organized By</h3>
                      <div className="flex items-center gap-4 mt-2 cursor-pointer">
                        <div className="w-12 h-12 rounded-full bg-surface-container-highest border border-outline-variant overflow-hidden flex-shrink-0">
                          <img src={event.organizer.image} alt={event.organizer.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-label-md text-label-md text-on-surface">{event.organizer.name}</p>
                          <p className="font-body-md text-body-md text-on-surface-variant text-sm">{event.organizer.role}</p>
                        </div>
                      </div>
                    </div>

                    {/* Lineup */}
                    {event.lineup && event.lineup.length > 0 && (
                      <div className="glass-panel p-6 rounded-xl flex flex-col gap-4 sticky top-[220px]">
                        <div className="flex justify-between items-center">
                          <h3 className="font-caption text-caption text-on-surface-variant uppercase tracking-wider">Lineup</h3>
                          <button className="text-primary-container font-label-md text-label-md hover:underline">View All</button>
                        </div>
                        <div className="flex flex-wrap gap-4 mt-2">
                          {event.lineup.map((a, index) => (
                            <div key={index} className="flex flex-col items-center gap-2 group cursor-pointer">
                              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary-container transition-colors">
                                <img src={a.img} alt={a.name} className="w-full h-full object-cover" />
                              </div>
                              <span className="font-label-md text-label-md text-on-surface text-xs">{a.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </div>

                <div className="h-16" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

