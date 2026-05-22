"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState<string | null>(null);

  // Sync role state on load and path change
  useEffect(() => {
    const activeRole = localStorage.getItem("user-role");
    setRole(activeRole);

    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("user-role");
    localStorage.removeItem("user-email");
    localStorage.removeItem("user-name");
    setRole(null);
    setMenuOpen(false);
    router.push("/");
  };

  // Nav Items based on Role
  const studentItems = [
    { label: "Home", href: "/" },
    { label: "Events", href: "/#events-section" },
    { label: "My Tickets", href: "/tickets" },
    { label: "Bookmarks", href: "/bookmarks" },
    { label: "Help Center", href: "/help" },
    { label: "About", href: "/about" },
  ];

  const organizerItems = [
    { label: "Manage Events", href: "/manage-events" },
    { label: "Create Event", href: "/create-event" },
    { label: "Organizer Settings", href: "/settings/organizer" },
    { label: "Help Center", href: "/help" },
    { label: "About", href: "/about" },
  ];

  const defaultItems = [
    { label: "Home", href: "/" },
    { label: "Events", href: "/#events-section" },
    { label: "Help Center", href: "/help" },
    { label: "About", href: "/about" },
  ];

  const navItems = role === "student" 
    ? studentItems 
    : role === "organizer" 
    ? organizerItems 
    : defaultItems;

  const isHome = pathname === "/";
  const navBgClass = isHome && !scrolled 
    ? "bg-transparent" 
    : "bg-background/95 backdrop-blur-xl border-b border-outline-variant shadow-sm";
  const textColorClass = isHome && !scrolled ? "text-white" : "text-on-surface";
  const iconColorClass = isHome && !scrolled ? "text-white" : "text-on-surface";
  const hoverClass = isHome && !scrolled ? "hover:text-primary-container" : "hover:text-primary";

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-[20px] md:px-[64px] h-24 transition-colors duration-300 ${navBgClass}`}
      >
        {/* Logo */}
        <div className="flex items-center gap-4">
          <Link
            href={role === "organizer" ? "/analytics" : "/"}
            className={`font-headline-md text-headline-md font-bold tracking-tight ${textColorClass} hover:opacity-80 transition-opacity`}
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            CampusX
          </Link>
          {role && (
            <motion.span 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="hidden sm:inline-block px-2.5 py-1 rounded bg-secondary-container/10 border border-secondary-container/30 text-secondary-container text-xs font-semibold uppercase tracking-wider"
            >
              {role}
            </motion.span>
          )}
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex gap-5 xl:gap-8">
          {navItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
            >
              <Link
                href={item.href}
                className={`font-label-md text-label-md relative overflow-hidden group py-2 ${textColorClass} ${hoverClass} transition-colors duration-200`}
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                {item.label}
                {/* Underline animation */}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF6A1A] transition-all duration-300 group-hover:w-full" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">

          {role ? (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4"
            >
              <Link
                href="/notifications"
                className={`${iconColorClass} ${hoverClass} flex items-center justify-center transition-colors relative hover:scale-110 active:scale-95`}
                title="Notifications"
              >
                <span className="material-symbols-outlined text-[26px]">notifications</span>
                {/* Red unread dot */}
                <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-[#FF6A1A] rounded-full ring-1 ring-background" />
              </Link>
              <Link
                href={role === "organizer" ? "/settings/organizer" : "/settings/student"}
                className={`${iconColorClass} ${hoverClass} flex items-center justify-center transition-colors hover:scale-110 active:scale-95`}
                title="Profile Settings"
              >
                <span className="material-symbols-outlined text-[28px]">account_circle</span>
              </Link>
              <button
                onClick={handleLogout}
                className={`${isHome && !scrolled ? "text-white/70" : "text-on-surface-variant"} hover:text-error transition-colors flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95`}
                title="Logout"
              >
                <span className="material-symbols-outlined text-[24px]">logout</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Link
                href="/login"
                className={`${iconColorClass} ${hoverClass} flex items-center justify-center transition-colors hover:scale-110 active:scale-95`}
                title="Sign In"
              >
                <span className="material-symbols-outlined text-[28px]">account_circle</span>
              </Link>
            </motion.div>
          )}

          {/* Mobile hamburger */}
          <button
            className={`flex lg:hidden ${iconColorClass} cursor-pointer hover:scale-110 active:scale-95 transition-transform`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed top-24 left-0 w-full z-40 bg-background/95 backdrop-blur-xl border-b border-outline-variant px-[20px] py-6 flex flex-col gap-4 lg:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors py-2 border-b border-outline-variant/40 last:border-0"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                {item.label}
              </Link>
            ))}

            {role && (
              <>
                <Link
                  href="/notifications"
                  onClick={() => setMenuOpen(false)}
                  className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors py-2 border-b border-outline-variant/40 flex items-center gap-2"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  <span className="material-symbols-outlined text-[20px]">notifications</span>
                  Notifications
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left font-label-md text-label-md text-error hover:opacity-85 py-2 cursor-pointer flex items-center gap-2"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  <span className="material-symbols-outlined text-[20px]">logout</span>
                  Logout
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
