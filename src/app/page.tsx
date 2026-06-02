import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import EventCarousel from "@/components/EventCarousel";
import Footer from "@/components/Footer";
import StatsBar from "@/components/StatsBar";
import CategoryGrid from "@/components/CategoryGrid";
import MarqueeTicker from "@/components/MarqueeTicker";
import CTABanner from "@/components/CTABanner";
import ScrollReveal from "@/components/ScrollReveal";
import { upcomingAteliers, featuredMasterclasses } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QYU | Home – Immersive premium Events",
  description:
    "Discover upcoming ateliers, masterclasses, and cinematic events on venue. QYU is your editorial gateway to the premium experience.",
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSlider />

      {/* Scrolling Marquee Divider */}
      <MarqueeTicker />

      {/* Stats Social Proof */}
      <ScrollReveal>
        <StatsBar />
      </ScrollReveal>

      {/* Upcoming Ateliers */}
      <ScrollReveal delay={0.1}>
        <section className="pt-16 md:pt-24 pb-8 relative bg-background" id="events-section">
          <EventCarousel
            title="Upcoming Ateliers"
            events={upcomingAteliers}
            id="upcoming-ateliers"
          />
        </section>
      </ScrollReveal>

      {/* Explore Categories */}
      <ScrollReveal>
        <CategoryGrid />
      </ScrollReveal>

      {/* Featured Masterclasses */}
      <ScrollReveal delay={0.1}>
        <section className="pt-8 pb-16 md:pb-24 relative bg-background">
          <EventCarousel
            title="Featured Masterclasses"
            events={featuredMasterclasses}
            id="featured-masterclasses"
          />
        </section>
      </ScrollReveal>

      {/* CTA Banner */}
      <ScrollReveal>
        <CTABanner />
      </ScrollReveal>

      <Footer />
    </>
  );
}
