import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { AboutBlock, Achievements, PageHero, PrincipalMessage, StatsCards, VisionMission, WhyChoose } from "@/components/site/sections";

export const Route = createFileRoute("/about")({
  head: () => seo("About Us", "Learn about PT Dilip Kumar Pandey Inter College's history, vision, mission and leadership."),
  component: () => (
    <>
      <PageHero title="About Us" subtitle="A legacy of learning, values and excellence" />
      <div className="pt-36 md:pt-40"><StatsCards /></div>
      <AboutBlock />
      <VisionMission />
      <PrincipalMessage />
      <WhyChoose />
      <Achievements />
    </>
  ),
});
