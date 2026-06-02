import Link from "next/link";

export default function Footer() {
  return (
    <div className="px-4 md:px-8 pb-8">
      <footer className="w-full max-w-[1400px] mx-auto pt-16 pb-10 px-[20px] md:px-[64px] relative z-10 text-on-surface mt-12 rounded-[40px] overflow-hidden shadow-[0_30px_80px_rgba(255,106,26,0.15)] border border-white/60">
        
        {/* 3D Glassmorphism & Glossy Gradient Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FFF5E6]/90 via-[#FFE1CC]/80 to-[#FFB380]/60 backdrop-blur-3xl" />
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-white/60 blur-[80px] rounded-full" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#FF6A1A]/20 blur-[120px] rounded-full mix-blend-overlay" />
          <div className="absolute inset-0 shadow-[inset_0_2px_4px_rgba(255,255,255,0.9),inset_0_-2px_10px_rgba(255,106,26,0.05)] pointer-events-none" />
        </div>

        <div className="max-w-[1280px] mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
            {/* Brand & Newsletter */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <Link
                href="/"
                className="font-headline-lg text-[32px] text-[#FF6A1A] font-bold tracking-tight hover:opacity-80 transition-opacity drop-shadow-sm"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                QYU
              </Link>
              <p className="font-body-md text-on-surface-variant max-w-sm leading-relaxed" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                The premier platform for discovering, managing, and attending exclusive events and premium masterclasses globally.
              </p>
              <div className="mt-4">
                <h4 className="font-label-md font-bold uppercase tracking-widest text-[#FF6A1A]/80 mb-3" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Subscribe to our Newsletter</h4>
                <div className="flex items-center gap-2 max-w-md relative">
                  <input 
                    type="email" 
                    placeholder="name@company.com" 
                    className="w-full bg-white/40 backdrop-blur-md border border-white/60 rounded-xl pl-10 pr-4 py-3 font-body-sm text-on-surface focus:outline-none focus:border-[#FF6A1A] transition-colors shadow-sm placeholder:text-on-surface-variant/60"
                    style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                  />
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#FF6A1A]/60 text-[20px]">
                    mail
                  </span>
                  <button className="bg-gradient-to-r from-[#FF6A1A] to-[#FC8A40] text-white px-6 py-3 rounded-xl font-label-md hover:shadow-[0_0_20px_rgba(255,106,26,0.4)] transition-all active:scale-95 whitespace-nowrap shadow-md border border-white/20">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>

            {/* Links: Platform */}
            <div className="flex flex-col gap-4">
              <h4 className="font-label-md font-bold uppercase tracking-widest text-[#FF6A1A]/80 mb-2" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Platform</h4>
              {["Discover Events", "Host an Event", "Ticketing Solutions", "Analytics", "Pricing"].map((link) => (
                <Link key={link} href="/" className="font-body-md text-on-surface-variant font-medium hover:text-[#FF6A1A] transition-colors w-fit" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  {link}
                </Link>
              ))}
            </div>

            {/* Links: Company */}
            <div className="flex flex-col gap-4">
              <h4 className="font-label-md font-bold uppercase tracking-widest text-[#FF6A1A]/80 mb-2" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Company</h4>
              {["About Us", "Careers", "Press & Media", "Investor Relations", "Contact"].map((link) => (
                <Link key={link} href="/" className="font-body-md text-on-surface-variant font-medium hover:text-[#FF6A1A] transition-colors w-fit" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  {link}
                </Link>
              ))}
            </div>

            {/* Links: Resources */}
            <div className="flex flex-col gap-4">
              <h4 className="font-label-md font-bold uppercase tracking-widest text-[#FF6A1A]/80 mb-2" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Resources</h4>
              {["Help Center", "API Documentation", "Brand Guidelines", "Success Stories", "Blog"].map((link) => (
                <Link key={link} href="/" className="font-body-md text-on-surface-variant font-medium hover:text-[#FF6A1A] transition-colors w-fit" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[#FF6A1A]/10 gap-4">
            <p className="font-caption text-on-surface-variant font-medium text-sm" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              © {new Date().getFullYear()} QYU Technologies Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((link) => (
                <Link key={link} href="/" className="font-caption text-on-surface-variant font-medium hover:text-[#FF6A1A] transition-colors text-sm" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  {link}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
