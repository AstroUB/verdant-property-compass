import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { images } from "@/data/properties";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Urban Real Estate" },
      { name: "description", content: "We connect renters with professionally managed homes and give owners the tools to run them." },
      { property: "og:title", content: "About — Urban Real Estate" },
      { property: "og:description", content: "Professionally managed rentals, built around people." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About" title="Renting, done properly." text="We started Urban Real Estate because renting in India deserved the same care as owning." />
      <section className="mx-auto max-w-6xl px-6">
        <img src={images.p4} alt="Rooftop amenity area" className="aspect-[16/7] w-full rounded-[2rem] object-cover" />
        <Reveal className="mt-20 grid gap-10 md:grid-cols-3">
          {[["Mission", "Make every rental transparent — real photos, fair prices and no brokerage."], ["Approach", "Owners publish, managers operate, tenants self-serve. Everyone sees the same information."], ["Today", "520+ homes across 14 cities, with 9,800 tenants using the portal every month."]].map(([h, t]) => (
            <div key={h} className="border-t pt-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{h}</p>
              <p className="mt-4 font-display text-2xl leading-snug">{t}</p>
            </div>
          ))}
        </Reveal>
      </section>
    </>
  );
}
