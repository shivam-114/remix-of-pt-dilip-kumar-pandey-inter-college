import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageHero, Programs, Section, SectionTitle } from "@/components/site/sections";

export const Route = createFileRoute("/academics/")({
  head: () => seo("Academics", "CBSE curriculum at PT Dilip Kumar Pandey Inter College from Pre-Primary to Senior Secondary, with Science, Commerce and Humanities streams."),
  component: () => (
    <>
      <PageHero title="Academics" subtitle="CBSE curriculum, Nursery to XII" image="/images/classroom.jpg" />
      <Programs />
      <Section className="bg-surface">
        <SectionTitle eyebrow="Assessment" title="Continuous & Comprehensive Evaluation" text="Periodic tests, half-yearly and annual examinations, project work and activity-based assessment ensure every learner's growth is measured fairly and holistically." />
      </Section>
    </>
  ),
});
