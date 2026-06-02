"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email.");
      return;
    }

    // Determine role based on email domain or exact test email
    const isOrganizer = 
      email.toLowerCase().includes("council") || 
      email.toLowerCase().includes("organizer") || 
      email.toLowerCase().includes("admin");

    if (isOrganizer) {
      localStorage.setItem("user-role", "organizer");
      localStorage.setItem("user-email", email);
      router.push("/analytics");
    } else {
      localStorage.setItem("user-role", "user");
      localStorage.setItem("user-email", email);
      router.push("/");
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col relative overflow-hidden">
      {/* Nav */}
      <nav className="relative w-full z-40 bg-background/80 backdrop-blur-md border-b border-outline-variant/30 flex-none">
        <div className="max-w-[1280px] mx-auto px-[20px] md:px-[64px] h-20 flex items-center justify-between">
          <Link
            href="/"
            className="font-headline-md text-primary tracking-tighter hover:opacity-80 transition-opacity"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            QYU
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/#events-section"
              className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              Events
            </Link>
            <Link
              href="/about"
              className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              About
            </Link>
          </div>
        </div>
      </nav>

      {/* Glow Orbs */}
      <div
        className="glow-orb w-[400px] h-[400px] top-[-100px] right-[-100px]"
        style={{ background: "rgba(255, 140, 66, 0.12)" }}
      />
      <div
        className="glow-orb w-[400px] h-[400px] bottom-[-150px] left-[-150px]"
        style={{ background: "rgba(255, 140, 66, 0.08)" }}
      />

      {/* Form Container */}
      <div className="flex-1 w-full flex items-center justify-center relative z-[60] px-[20px] py-10">
        <motion.div
          className="w-full max-w-[500px] md:px-0"
        initial={{ opacity: 0, y: "100vh" }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
      >
        {/* Brand / Header */}
        <div className="text-center mb-8">
          <Link
            href="/"
            className="inline-block font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary tracking-tighter mb-4 hover:opacity-80 transition-opacity"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            QYU
          </Link>
          <h2
            className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface mb-2"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Welcome Back
          </h2>
          <p
            className="font-body-md text-body-md text-on-surface-variant"
            style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
          >
            Sign in to access curated events and venues.
          </p>
        </div>

        {/* Card */}
        <div className="bg-surface-container-lowest p-6 md:p-10 rounded-xl border border-[#D9D1C7]">
          {error && (
            <div className="bg-error-container text-on-error-container p-3 rounded-lg text-sm mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email */}
            <div>
              <label
                className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest"
                htmlFor="email"
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                Email Address
              </label>
              <div className="relative">
                <input
                  className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary focus:ring-0 px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors duration-300 outline-none"
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                />
                <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-on-surface-variant/50">
                  mail
                </span>
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  className="block font-label-md text-label-md text-on-surface-variant uppercase tracking-widest"
                  htmlFor="password"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  Password
                </label>
                <a
                  href="#"
                  className="font-caption text-caption text-primary hover:text-secondary transition-colors"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <input
                  className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary focus:ring-0 px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors duration-300 outline-none"
                  id="password"
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-on-surface-variant/50 hover:text-on-surface transition-colors"
                  aria-label="Toggle password visibility"
                >
                  <span className="material-symbols-outlined">
                    {showPw ? "visibility" : "visibility_off"}
                  </span>
                </button>
              </div>
            </div>

            {/* Demo logins guide */}
            <div className="bg-surface-container rounded-lg p-3 text-xs text-on-surface-variant space-y-1">
              <p className="font-semibold text-on-surface">💡 Demo Credentials:</p>
              <p>• user: <span className="font-mono text-primary select-all cursor-pointer" onClick={() => setEmail("alex@company.com")}>alex@company.com</span></p>
              <p>• Organizer: <span className="font-mono text-primary select-all cursor-pointer" onClick={() => setEmail("council@company.com")}>council@company.com</span></p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-secondary-container text-black font-label-md text-label-md py-4 rounded-DEFAULT hover:bg-secondary hover:text-on-secondary transition-all duration-300 mt-4 flex items-center justify-center gap-2 cursor-pointer"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              Sign In
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </form>

          <div className="mt-8 text-center border-t border-[#D9D1C7] pt-8">
            <p
              className="font-body-md text-body-md text-on-surface-variant"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="text-primary font-semibold hover:text-secondary transition-colors ml-1"
              >
                Create an Account
              </Link>
            </p>
          </div>
        </div>
        </motion.div>
      </div>
    </div>
  );
}
