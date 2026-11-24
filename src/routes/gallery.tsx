import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { GalleryGrid, PageHero, Section } from "@/components/site/sections";

export const Route = createFileRoute("/gallery")({
  head: () => seo("Gallery", "Photos of campus life, events, sports and celebrations at PT Dilip Kumar Pandey Inter College."),
  component: () => (
    <>
      <PageHero title="Gallery" subtitle="Moments from campus life" image="/images/sports.jpg" />
      <Section><GalleryGrid /></Section>
    </>
  ),
});
