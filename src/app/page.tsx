import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import EventCarousel from "@/components/EventCarousel";
import Footer from "@/components/Footer";
import StatsBar from "@/components/StatsBar";
import CategoryGrid from "@/components/CategoryGrid";
import MarqueeTicker from "@/components/MarqueeTicker";
import CTABanner from "@/components/CTABanner";
import { upcomingAteliers, featuredMasterclasses } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CampusX | Home – Immersive College Events",
  description:
    "Discover upcoming ateliers, masterclasses, and cinematic events on campus. CampusX is your editorial gateway to the college experience.",
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSlider />

      {/* Scrolling Marquee Divider */}
      <MarqueeTicker />

      {/* Stats Social Proof */}
      <StatsBar />

      {/* Upcoming Ateliers */}
      <section className="pt-16 md:pt-24 pb-8 relative bg-background" id="events-section">
        <EventCarousel
          title="Upcoming Ateliers"
          events={upcomingAteliers}
          id="upcoming-ateliers"
        />
      </section>

      {/* Explore Categories */}
      <CategoryGrid />

      {/* Featured Masterclasses */}
      <section className="pt-8 pb-16 md:pb-24 relative bg-background">
        <EventCarousel
          title="Featured Masterclasses"
          events={featuredMasterclasses}
          id="featured-masterclasses"
        />
      </section>

      {/* CTA Banner */}
      <CTABanner />

      <Footer />
    </>
  );
}
