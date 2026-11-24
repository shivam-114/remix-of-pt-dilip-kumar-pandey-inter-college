import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageHero, Section } from "@/components/site/sections";

export const Route = createFileRoute("/apply")({
  head: () => seo("Apply", "PT Dilip Kumar Pandey Inter College apply page."),
  component: () => (
    <>
      <PageHero title="Apply" subtitle="This page is coming soon." />
      <Section><p className="text-center text-muted-foreground">This page is still being built.</p></Section>
    </>
  ),
});
