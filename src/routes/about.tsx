import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { AboutSections } from "@/components/about/AboutSections";
import { images } from "@/data/properties";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us — Urban Real Estate" },
      { name: "description", content: "Our story, values, team and offices. We connect people with verified homes and give owners the tools to run them." },
      { property: "og:title", content: "About Urban Real Estate" },
      { property: "og:description", content: "Renting and owning, done properly." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-36">
        <Reveal className="grid gap-6 md:grid-cols-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary md:col-span-12">About us</p>
          <h1 className="text-5xl font-bold leading-[0.95] md:col-span-8 md:text-7xl">We make renting and owning feel easy.</h1>
          <p className="self-end text-muted-foreground md:col-span-4">Urban is a marketplace for verified homes and a platform owners use to run them — one place for everyone who lives in, lets or manages a property.</p>
        </Reveal>
        <div className="mt-12 grid grid-cols-6 gap-3">
          <img src={images.hero} alt="Residential tower" className="col-span-6 h-80 w-full rounded-[2rem] object-cover md:col-span-4 md:h-[460px]" />
          <div className="col-span-6 grid grid-cols-2 gap-3 md:col-span-2 md:grid-cols-1">
            <img src={images.p1} alt="Living room" loading="lazy" className="h-40 w-full rounded-[2rem] object-cover md:h-[224px]" />
            <img src={images.p2} alt="Co-living courtyard" loading="lazy" className="h-40 w-full rounded-[2rem] object-cover md:h-[224px]" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-4">
          {[["620+", "Homes listed"], ["1,200+", "Owners"], ["9,800", "Residents"], ["14", "Cities"]].map(([v, l]) => (
            <div key={l} className="bg-background p-8"><p className="font-display text-4xl font-bold text-primary md:text-5xl">{v}</p><p className="mt-2 text-sm text-muted-foreground">{l}</p></div>
          ))}
        </Reveal>
      </section>

      <AboutSections />
    </>
  );
}
