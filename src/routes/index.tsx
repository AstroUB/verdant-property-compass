import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowRight, Search, ShieldCheck, Wallet, Wrench, CalendarDays, Bell, FileText, Building2, Home, BedDouble, Trees, Users, ClipboardList, BarChart3, Quote } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PropertyCard } from "@/components/site/PropertyCard";
import { Reveal } from "@/components/site/Reveal";
import { useLiquidGL } from "@/components/site/useLiquidGL";
import { faqs, images, properties } from "@/data/properties";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Najm Living — Managed homes, PGs & villas" },
      { name: "description", content: "Browse verified apartments, PGs and villas managed by professionals. Enquire in a minute, pay rent online, raise issues and book amenities." },
      { property: "og:title", content: "Najm Living — Managed homes, PGs & villas" },
      { property: "og:description", content: "Verified rentals managed end to end, with a tenant portal for rent, bills, issues and amenities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const types = [
  { icon: Building2, label: "Buildings", count: 48, type: "Building" },
  { icon: Home, label: "Apartments", count: 312, type: "Apartment" },
  { icon: BedDouble, label: "PGs & co-living", count: 126, type: "PG" },
  { icon: Trees, label: "Villas", count: 34, type: "Villa" },
] as const;

const steps = [
  { n: "01", t: "Browse verified listings", d: "Every property is published by its owner and reviewed before it goes live. Real photos, real prices." },
  { n: "02", t: "Send an enquiry", d: "Tell us when you want to move. A manager calls you back within one working day." },
  { n: "03", t: "Visit & apply", d: "Schedule a viewing, upload documents online and track your application status." },
  { n: "04", t: "Move in, stay simple", d: "Get your tenant portal for rent, bills, maintenance requests, notices and amenity bookings." },
];

const portal = [
  { icon: Wallet, t: "Rent & bills", d: "Pay monthly rent, electricity and water in one place with full history." },
  { icon: Wrench, t: "Maintenance", d: "Raise an issue with photos and follow it until it's fixed." },
  { icon: CalendarDays, t: "Amenity booking", d: "Reserve the gym, hall or rooftop from a shared calendar." },
  { icon: Bell, t: "Notices", d: "Announcements from your building by email, SMS and in-app." },
  { icon: FileText, t: "My documents", d: "Keep your ID, agreement and receipts safe and up to date." },
  { icon: ShieldCheck, t: "Secure profile", d: "Update your email, phone and login whenever you need." },
];

const roles = [
  { icon: BarChart3, t: "Property admins", d: "Publish, schedule or archive listings, see views and leads, and send notices to every resident.", points: ["Listing editor & scheduling", "Lead pipeline", "Property view analytics"] },
  { icon: ClipboardList, t: "Property managers", d: "Run inspections, meter readings and repairs with checklists, and keep the amenity calendar.", points: ["Task checklists", "Schedules", "Announcements"] },
  { icon: Users, t: "Tenants", d: "A personal portal for everything after move-in — no more chasing receipts on chat.", points: ["Online payments", "Issue tracking", "Amenity booking"] },
];

const testimonials = [
  { q: "I found my flat on a Sunday and had the keys by Friday. Paying rent from the portal is the best part.", n: "Ananya R.", r: "Tenant, Verdant Heights" },
  { q: "Leads from the website land straight in our pipeline. We stopped losing enquiries in spreadsheets.", n: "Farhan M.", r: "Property admin, Pune" },
  { q: "Inspection checklists on my phone saved me hours every week across three buildings.", n: "Ravi K.", r: "Property manager, Bengaluru" },
];

function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  useLiquidGL(".liquid-search");

  useEffect(() => {
    const el = heroRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-img", { scale: 1.15, duration: 1.8 })
        .from(".hero-line", { yPercent: 110, duration: 1.1, stagger: 0.1 }, 0.2)
        .from(".hero-fade", { opacity: 0, y: 20, duration: 0.8, stagger: 0.1 }, 0.7);
    }, el);
    return () => ctx.revert();
  }, []);

  const featured = properties.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="px-4 pt-4">
        <div className="relative overflow-hidden rounded-[2.5rem]">
          <img src={images.hero} alt="Residential tower with garden balconies" className="hero-img h-[92vh] min-h-[640px] w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-6 pb-10 md:pb-14">
            <p className="hero-fade mb-6 inline-block rounded-full bg-card/20 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-ink-foreground backdrop-blur">520+ verified homes · 0% brokerage</p>
            <h1 className="text-5xl font-bold leading-[0.92] text-ink-foreground md:text-8xl">
              <span className="block overflow-hidden"><span className="hero-line block">Homes that are</span></span>
              <span className="block overflow-hidden"><span className="hero-line block text-cream/90">actually managed.</span></span>
            </h1>
            <form
              onSubmit={(e) => { e.preventDefault(); navigate({ to: "/properties", search: q ? { q } : {} }); }}
              className="liquid-search liquidGL hero-fade mt-10 grid max-w-3xl grid-cols-[minmax(0,1fr)_auto] gap-2 rounded-full p-2 shadow-soft"
            >
              <label className="flex items-center gap-3 px-4">
                <Search className="h-5 w-5 shrink-0 text-foreground/60" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search city, locality or property" aria-label="Search properties" className="w-full bg-transparent py-3 text-foreground outline-hidden placeholder:text-foreground/50" />
              </label>
              <button className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">Search</button>
            </form>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-4">
          {[["520+", "Verified listings"], ["14", "Cities"], ["9,800", "Happy tenants"], ["< 24h", "Enquiry response"]].map(([v, l]) => (
            <div key={l} className="bg-background p-8">
              <p className="font-display text-4xl font-bold text-primary md:text-5xl">{v}</p>
              <p className="mt-2 text-sm text-muted-foreground">{l}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Property types */}
      <section className="mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="01 — Browse" title="Find the kind of home you need" />
        <Reveal className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {types.map((t) => (
            <Link key={t.label} to="/properties" search={{ type: t.type }} className="group rounded-3xl bg-secondary p-6 transition-colors hover:bg-accent">
              <t.icon className="h-8 w-8 text-primary" />
              <p className="mt-10 font-display text-xl font-semibold">{t.label}</p>
              <p className="text-sm text-muted-foreground">{t.count} listings</p>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex items-end justify-between gap-6">
          <SectionHead eyebrow="02 — Featured" title="Handpicked this month" />
          <Link to="/properties" className="hidden shrink-0 items-center gap-2 text-sm font-medium text-primary md:flex">All properties <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <Reveal className="mt-10 grid gap-6 md:grid-cols-3">
          {featured.map((p) => <PropertyCard key={p.id} p={p} />)}
        </Reveal>
      </section>

      {/* How it works */}
      <section className="mx-4 rounded-[2.5rem] bg-cream px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHead eyebrow="03 — Process" title="From search to keys in four steps" />
          <Reveal className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="bg-cream p-8">
                <p className="font-display text-sm font-semibold text-primary">{s.n}</p>
                <p className="mt-16 font-display text-xl font-semibold">{s.t}</p>
                <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Tenant portal */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionHead eyebrow="04 — Tenant portal" title="Everything after move-in, in one place" />
          <p className="mt-6 text-muted-foreground">Each tenant gets a personal portal. Rent reminders, bill payments, issue tracking and amenity bookings — no more WhatsApp threads.</p>
          <div className="mt-8 overflow-hidden rounded-3xl bg-primary p-6 text-primary-foreground shadow-soft">
            <p className="text-xs uppercase tracking-widest opacity-70">Rent due · December</p>
            <p className="mt-2 font-display text-4xl font-bold">₹42,000</p>
            <div className="mt-6 h-2 rounded-full bg-primary-foreground/20"><div className="h-2 w-2/3 rounded-full bg-primary-foreground" /></div>
            <p className="mt-3 text-sm opacity-80">Due in 5 days · Autopay off</p>
          </div>
        </div>
        <Reveal className="grid gap-4 sm:grid-cols-2 md:col-span-7">
          {portal.map((f) => (
            <div key={f.t} className="rounded-3xl border bg-card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-accent-foreground"><f.icon className="h-5 w-5" /></span>
              <p className="mt-6 font-display text-lg font-semibold">{f.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Roles */}
      <section className="mx-4 rounded-[2.5rem] bg-ink px-6 py-24 text-ink-foreground">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cream/70">05 — For owners & teams</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-bold md:text-6xl">One platform for every role in a property.</h2>
          <Reveal className="mt-14 grid gap-4 md:grid-cols-3">
            {roles.map((r) => (
              <div key={r.t} className="rounded-3xl bg-ink-foreground/5 p-8 ring-1 ring-ink-foreground/10">
                <r.icon className="h-7 w-7 text-cream" />
                <p className="mt-10 font-display text-2xl font-semibold">{r.t}</p>
                <p className="mt-3 text-sm text-ink-foreground/70">{r.d}</p>
                <ul className="mt-6 space-y-2 border-t border-ink-foreground/10 pt-6 text-sm">
                  {r.points.map((p) => <li key={p} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-cream" />{p}</li>)}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Amenities gallery */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHead eyebrow="06 — Living" title="Amenities you can book, not just look at" />
        <Reveal className="mt-10 grid gap-4 md:grid-cols-12">
          <img src={images.p4} alt="Rooftop amenity deck" loading="lazy" className="h-80 w-full rounded-3xl object-cover md:col-span-7" />
          <img src={images.p1} alt="Living room interior" loading="lazy" className="h-80 w-full rounded-3xl object-cover md:col-span-5" />
          <img src={images.p2} alt="Co-living courtyard" loading="lazy" className="h-64 w-full rounded-3xl object-cover md:col-span-4" />
          <img src={images.p3} alt="Villa with pool" loading="lazy" className="h-64 w-full rounded-3xl object-cover md:col-span-8" />
        </Reveal>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="07 — Voices" title="What people say" />
        <Reveal className="mt-10 grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.n} className="flex flex-col rounded-3xl bg-secondary p-8">
              <Quote className="h-6 w-6 text-primary" />
              <blockquote className="mt-6 flex-1 font-display text-lg leading-snug">{t.q}</blockquote>
              <figcaption className="mt-8 text-sm"><span className="font-semibold">{t.n}</span><br /><span className="text-muted-foreground">{t.r}</span></figcaption>
            </figure>
          ))}
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHead eyebrow="08 — FAQ" title="Questions, answered" />
          <Link to="/faq" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">See all <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <Accordion type="single" collapsible className="md:col-span-8">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`f${i}`}>
              <AccordionTrigger className="text-left font-display text-lg">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CTA */}
      <section className="mx-4 overflow-hidden rounded-[2.5rem] bg-primary px-6 py-20 text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-4xl font-bold md:text-6xl">Ready to find your next home?</h2>
          <div className="flex flex-wrap gap-3">
            <Link to="/properties" className="rounded-full bg-primary-foreground px-6 py-3 text-sm font-medium text-primary">Browse properties</Link>
            <Link to="/contact" className="rounded-full px-6 py-3 text-sm font-medium ring-1 ring-primary-foreground/40">List your property</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 className="mt-4 max-w-2xl text-4xl font-bold leading-[1] md:text-5xl">{title}</h2>
    </div>
  );
}
