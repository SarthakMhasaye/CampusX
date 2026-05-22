import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-16 px-[20px] md:px-[64px] flex flex-col items-center text-center mt-0 border-t border-outline-variant relative z-10 bg-background">
      <Link
        href="/"
        className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4 font-bold inline-block hover:opacity-80 transition-opacity"
        style={{ fontFamily: "Playfair Display, serif" }}
      >
        CampusX
      </Link>
      <div className="flex flex-wrap justify-center gap-6 mb-8">
        {["Privacy Policy", "Terms of Service", "Campus Guidelines", "Contact Editorial"].map(
          (link) => (
            <Link
              key={link}
              href="/"
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors duration-300"
              style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
            >
              {link}
            </Link>
          )
        )}
      </div>
      <p
        className="font-caption text-caption text-on-surface-variant"
        style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
      >
        © 2024 CampusX. The Editorial College Experience.
      </p>
    </footer>
  );
}
