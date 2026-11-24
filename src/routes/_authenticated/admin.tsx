import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageHero, Section } from "@/components/site/sections";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => seo("Admin", "PT Dilip Kumar Pandey Inter College admin page."),
  component: () => (
    <>
      <PageHero title="Admin" subtitle="This page is coming soon." />
      <Section><p className="text-center text-muted-foreground">This page is still being built.</p></Section>
    </>
  ),
});
