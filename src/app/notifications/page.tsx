"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Notification Type Definition
interface NotificationItem {
  id: string;
  type: "Events" | "Account";
  unread: boolean;
  title: string;
  time: string;
  description: string;
  avatar?: string;
  icon?: string;
  actionText?: string;
  secondaryActionText?: string;
}

// Initial Notifications Data
const initialNotifications: NotificationItem[] = [
  {
    id: "1",
    type: "Events",
    unread: true,
    title: "Guest Speaker Approved",
    time: "2 hours ago",
    description: "The administration has approved Dr. Aris Thorne as the keynote speaker for the \"Future of Digital Media\" symposium. Please finalize the itinerary.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwgkqtZ-bp_zQ_BkDqezxV-7RyM65GUoTcnp-ztH_928c9Nmc-qYW25jwGjTO2ar6XMPtzREwiUKSd60csvDTzdzaAoSoUHbiNg1lpkCvjn-dhTNnpRjCsHBeS6Qf9WO0jaYC64bWgm0-HUdmiP8QmOUqvMUHVKKaoRqrNYoawt61KlUQLeulFAFsoXX_6j0WnEU2nAD91bsg202iD4LeE9SIwP3QVvb27nnfdKahTxIKKRBT3DV2uuzt6lB_5OGNeLPOCxZTe-Nxo",
    icon: "event_available",
    actionText: "View Itinerary",
    secondaryActionText: "Message Dr. Thorne",
  },
  {
    id: "2",
    type: "Account",
    unread: false,
    title: "CampusX Premium Activated",
    time: "Yesterday",
    description: "Your account has been upgraded to the Premium tier. You now have access to advanced analytics and priority editorial placement for your events.",
    icon: "workspace_premium",
  },
  {
    id: "3",
    type: "Account",
    unread: true,
    title: "New Co-Organizer Request",
    time: "Oct 24, 2023",
    description: "Elena Rostova has requested to join your organizing committee for the Winter Gala.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAECAgUMG1jb6sNBJZurh8zgCnFK_WrN8oW62gJx3_Kb64W67r1jrnqFHrtiS-nyYTKOpBK1_Nsdh-Wq2U9iyoLn7Cq5fBLI5kpKXR-TZXZ_3JIgBv8KC-eA2gAVaQRnUDIJ-b0Twm94iAqtI_2H6o5XfVX_h3bIVkcQ8TNwmLPW6Xt5p3HlTpTP_bZU1_WwWLPmC1R-cDAT1bWPVbJ_cFNLXxaEyBLc8vnZU_FRkC8KiQm6C9z2aXYwnznLI6YkdIe3Ydu6eFRC-x1",
    actionText: "Review Profile",
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [activeTab, setActiveTab] = useState<"All" | "Events" | "Account">("All");

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Mark All As Read
  const handleMarkAllRead = () => {
    setNotifications(
      notifications.map((n) => ({ ...n, unread: false }))
    );
  };

  // Mark single as read
  const handleToggleRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n))
    );
  };

  // Dismiss notification card
  const handleDismiss = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  // Filter notifications by active tab
  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === "All") return true;
    return n.type === activeTab;
  });

  return (
    <>
      <Navbar />

      <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col relative overflow-x-hidden pt-28 pb-12">
        {/* Soft atmospheric glows */}
        <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none z-0" />
        <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-secondary-container/5 blur-[100px] rounded-full pointer-events-none z-0" />

        <main className="flex-1 max-w-[1280px] mx-auto w-full px-[20px] md:px-[64px] py-12 relative z-10">
          
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface tracking-tight mb-2"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Notifications
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-body-lg text-body-lg text-on-surface-variant"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                Stay updated on your events and community.
              </motion.p>
            </div>
            
            {unreadCount > 0 && (
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={handleMarkAllRead}
                className="font-label-md text-label-md text-primary hover:text-primary-container transition-colors duration-200 self-start md:self-auto flex items-center gap-2 cursor-pointer"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                <span className="material-symbols-outlined text-[18px]">done_all</span>
                Mark all as read
              </motion.button>
            )}
          </header>

          {/* Tabs */}
          <div className="flex gap-8 border-b border-outline-variant/60 mb-10 overflow-x-auto no-scrollbar">
            {(["All", "Events", "Account"] as const).map((tab) => {
              const isActive = activeTab === tab;
              const tabCount = tab === "All" 
                ? notifications.length 
                : notifications.filter(n => n.type === tab).length;

              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`font-label-md text-label-md pb-4 px-2 whitespace-nowrap transition-all border-b-2 cursor-pointer relative ${
                    isActive 
                      ? "text-primary border-primary font-bold" 
                      : "text-on-surface-variant hover:text-on-surface border-transparent"
                  }`}
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  {tab}
                  {tabCount > 0 && (
                    <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
                      isActive 
                        ? "bg-primary text-on-primary" 
                        : "bg-surface-container-high text-on-surface-variant"
                    }`}>
                      {tabCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Notifications List */}
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {filteredNotifications.length > 0 ? (
                filteredNotifications.map((notif) => (
                  <motion.article 
                    key={notif.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`relative flex gap-6 p-6 md:p-8 rounded-xl border transition-all duration-300 group ${
                      notif.unread 
                        ? "bg-surface-container-lowest border-outline-variant" 
                        : "bg-surface/50 border-outline-variant/40 hover:bg-surface-container-low"
                    }`}
                  >
                    {/* Unread Indicator vertical line */}
                    {notif.unread && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-primary rounded-r-full" />
                    )}

                    {/* Avatar or Icon */}
                    <div className="flex-shrink-0 relative">
                      {notif.avatar ? (
                        <img 
                          alt="Notification Avatar" 
                          className="w-14 h-14 rounded-full object-cover border border-outline-variant" 
                          src={notif.avatar} 
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant border border-outline-variant">
                          <span className="material-symbols-outlined text-[26px]">{notif.icon || "notifications"}</span>
                        </div>
                      )}
                      {notif.avatar && notif.icon && (
                        <div className="absolute -bottom-1 -right-1 bg-primary text-on-primary rounded-full p-1 border-2 border-surface-container-lowest">
                          <span className="material-symbols-outlined text-[12px]">{notif.icon}</span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-grow flex flex-col justify-center">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                        <h3 className="font-headline-md text-headline-md text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>
                          {notif.title}
                        </h3>
                        <div className="flex items-center gap-3">
                          <span className="font-caption text-caption text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                            {notif.time}
                          </span>
                          
                          {/* Inline mark read / dismiss buttons */}
                          <div className="flex opacity-0 group-hover:opacity-100 transition-opacity gap-1">
                            <button 
                              onClick={() => handleToggleRead(notif.id)}
                              className="p-1 rounded hover:bg-surface-container-high text-on-surface-variant hover:text-primary cursor-pointer"
                              title={notif.unread ? "Mark as read" : "Mark as unread"}
                            >
                              <span className="material-symbols-outlined text-[18px]">
                                {notif.unread ? "drafts" : "mark_as_unread"}
                              </span>
                            </button>
                            <button 
                              onClick={() => handleDismiss(notif.id)}
                              className="p-1 rounded hover:bg-surface-container-high text-on-surface-variant hover:text-error cursor-pointer"
                              title="Dismiss"
                            >
                              <span className="material-symbols-outlined text-[18px]">delete</span>
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      <p className="font-body-md text-body-md text-on-surface-variant mb-4 max-w-2xl" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                        {notif.description}
                      </p>

                      {/* Actions */}
                      {notif.actionText && (
                        <div className="flex items-center gap-3 mt-1">
                          <button className="bg-primary text-on-primary font-label-md text-label-md px-5 py-2 rounded hover:opacity-90 transition-opacity cursor-pointer" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                            {notif.actionText}
                          </button>
                          {notif.secondaryActionText && (
                            <button className="border border-outline font-label-md text-label-md px-5 py-2 rounded text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                              {notif.secondaryActionText}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.article>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-24 text-center"
                >
                  <span className="material-symbols-outlined text-[64px] text-outline-variant/60 mb-6">notifications_paused</span>
                  <h3 className="font-headline-lg text-headline-lg text-on-surface mb-2" style={{ fontFamily: "Playfair Display, serif" }}>All Caught Up</h3>
                  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                    You have no notifications in {activeTab === "All" ? "your inbox" : `the "${activeTab}" category`}. Take a moment to relax or explore upcoming campus events.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </main>
      </div>

      <Footer />
    </>
  );
}
