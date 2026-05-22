"use client";

import { motion } from "framer-motion";
import OrganizerSidebar from "@/components/OrganizerSidebar";
import Link from "next/link";
import { useState, useEffect } from "react";
import { richEventDetailsMap } from "@/lib/data";

export default function ManageEventsPage() {
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [customEvents, setCustomEvents] = useState<any[]>([]);
  const [ticketsSold, setTicketsSold] = useState(410);
  const [revenue, setRevenue] = useState(14200.00);

  useEffect(() => {
    const customStr = localStorage.getItem("custom-events");
    const currentUserEmail = localStorage.getItem("user-email") || "guest";
    let loadedEvents: any[] = [];
    if (customStr) {
      try {
        const allEvents = JSON.parse(customStr);
        loadedEvents = allEvents.filter((e: any) => e.organizerEmail === currentUserEmail);
      } catch (e) {}
    }
    
    // Also inject all default platform events so organizers can test stats & CSV export
    const defaultEvents = Object.keys(richEventDetailsMap).map((key) => {
      const e = richEventDetailsMap[key as keyof typeof richEventDetailsMap];
      return {
        id: key,
        title: e.title,
        date: e.date,
        image: e.image,
      };
    });

    setCustomEvents([...loadedEvents, ...defaultEvents]);
  }, []);

  useEffect(() => {
    if (!selectedEventId) return;
    
    // Compute real tickets sold from local storage
    const existingStr = localStorage.getItem("campusx-booked-tickets");
    let actualSold = 0;
    if (existingStr) {
      try {
        const allTickets = JSON.parse(existingStr);
        const eventTickets = allTickets.filter((t: any) => t.eventId === selectedEventId);
        actualSold = eventTickets.reduce((sum: number, t: any) => sum + (t.ticketCodes ? t.ticketCodes.length : 1), 0);
      } catch (e) {}
    }
    
    // Add some base numbers so empty events still show stats
    setTicketsSold(Math.max(120, actualSold));
    setRevenue(Math.max(3400, actualSold * 25));

    // Little simulated live bump
    const timer = setInterval(() => {
      setTicketsSold(prev => {
        const inc = Math.floor(Math.random() * 3);
        if (prev + inc > 500) return 500;
        return prev + inc;
      });
      setRevenue(prev => prev + (Math.floor(Math.random() * 50) + 10));
    }, 4000);
    return () => clearInterval(timer);
  }, [selectedEventId]);

  const handleDelete = (id: string) => {
    const customStr = localStorage.getItem("custom-events");
    let allEvents = [];
    if (customStr) allEvents = JSON.parse(customStr);
    
    allEvents = allEvents.filter((e: any) => e.id !== id);
    localStorage.setItem("custom-events", JSON.stringify(allEvents));

    const currentUserEmail = localStorage.getItem("user-email") || "guest";
    setCustomEvents(allEvents.filter((e: any) => e.organizerEmail === currentUserEmail));
  };

  const handleExportCSV = () => {
    if (!selectedEventId) return;
    const existingStr = localStorage.getItem("campusx-booked-tickets");
    if (!existingStr) {
      alert("No attendees found for this event.");
      return;
    }
    const allTickets = JSON.parse(existingStr);
    const eventTickets = allTickets.filter((t: any) => t.eventId === selectedEventId);
    
    if (eventTickets.length === 0) {
      alert("No attendees found for this event.");
      return;
    }

    let csvContent = "Booking ID,Event,Pass Type,Admit Count,Ticket Codes\n";
    
    eventTickets.forEach((t: any) => {
      const codes = t.ticketCodes ? t.ticketCodes.join(" | ") : t.ticketCode;
      const row = `"${t.id}","${t.event}","${t.tier}","${t.admit}","${codes}"`;
      csvContent += row + "\n";
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `attendees_${selectedEventId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Helper to compute stats for a specific event
  const getEventStats = (eventId: string) => {
    let sold = 0;
    let rev = 0;
    const existingStr = localStorage.getItem("campusx-booked-tickets");
    if (existingStr) {
      try {
        const allTickets = JSON.parse(existingStr);
        const eventTickets = allTickets.filter((t: any) => t.eventId === eventId);
        eventTickets.forEach((t: any) => {
          sold += (t.ticketCodes ? t.ticketCodes.length : 1);
          // Estimate revenue based on pass type
          let price = 15;
          if (t.tier === "Duo Pass") price = 25;
          if (t.tier === "Squad Pass") price = 45;
          rev += price * (t.qty || 1);
        });
      } catch (e) {}
    }
    return { sold, rev };
  };

  return (
    <div className="flex min-h-screen bg-background">
      <OrganizerSidebar />
      <main className="flex-1 md:ml-64 relative overflow-x-hidden pt-16 md:pt-0">
        <div className="glow-orb w-[500px] h-[500px] top-0 right-[-100px]" style={{ background: "rgba(255,140,66,0.15)" }} />
        <div className="glow-orb w-[500px] h-[500px] bottom-[-20%] left-[-10%]" style={{ background: "rgba(255,140,66,0.15)" }} />

        <div className="px-[20px] md:px-[64px] py-12 max-w-[1280px] mx-auto relative z-10">
          {/* Header Section */}
          <motion.header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-outline-variant pb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="max-w-2xl">
              <h1 className="font-display-lg-mobile md:font-display-lg text-primary mb-2" style={{ fontFamily: "Playfair Display, serif" }}>Manage Your Events</h1>
              <p className="font-body-lg text-on-surface-variant italic" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Curation is the art of selection. Oversee your portfolio of exclusive gatherings.</p>
            </div>
            <div className="flex gap-4">
              <Link href="/create-event" className="px-8 py-4 bg-primary text-on-primary rounded-full font-label-md text-label-md shadow-lg hover:opacity-90 transition-all flex items-center gap-2 cursor-pointer">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
                Create New Event
              </Link>
            </div>
          </motion.header>

          {/* Search & Filter Bar (Minimalist) */}
          <motion.div className="mb-8 flex flex-wrap items-center gap-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}>
            <div className="flex-1 min-w-[280px] relative group">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant transition-colors group-focus-within:text-primary">search</span>
              <input className="w-full pl-8 pr-4 py-3 bg-transparent border-b border-outline-variant focus:border-primary outline-none font-body-md transition-all text-on-surface" placeholder="Search by name or venue..." type="text" style={{ fontFamily: "Hanken Grotesk, sans-serif" }} />
            </div>
            <div className="flex items-center gap-4">
              <button className="px-4 py-2 text-primary font-label-md text-label-md border-b-2 border-primary cursor-pointer">All Events</button>
              <button className="px-4 py-2 text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors cursor-pointer">Live</button>
              <button className="px-4 py-2 text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors cursor-pointer">Drafts</button>
              <button className="px-4 py-2 text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors cursor-pointer">Completed</button>
            </div>
          </motion.div>

          {/* Events List (Bento Grid Style for Premium Feel) */}
          <motion.div className="grid grid-cols-1 lg:grid-cols-12 gap-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
            
            {/* Custom Events */}
            {customEvents.map((evt: any) => {
              const savedReviewsStr = localStorage.getItem(`campusx-reviews-${evt.id}`);
              let reviews = [];
              if (savedReviewsStr) {
                try { reviews = JSON.parse(savedReviewsStr); } catch {}
              }
              const avgRating = reviews.length > 0 
                ? (reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / reviews.length).toFixed(1) 
                : "N/A";

              const stats = getEventStats(evt.id);

              return (
              <div key={evt.id} className="lg:col-span-8 bg-surface-container-lowest p-8 border border-outline-variant/50 rounded-xl flex flex-col md:flex-row gap-8 items-center group hover:border-primary/40 transition-all duration-500 shadow-sm">
                <div className="w-full md:w-48 h-48 bg-surface-container-highest overflow-hidden rounded-lg">
                  <img alt="Event Image" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={evt.image} />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-caption text-caption flex items-center gap-1 uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span> Live
                    </span>
                    <span className="font-caption text-caption text-on-surface-variant">ID: #{evt.id.toUpperCase()}</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>{evt.title}</h3>
                  <p className="font-body-md text-on-surface-variant flex items-center gap-2" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                    <span className="material-symbols-outlined text-[18px]">calendar_today</span> {evt.date}
                  </p>
                  <div className="pt-4 flex items-center gap-6">
                    <button onClick={() => setSelectedEventId(evt.id)} className="text-primary font-label-md text-label-md flex items-center gap-1 hover:underline underline-offset-4 cursor-pointer">
                      <span className="material-symbols-outlined">analytics</span> View Stats
                    </button>
                    <button onClick={() => alert('Drafts and custom events cannot be edited at this time.')} className="text-on-surface-variant font-label-md text-label-md flex items-center gap-1 hover:text-on-surface cursor-pointer">
                      <span className="material-symbols-outlined">edit</span> Edit
                    </button>
                    <button onClick={() => handleDelete(evt.id)} className="text-error font-label-md text-label-md flex items-center gap-1 hover:opacity-70 cursor-pointer">
                      <span className="material-symbols-outlined">delete</span> Delete
                    </button>
                  </div>
                </div>
                <div className="text-right hidden md:block">
                  <p className="font-caption text-caption text-on-surface-variant uppercase tracking-widest mb-1">Revenue</p>
                  <p className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>${stats.rev}</p>
                  <p className="font-caption text-caption text-on-surface-variant uppercase tracking-widest mt-4 mb-1">Rating</p>
                  <p className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>
                    <span className="material-symbols-outlined text-primary text-sm align-middle mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    {avgRating} <span className="text-sm text-on-surface-variant">({reviews.length})</span>
                  </p>
                </div>
              </div>
              )})}

            {/* Empty State Fallback */}
            {customEvents.length === 0 && (
              <div className="lg:col-span-12 border-2 border-dashed border-outline-variant/50 rounded-xl p-12 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mb-4 text-on-surface-variant">
                  <span className="material-symbols-outlined text-3xl">event_busy</span>
                </div>
                <p className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>No Events Created Yet</p>
                <p className="font-body-md text-on-surface-variant mt-2 max-w-md" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  Your event dashboard is empty. Head over to <strong>Create Event</strong> to draft your first luxury experience.
                </p>
              </div>
            )}

          </motion.div>
        </div>

        {/* Modal: Cinematic Event Health */}
        {selectedEventId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-[64px] overflow-y-auto">
            <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setSelectedEventId(null)}></div>
            <div className="relative w-full max-w-5xl bg-surface/95 backdrop-blur-md shadow-2xl overflow-hidden rounded-2xl animate-in fade-in zoom-in duration-300">
              {/* Modal Header / Hero */}
              <div className="relative h-[300px] w-full">
                <img alt="Hero" className="w-full h-full object-cover" src="https://picsum.photos/seed/health/1200/400" />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
                <button className="absolute top-6 right-6 w-12 h-12 rounded-full bg-surface-container-lowest/80 border border-outline-variant/30 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer z-50" onClick={() => setSelectedEventId(null)}>
                  <span className="material-symbols-outlined text-on-surface">close</span>
                </button>
                <div className="absolute bottom-6 left-8">
                  <span className="font-caption text-caption text-primary uppercase tracking-[0.2em] mb-2 block">Real-time Performance</span>
                  <h2 className="font-display-lg-mobile md:font-headline-lg text-display-lg-mobile md:text-headline-lg text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>
                    {customEvents.find(e => e.id === selectedEventId)?.title || "Event Health"}
                  </h2>
                </div>
              </div>
              
              {/* Modal Content */}
              <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Left Column: Growth & Sales */}
                <div className="md:col-span-2 space-y-12">
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <p className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Tickets Sold</p>
                      <p className="font-label-md text-label-md text-primary">{Math.round((ticketsSold / 500) * 100)}% of Capacity</p>
                    </div>
                    <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                      <div className="h-full bg-primary relative transition-all duration-500 ease-out" style={{ width: `${(ticketsSold / 500) * 100}%` }}>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 animate-pulse"></div>
                      </div>
                    </div>
                    <div className="flex justify-between font-caption text-caption text-on-surface-variant">
                      <span>{ticketsSold} Tickets</span>
                      <span>500 Total Capacity</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <p className="font-caption text-caption text-on-surface-variant uppercase tracking-widest mb-1">Total Revenue</p>
                      <p className="font-display-lg-mobile text-display-lg-mobile text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>${revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                      <p className="text-secondary font-label-md text-label-md mt-1 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">trending_up</span> Live metrics
                      </p>
                    </div>
                    <div>
                      <p className="font-caption text-caption text-on-surface-variant uppercase tracking-widest mb-1">Seats Remaining</p>
                      <p className="font-display-lg-mobile text-display-lg-mobile text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>{500 - ticketsSold}</p>
                      <p className="text-on-surface-variant font-label-md text-label-md mt-1 italic">High demand expected</p>
                    </div>
                  </div>
                  
                  <div className="pt-8 border-t border-outline-variant/50">
                    <p className="font-headline-md text-headline-md mb-6 text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>Attendee Growth</p>
                    <div className="h-48 flex items-end gap-2 px-2">
                      <div className="flex-1 bg-surface-container-highest h-[20%] rounded-t-sm hover:bg-primary transition-colors cursor-help" title="Week 1: 12"></div>
                      <div className="flex-1 bg-surface-container-highest h-[35%] rounded-t-sm hover:bg-primary transition-colors cursor-help" title="Week 2: 28"></div>
                      <div className="flex-1 bg-surface-container-highest h-[30%] rounded-t-sm hover:bg-primary transition-colors cursor-help" title="Week 3: 22"></div>
                      <div className="flex-1 bg-surface-container-highest h-[55%] rounded-t-sm hover:bg-primary transition-colors cursor-help" title="Week 4: 45"></div>
                      <div className="flex-1 bg-primary h-[75%] rounded-t-sm" title="Current Week: 68"></div>
                      <div className="flex-1 bg-surface-container-highest h-[0%] rounded-t-sm border-t-2 border-dashed border-outline-variant"></div>
                      <div className="flex-1 bg-surface-container-highest h-[0%] rounded-t-sm border-t-2 border-dashed border-outline-variant"></div>
                    </div>
                    <div className="flex justify-between mt-4 font-caption text-caption text-on-surface-variant uppercase tracking-widest">
                      <span>APR 01</span>
                      <span>TODAY</span>
                      <span>MAY 24</span>
                    </div>
                  </div>
                </div>
                
                {/* Right Column: Quick Insights */}
                <div className="space-y-8 bg-surface-container p-6 rounded-xl border border-outline-variant/30">
                  <div>
                    <h4 className="font-label-md text-label-md text-primary mb-4 uppercase tracking-[0.1em]">Pulse Insights</h4>
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <span className="material-symbols-outlined text-primary">campaign</span>
                        <p className="font-body-md text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}><span className="font-bold text-on-surface">Social Surge:</span> TikTok mention increased traffic by 40% yesterday.</p>
                      </div>
                      <div className="flex gap-4">
                        <span className="material-symbols-outlined text-primary">local_activity</span>
                        <p className="font-body-md text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}><span className="font-bold text-on-surface">VIP Status:</span> 95% of VIP packages are now sold out.</p>
                      </div>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-outline-variant/50">
                    <h4 className="font-label-md text-label-md text-on-surface mb-4">Quick Actions</h4>
                    <div className="flex flex-col gap-3">
                      <button onClick={handleExportCSV} className="w-full text-left py-3 px-4 rounded-lg bg-surface-container-highest hover:bg-primary hover:text-on-primary transition-all font-label-md text-label-md cursor-pointer">Export Attendee List</button>
                      <button className="w-full text-left py-3 px-4 rounded-lg bg-surface-container-highest hover:bg-primary hover:text-on-primary transition-all font-label-md text-label-md cursor-pointer">Boost Campaign</button>
                      <button className="w-full text-left py-3 px-4 rounded-lg bg-surface-container-highest hover:bg-primary hover:text-on-primary transition-all font-label-md text-label-md cursor-pointer">Manage Guestlist</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
