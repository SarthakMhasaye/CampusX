"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

export default function OrganizerSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    localStorage.removeItem("user-role");
    localStorage.removeItem("user-email");
    localStorage.removeItem("user-name");
    router.push("/");
  };

  const navItems = [
    { label: "Manage Events", href: "/manage-events", icon: "event" },
    { label: "Create Event", href: "/create-event", icon: "add_circle" },
    { label: "Team Settings", href: "/settings/organizer/team", icon: "groups" },
    { label: "Organizer Profile", href: "/settings/organizer", icon: "settings" },
    { label: "Back to Home", href: "/", icon: "home" },
  ];

  return (
    <>
      {/* Mobile Top Header (only on mobile) */}
      <div className="md:hidden w-full h-16 bg-surface-container border-b border-outline-variant/60 flex items-center justify-between px-4 fixed top-0 left-0 z-40">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">campaign</span>
          <span className="font-headline-md text-sm font-bold text-on-surface" style={{ fontFamily: "Playfair Display, serif" }}>
            Organizer Hub
          </span>
        </div>
        <button 
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-on-surface cursor-pointer"
        >
          <span className="material-symbols-outlined">{mobileOpen ? "close" : "menu"}</span>
        </button>
      </div>

      {/* Mobile Sidebar overlay menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-background/95 backdrop-blur-xl md:hidden pt-20 px-6 flex flex-col justify-between pb-8">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-4 px-4 py-3 rounded-lg font-label-md text-label-md transition-all ${
                      isActive
                        ? "text-on-secondary-container bg-secondary-container"
                        : "text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                  >
                    <span className="material-symbols-outlined">{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col gap-4">
            <Link
              href="/create-event"
              onClick={() => setMobileOpen(false)}
              className="bg-primary text-on-primary px-4 py-4 rounded font-label-md text-label-md text-center flex justify-center items-center gap-2"
            >
              <span className="material-symbols-outlined">rocket_launch</span>
              Create Event
            </Link>
            <button
              onClick={(e) => {
                setMobileOpen(false);
                handleLogout(e);
              }}
              className="w-full py-4 text-center border border-error text-error rounded font-label-md text-label-md flex justify-center items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined">logout</span>
              Logout
            </button>
          </div>
        </div>
      )}

      {/* Desktop Navigation Sidebar */}
      <nav className="bg-surface-container-lowest border-r border-outline-variant fixed left-0 top-0 h-full flex-col p-6 z-40 w-64 hidden md:flex">
        {/* Brand */}
        <div className="mb-12">
          <Link href="/">
            <h1
              className="font-headline-md text-headline-md text-primary cursor-pointer hover:opacity-80 transition-opacity"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Organizer Portal
            </h1>
          </Link>
          <p
            className="font-caption text-caption text-on-surface-variant mt-1"
            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
          >
            Elite Tier
          </p>
        </div>

        {/* Nav */}
        <ul className="flex flex-col gap-2 flex-grow">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-4 px-4 py-3 rounded-lg font-label-md text-label-md transition-all duration-200 ease-in-out ${
                    isActive
                      ? "text-on-secondary-container bg-secondary-container"
                      : "text-on-surface-variant hover:bg-surface-container-high"
                  }`}
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  <span
                    className="material-symbols-outlined"
                    style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
                  >
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Create Event CTA & Logout */}
        <div className="mt-auto flex flex-col gap-3">
          <Link
            href="/create-event"
            className="bg-primary text-on-primary px-4 py-3 rounded font-label-md text-label-md hover:opacity-90 transition-opacity w-full flex justify-center items-center gap-2"
            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
          >
            Create Event
          </Link>
          <button
            onClick={handleLogout}
            className="w-full py-3 text-center border border-outline-variant hover:bg-surface-container-high text-on-surface rounded font-label-md text-label-md flex justify-center items-center gap-2 cursor-pointer transition-colors"
            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            Logout
          </button>
        </div>
      </nav>
    </>
  );
}
