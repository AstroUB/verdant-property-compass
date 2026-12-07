import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Eye, HeartHandshake, Leaf, MapPin, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SearchIllo, ManageIllo, KeyIllo } from "@/components/site/Illustrations";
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

const timeline = [
  ["2019", "Started in Bengaluru", "Three friends tired of broker fees list their first 12 flats."],
  ["2021", "Tenant portal launches", "Rent, bills and repairs move online for 1,000 residents."],
  ["2023", "Owner platform", "Leads, tasks and announcements for owners and managers."],
  ["2025", "14 cities", "Expansion to Pune, Mumbai, Hyderabad, Goa and more."],
  ["2026", "Buy & sell", "Homes for sale join rentals on the same marketplace."],
];

const values = [
  { icon: ShieldCheck, t: "Verified, always", d: "Every listing is checked before it goes live." },
  { icon: Eye, t: "Radically transparent", d: "Real photos, real prices, no hidden fees." },
  { icon: HeartHandshake, t: "Fair to both sides", d: "Good homes for tenants, good tenants for owners." },
  { icon: Leaf, t: "Built to last", d: "Well-run buildings stay well-loved for years." },
];

const team = [
  ["Zara Malik", "Co-founder & CEO", "bg-mint"], ["Nikhil Shah", "Co-founder & CTO", "bg-blush"], ["Priya Nair", "Head of Operations", "bg-cream"], ["Omar Siddiqui", "Head of Product", "bg-mint"],
  ["Ritu Verma", "Owner Success", "bg-cream"], ["Arjun Menon", "Design Lead", "bg-blush"], ["Leela Das", "Tenant Experience", "bg-mint"], ["Kunal Bose", "Engineering", "bg-cream"],
];

const offices = [["Bengaluru", "12 Residency Road", "HQ"], ["Pune", "Koregaon Park, Lane 6", "Regional"], ["Mumbai", "Powai, Hiranandani", "Regional"], ["Hyderabad", "Gachibowli, Financial District", "Regional"]];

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

      <section className="mx-4 rounded-[2.5rem] bg-cream px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Our story</p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">From 12 flats to 14 cities.</h2>
            <p className="mt-6 text-muted-foreground">We started Urban after one too many brokers, lost deposits and repair requests that went nowhere. The fix wasn't another listings site — it was giving owners, managers and tenants the same tools and the same information.</p>
          </div>
          <ol className="relative space-y-6 border-l-2 border-primary/20 pl-8">
            {timeline.map(([y, t, d]) => (
              <li key={y} className="relative">
                <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full bg-primary ring-4 ring-cream" />
                <p className="font-display text-sm font-semibold text-primary">{y}</p>
                <p className="mt-1 font-display text-lg font-semibold">{t}</p>
                <p className="text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-4xl font-bold md:text-5xl">What we stand for</h2>
        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {values.map((v, i) => (
            <div key={v.t} className={`rounded-3xl p-6 ${["bg-mint", "bg-blush", "bg-cream", "bg-mint"][i]}`}>
              <v.icon className="h-7 w-7 text-primary" />
              <p className="mt-10 font-display text-xl font-semibold">{v.t}</p>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-4xl font-bold md:text-5xl">One platform, three journeys</h2>
        <Reveal className="mt-10 grid gap-4 md:grid-cols-3">
          {([[SearchIllo, "Home seekers", "Search, visit and move in — or buy — with no brokerage."], [ManageIllo, "Owners & admins", "List, fill and run properties with real data."], [KeyIllo, "Residents", "Rent, repairs and bookings from one portal."]] as const).map(([I, t, d]) => (
            <div key={t} className="rounded-3xl bg-card p-6 ring-1 ring-border"><I className="w-full" /><p className="mt-6 font-display text-xl font-semibold">{t}</p><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-bold md:text-5xl">The team</h2>
          <Link to="/contact" className="flex items-center gap-2 text-sm font-medium text-primary">We're hiring <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <Reveal className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {team.map(([n, r, bg]) => (
            <div key={n} className="rounded-3xl bg-card p-5 ring-1 ring-border">
              <div className={`grid aspect-square place-items-center rounded-2xl font-display text-4xl font-bold text-primary ${bg}`}>{n?.split(" ").map((w) => w[0]).join("")}</div>
              <p className="mt-4 font-semibold">{n}</p>
              <p className="text-xs text-muted-foreground">{r}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="mx-4 rounded-[2.5rem] bg-mint px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold md:text-5xl">Our offices</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {offices.map(([c, a, t]) => (
              <div key={c} className="rounded-3xl bg-card p-6">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">{t}</span>
                <p className="mt-8 font-display text-xl font-semibold">{c}</p>
                <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{a}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link to="/properties" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">Browse homes</Link>
            <Link to="/platform" className="rounded-full bg-card px-6 py-3 text-sm font-medium">For owners</Link>
          </div>
        </div>
      </section>
    </>
  );
}
