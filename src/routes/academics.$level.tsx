import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { academicLevels } from "@/lib/content";
import { PageHero, Section } from "@/components/site/sections";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/academics/$level")({
  loader: ({ params }) => {
    const level = academicLevels.find((l) => l.slug === params.level);
    if (!level) throw notFound();
    return { level };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.level.name} (${loaderData.level.classes})` : "Academics";
    const d = loaderData?.level.summary ?? "Academic programs at PT Dilip Kumar Pandey Inter College.";
    return { meta: [{ title: `${t} | PT Dilip Kumar Pandey Inter College` }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: Level,
});

function Level() {
  const { level } = Route.useLoaderData();
  return (
    <>
      <PageHero title={level.name} subtitle={level.classes} image={level.image} />
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <img src={level.image} alt={level.name} className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lift" />
          <div>
            <span className="eyebrow">{level.classes}</span>
            <h2 className="mt-2 text-3xl font-bold text-primary">{level.name}</h2>
            <p className="mt-4 text-muted-foreground">{level.summary}</p>
            <ul className="mt-6 space-y-3">{level.points.map((p) => <li key={p} className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-gold" />{p}</li>)}</ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="gold"><Link to="/apply">Apply Now</Link></Button>
              <Button asChild variant="outline"><Link to="/academics">All programs</Link></Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
