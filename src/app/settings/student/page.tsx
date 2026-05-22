"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function StudentSettingsPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("Profile");
  const [userName, setUserName] = useState("Alex Johnson");
  const [userEmail, setUserEmail] = useState("alex@university.edu");

  // Notifications states
  const [emailReminders, setEmailReminders] = useState(true);
  const [pushReminders, setPushReminders] = useState(true);
  const [announcements, setAnnouncements] = useState(true);

  // Privacy states
  const [publicProfile, setPublicProfile] = useState(false);
  const [shareAttendance, setShareAttendance] = useState(true);

  // Accessibility states
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState("Standard");

  useEffect(() => {
    setMounted(true);
    const savedName = localStorage.getItem("user-name");
    const savedEmail = localStorage.getItem("user-email");
    if (savedName) setUserName(savedName);
    if (savedEmail) setUserEmail(savedEmail);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user-role");
    localStorage.removeItem("user-email");
    localStorage.removeItem("user-name");
    router.push("/");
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
        <div className="glow-orb w-[400px] h-[400px] top-0 right-0" style={{ background: "rgba(255,140,66,0.1)" }} />

        <div className="max-w-[1280px] mx-auto px-[20px] md:px-[64px]">
          <motion.div className="mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-3" style={{ fontFamily: "Playfair Display, serif" }}>
              Student Settings
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              Manage your profile, preferences, and account settings.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-4">
            {/* Sidebar */}
            <div className="lg:col-span-3">
              <nav className="space-y-2 flex flex-col w-full" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                {[
                  { name: "Profile", key: "Profile" },
                  { name: "Notifications", key: "Notifications" },
                  { name: "Privacy", key: "Privacy" },
                  { name: "Accessibility", key: "Accessibility" },
                  { name: "Billing", key: "Billing" }
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setActiveTab(item.key)}
                    className={`text-left px-5 py-3.5 rounded-[12px] font-label-md text-label-md transition-all whitespace-nowrap cursor-pointer text-[15px] font-bold ${
                      activeTab === item.key
                        ? "bg-[#f8823b] text-white shadow-md shadow-orange-500/10"
                        : "text-[#4a4744] hover:bg-surface-container-high hover:text-on-surface"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
                <div className="h-px bg-outline-variant/60 my-2" />
                <button
                  onClick={handleLogout}
                  className="text-left px-5 py-3.5 rounded-[12px] font-label-md text-label-md transition-all text-[#ba1a1a] hover:bg-[#ba1a1a]/5 hover:text-[#ba1a1a] cursor-pointer whitespace-nowrap text-[15px] font-bold"
                >
                  Logout
                </button>
              </nav>
            </div>

            {/* Content */}
            <div className="lg:col-span-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="space-y-10"
                >
                  {/* TAB: PROFILE */}
                  {activeTab === "Profile" && (
                    <section className="space-y-8">
                      <div>
                        <h2 className="font-headline-md text-headline-md text-on-surface mb-2 pb-4 border-b border-outline-variant" style={{ fontFamily: "Playfair Display, serif" }}>Profile Information</h2>
                        <p className="text-on-surface-variant text-sm" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Update your student identity and display settings.</p>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-full bg-surface-container-high border-2 border-outline-variant overflow-hidden flex-shrink-0">
                          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDACZTxGzztCIGM5ZN04j1z-FEUh15G0SwBTd03we5RfgA4NknAnSTwSIB1UQXS6FeeSiZH5ae_maZO2w2rPFmUtMbXgSypoNXsXI7bQnBlrMThKAcMBdno5B5ckcOy5q765vbcs-YbAdijJP-LSXdDyQIc6L4AAN_MLxMWSjLKZbRLkTVsOpNBEGSirgNssfC_K9YIntas_qOQtd78Eq1Odm4olHd_MJm9G7LCVZitxEoshqT4_HsPPz-He5ujSS_1LWJUCse0KrGh" alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <button className="bg-primary text-on-primary hover:opacity-90 font-label-md text-label-md px-5 py-2.5 rounded-xl text-sm mb-1 cursor-pointer font-bold">Change Photo</button>
                          <p className="font-caption text-caption text-on-surface-variant">JPG, PNG up to 5MB</p>
                        </div>
                      </div>

                      <div className="space-y-6 max-w-xl">
                        <div>
                          <label className="block font-label-md text-label-md text-on-surface-variant mb-1.5 uppercase tracking-widest text-[11px] font-bold">Full Name</label>
                          <input
                            type="text"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2.5 font-body-lg text-body-lg text-on-surface transition-colors outline-none"
                            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                          />
                        </div>
                        <div>
                          <label className="block font-label-md text-label-md text-on-surface-variant mb-1.5 uppercase tracking-widest text-[11px] font-bold">Email Address</label>
                          <input
                            type="email"
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
                            className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2.5 font-body-lg text-body-lg text-on-surface transition-colors outline-none"
                            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                          />
                        </div>
                        <div>
                          <label className="block font-label-md text-label-md text-on-surface-variant mb-1.5 uppercase tracking-widest text-[11px] font-bold">Student ID</label>
                          <input
                            type="text"
                            defaultValue="STU-2026-001"
                            className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2.5 font-body-lg text-body-lg text-on-surface transition-colors outline-none"
                            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                          />
                        </div>
                        <div>
                          <label className="block font-label-md text-label-md text-on-surface-variant mb-1.5 uppercase tracking-widest text-[11px] font-bold">Department</label>
                          <input
                            type="text"
                            defaultValue="Computer Science"
                            className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary px-0 py-2.5 font-body-lg text-body-lg text-on-surface transition-colors outline-none"
                            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                          />
                        </div>
                      </div>

                      {/* Save Buttons */}
                      <div className="flex flex-wrap gap-4 pt-4">
                        <button 
                          onClick={() => {
                            localStorage.setItem("user-name", userName);
                            localStorage.setItem("user-email", userEmail);
                            alert("Profile settings saved successfully!");
                          }}
                          className="bg-primary text-on-primary hover:opacity-90 font-label-md text-label-md px-8 py-4 rounded-xl flex items-center gap-2 cursor-pointer font-bold"
                        >
                          Save Changes <span className="material-symbols-outlined">check</span>
                        </button>
                        <button className="border border-outline-variant text-on-surface font-label-md text-label-md px-8 py-4 rounded-xl hover:bg-surface-container transition-all cursor-pointer font-bold">
                          Cancel
                        </button>
                      </div>
                    </section>
                  )}

                  {/* TAB: NOTIFICATIONS */}
                  {activeTab === "Notifications" && (
                    <section className="space-y-8">
                      <div>
                        <h2 className="font-headline-md text-headline-md text-on-surface mb-2 pb-4 border-b border-outline-variant" style={{ fontFamily: "Playfair Display, serif" }}>Notifications Preferences</h2>
                        <p className="text-on-surface-variant text-sm" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Control how and when you want to receive updates.</p>
                      </div>

                      <div className="space-y-6 max-w-2xl bg-surface-container-low p-6 rounded-2xl border border-outline-variant/60" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                        <div className="flex justify-between items-center py-2">
                          <div>
                            <h3 className="font-bold text-on-surface text-[15px] mb-1">Email Event Reminders</h3>
                            <p className="text-on-surface-variant text-xs">Receive schedule reminders 24h before your booked events.</p>
                          </div>
                          <button 
                            onClick={() => setEmailReminders(!emailReminders)}
                            className={`w-12 h-6 rounded-full relative transition-colors duration-300 cursor-pointer ${emailReminders ? "bg-[#FF6A1A]" : "bg-outline-variant"}`}
                          >
                            <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all duration-300 ${emailReminders ? "left-7" : "left-1"}`} />
                          </button>
                        </div>

                        <div className="h-px bg-outline-variant/40" />

                        <div className="flex justify-between items-center py-2">
                          <div>
                            <h3 className="font-bold text-on-surface text-[15px] mb-1">Push Ticket Alerts</h3>
                            <p className="text-on-surface-variant text-xs">Instant browser ticket delivery and check-in push notifications.</p>
                          </div>
                          <button 
                            onClick={() => setPushReminders(!pushReminders)}
                            className={`w-12 h-6 rounded-full relative transition-colors duration-300 cursor-pointer ${pushReminders ? "bg-[#FF6A1A]" : "bg-outline-variant"}`}
                          >
                            <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all duration-300 ${pushReminders ? "left-7" : "left-1"}`} />
                          </button>
                        </div>

                        <div className="h-px bg-outline-variant/40" />

                        <div className="flex justify-between items-center py-2">
                          <div>
                            <h3 className="font-bold text-on-surface text-[15px] mb-1">Organizer Announcements</h3>
                            <p className="text-on-surface-variant text-xs">Hear updates directly from clubs and guest masterclass artists.</p>
                          </div>
                          <button 
                            onClick={() => setAnnouncements(!announcements)}
                            className={`w-12 h-6 rounded-full relative transition-colors duration-300 cursor-pointer ${announcements ? "bg-[#FF6A1A]" : "bg-outline-variant"}`}
                          >
                            <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all duration-300 ${announcements ? "left-7" : "left-1"}`} />
                          </button>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* TAB: PRIVACY */}
                  {activeTab === "Privacy" && (
                    <section className="space-y-8">
                      <div>
                        <h2 className="font-headline-md text-headline-md text-on-surface mb-2 pb-4 border-b border-outline-variant" style={{ fontFamily: "Playfair Display, serif" }}>Privacy & Visibility</h2>
                        <p className="text-on-surface-variant text-sm" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Decide how your active events profile is displayed on campus.</p>
                      </div>

                      <div className="space-y-6 max-w-2xl bg-surface-container-low p-6 rounded-2xl border border-outline-variant/60" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                        <div className="flex justify-between items-center py-2">
                          <div>
                            <h3 className="font-bold text-on-surface text-[15px] mb-1">Public Student Profile</h3>
                            <p className="text-on-surface-variant text-xs">Let other attendees view your bookmarked event counts.</p>
                          </div>
                          <button 
                            onClick={() => setPublicProfile(!publicProfile)}
                            className={`w-12 h-6 rounded-full relative transition-colors duration-300 cursor-pointer ${publicProfile ? "bg-[#FF6A1A]" : "bg-outline-variant"}`}
                          >
                            <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all duration-300 ${publicProfile ? "left-7" : "left-1"}`} />
                          </button>
                        </div>

                        <div className="h-px bg-outline-variant/40" />

                        <div className="flex justify-between items-center py-2">
                          <div>
                            <h3 className="font-bold text-on-surface text-[15px] mb-1">Share Attendance List</h3>
                            <p className="text-on-surface-variant text-xs">Show up in &quot;Who is going&quot; cards under masterclass details.</p>
                          </div>
                          <button 
                            onClick={() => setShareAttendance(!shareAttendance)}
                            className={`w-12 h-6 rounded-full relative transition-colors duration-300 cursor-pointer ${shareAttendance ? "bg-[#FF6A1A]" : "bg-outline-variant"}`}
                          >
                            <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all duration-300 ${shareAttendance ? "left-7" : "left-1"}`} />
                          </button>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* TAB: ACCESSIBILITY */}
                  {activeTab === "Accessibility" && (
                    <section className="space-y-8">
                      <div>
                        <h2 className="font-headline-md text-headline-md text-on-surface mb-2 pb-4 border-b border-outline-variant" style={{ fontFamily: "Playfair Display, serif" }}>Accessibility Controls</h2>
                        <p className="text-on-surface-variant text-sm" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Tailor the immersive screen typography to your needs.</p>
                      </div>

                      <div className="space-y-6 max-w-2xl bg-surface-container-low p-6 rounded-2xl border border-outline-variant/60" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                        <div className="flex justify-between items-center py-2">
                          <div>
                            <h3 className="font-bold text-on-surface text-[15px] mb-1">High Contrast Mode</h3>
                            <p className="text-on-surface-variant text-xs">Sharpen background container separation across overlays.</p>
                          </div>
                          <button 
                            onClick={() => setHighContrast(!highContrast)}
                            className={`w-12 h-6 rounded-full relative transition-colors duration-300 cursor-pointer ${highContrast ? "bg-[#FF6A1A]" : "bg-outline-variant"}`}
                          >
                            <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all duration-300 ${highContrast ? "left-7" : "left-1"}`} />
                          </button>
                        </div>

                        <div className="h-px bg-outline-variant/40" />

                        <div className="flex flex-col gap-3 py-2">
                          <div>
                            <h3 className="font-bold text-on-surface text-[15px] mb-1">Display Text Size</h3>
                            <p className="text-on-surface-variant text-xs">Scale text elements in menus, buttons, and detail cards.</p>
                          </div>
                          <div className="flex gap-3 mt-1">
                            {["Compact", "Standard", "Large"].map((size) => (
                              <button
                                key={size}
                                onClick={() => setFontSize(size)}
                                className={`px-4 py-2.5 rounded-xl font-bold text-sm cursor-pointer transition-all border ${
                                  fontSize === size
                                    ? "bg-[#FF6A1A] border-[#FF6A1A] text-white"
                                    : "bg-transparent border-outline-variant text-on-surface hover:bg-surface-container-high"
                                }`}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* TAB: BILLING */}
                  {activeTab === "Billing" && (
                    <section className="space-y-8">
                      <div>
                        <h2 className="font-headline-md text-headline-md text-on-surface mb-2 pb-4 border-b border-outline-variant" style={{ fontFamily: "Playfair Display, serif" }}>Billing & Tickets Plan</h2>
                        <p className="text-on-surface-variant text-sm" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Review subscription tier and mock university payment methods.</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mb-8" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                        <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/60 flex flex-col justify-between">
                          <div>
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">Active Tier</span>
                            <h3 className="font-headline-sm text-headline-sm text-on-surface mt-4 mb-1 font-bold" style={{ fontFamily: "Playfair Display, serif" }}>Free Student Hub</h3>
                            <p className="text-on-surface-variant text-xs leading-relaxed">Book up to 5 masterclasses weekly for $0.00 admission fees.</p>
                          </div>
                          <button className="btn-shimmer text-white text-xs font-bold py-3.5 px-6 rounded-xl mt-6 active:scale-95 cursor-pointer shadow-md shadow-orange-500/10">Upgrade to Premium</button>
                        </div>

                        <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/60 flex flex-col justify-between">
                          <div>
                            <span className="px-3 py-1 rounded-full bg-[#FF6A1A]/10 text-[#FF6A1A] border border-[#FF6A1A]/20 text-xs font-bold uppercase tracking-wider">Payment Method</span>
                            <h3 className="font-headline-sm text-headline-sm text-on-surface mt-4 mb-1 font-bold" style={{ fontFamily: "Playfair Display, serif" }}>University Card</h3>
                            <p className="text-on-surface-variant text-xs">Linked credit: •••• •••• •••• 4021 (Mastercard)</p>
                          </div>
                          <button className="border border-outline-variant hover:bg-surface-container-high text-on-surface text-xs font-bold py-3.5 px-6 rounded-xl mt-6 transition-all cursor-pointer">Update Card</button>
                        </div>
                      </div>

                      {/* Transaction History */}
                      <div className="space-y-6 max-w-3xl" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                        <div>
                          <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2 font-bold" style={{ fontFamily: "Playfair Display, serif" }}>Transaction History</h3>
                          <p className="text-on-surface-variant text-sm">Receipts for your university masterclasses and cinematic ateliers.</p>
                        </div>
                        <div className="bg-surface-container-low rounded-2xl border border-outline-variant/60 overflow-hidden">
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                              <thead>
                                <tr className="border-b border-outline-variant/60 bg-surface-container/40">
                                  <th className="p-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Event</th>
                                  <th className="p-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Date</th>
                                  <th className="p-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Payment</th>
                                  <th className="p-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Amount</th>
                                  <th className="p-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Status</th>
                                </tr>
                              </thead>
                              <tbody>
                                {[
                                  { event: "Avant-Garde Symposium", date: "May 18, 2026", method: "Mastercard •••• 4021", amount: "$0.00", status: "Completed" },
                                  { event: "Underground Sound", date: "May 10, 2026", method: "Mastercard •••• 4021", amount: "$0.00", status: "Completed" },
                                  { event: "The AI Ethics Summit", date: "Apr 28, 2026", method: "Mastercard •••• 4021", amount: "$0.00", status: "Completed" }
                                ].map((t, idx) => (
                                  <tr key={idx} className="border-b border-outline-variant/30 last:border-0 hover:bg-surface-container-low/55 transition-colors">
                                    <td className="p-4 text-sm font-bold text-on-surface">{t.event}</td>
                                    <td className="p-4 text-sm text-on-surface-variant">{t.date}</td>
                                    <td className="p-4 text-sm text-on-surface-variant">{t.method}</td>
                                    <td className="p-4 text-sm font-bold text-on-surface">{t.amount}</td>
                                    <td className="p-4 text-sm">
                                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        {t.status}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </section>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
