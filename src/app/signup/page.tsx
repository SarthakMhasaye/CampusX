"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function SignUpPage() {
  const router = useRouter();
  const [showPw, setShowPw] = useState(false);
  const [role, setRole] = useState<"student" | "organizer">("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    localStorage.setItem("user-role", role);
    localStorage.setItem("user-email", email);
    localStorage.setItem("user-name", name);

    if (role === "organizer") {
      router.push("/analytics");
    } else {
      router.push("/");
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant/30">
        <div className="max-w-[1280px] mx-auto px-[20px] md:px-[64px] h-20 flex items-center justify-between">
          <Link
            href="/"
            className="font-headline-md text-primary tracking-tighter hover:opacity-80 transition-opacity"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            CampusX
          </Link>
        </div>
      </nav>

      {/* Glow Orbs */}
      <div className="glow-orb w-[400px] h-[400px] top-[-100px] right-[-100px]" style={{ background: "rgba(255, 140, 66, 0.12)" }} />
      <div className="glow-orb w-[400px] h-[400px] bottom-[-150px] left-[-150px]" style={{ background: "rgba(255, 140, 66, 0.08)" }} />

      <motion.div
        className="w-full max-w-[520px] px-[20px] md:px-0 z-10 relative mt-24 mb-12"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-block font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tighter mb-4" style={{ fontFamily: "Playfair Display, serif" }}>
            CampusX
          </Link>
          <h2 className="font-display-lg-mobile text-display-lg-mobile text-on-surface mb-2" style={{ fontFamily: "Playfair Display, serif" }}>
            Create Account
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
            Join the editorial college experience.
          </p>
        </div>

        <div className="bg-surface-container-lowest p-6 md:p-10 rounded-xl border border-[#D9D1C7]">
          {error && (
            <div className="bg-error-container text-on-error-container p-3 rounded-lg text-sm mb-6">
              {error}
            </div>
          )}

          {/* Role Toggle */}
          <div className="flex gap-2 mb-8 bg-surface-container p-1 rounded-lg">
            {(["student", "organizer"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`flex-1 py-2 px-4 rounded-md font-label-md text-label-md transition-all capitalize cursor-pointer ${
                  role === r
                    ? "bg-secondary-container text-black shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              >
                {r === "student" ? "Student" : "Organizer"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSignUp} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                Full Name
              </label>
              <input
                className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary focus:ring-0 px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors duration-300 outline-none"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              />
            </div>
            {/* Email */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                Email Address
              </label>
              <input
                className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary focus:ring-0 px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors duration-300 outline-none"
                type="email"
                placeholder="you@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
              />
            </div>
            {/* Password */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface-variant mb-2 uppercase tracking-widest" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                Password
              </label>
              <div className="relative">
                <input
                  className="w-full bg-transparent border-0 border-b border-[#D9D1C7] focus:border-primary focus:ring-0 px-0 py-3 font-body-lg text-body-lg text-on-surface placeholder-on-surface-variant/50 transition-colors duration-300 outline-none"
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-0 top-1/2 -translate-y-1/2 text-on-surface-variant/50 hover:text-on-surface transition-colors">
                  <span className="material-symbols-outlined">{showPw ? "visibility" : "visibility_off"}</span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-secondary-container text-black font-label-md text-label-md py-4 rounded-DEFAULT hover:bg-secondary hover:text-on-secondary transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              Create Account
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </form>

          <div className="mt-8 text-center border-t border-[#D9D1C7] pt-8">
            <p className="font-body-md text-body-md text-on-surface-variant" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              Already have an account?{" "}
              <Link href="/login" className="text-primary font-semibold hover:text-secondary transition-colors ml-1">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
