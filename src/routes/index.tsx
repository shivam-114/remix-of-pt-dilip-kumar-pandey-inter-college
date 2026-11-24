import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { AboutBlock, Achievements, EventsSection, FacilitiesSection, GallerySection, Hero, NoticeSection, PrincipalMessage, Programs, StatsCards, Testimonials, VisionMission, Welcome, WhyChoose } from "@/components/site/sections";
import { ContactSection, EnquirySection } from "@/components/site/forms";

export const Route = createFileRoute("/")({
  head: () => seo("Home – CBSE School, Nursery to XII", "Welcome to PT Dilip Kumar Pandey Inter College, a CBSE affiliated school offering quality, values-based education from Nursery to Class XII."),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <StatsCards />
      <Welcome />
      <AboutBlock />
      <PrincipalMessage />
      <VisionMission />
      <Programs />
      <FacilitiesSection />
      <WhyChoose />
      <EventsSection />
      <NoticeSection />
      <GallerySection />
      <Achievements />
      <Testimonials />
      <EnquirySection />
      <ContactSection />
    </>
  );
}
