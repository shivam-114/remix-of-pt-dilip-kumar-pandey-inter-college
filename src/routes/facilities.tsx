import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { FacilitiesGrid, PageHero, Section, SectionTitle } from "@/components/site/sections";

export const Route = createFileRoute("/facilities")({
  head: () => seo("Facilities", "Smart classrooms, science labs, library, sports complex, transport and a safe campus at PT Dilip Kumar Pandey Inter College."),
  component: () => (
    <>
      <PageHero title="Facilities" subtitle="World-class infrastructure for holistic growth" image="/images/lab.jpg" />
      <Section>
        <SectionTitle eyebrow="Our campus" title="Everything a learner needs" />
        <div className="mt-12"><FacilitiesGrid /></div>
      </Section>
    </>
  ),
});
