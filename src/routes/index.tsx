import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import {
  ArrowRight, Search, ShieldCheck, Wallet, Wrench, CalendarDays, Bell, FileText, Building2, Home, BedDouble, Trees,
  Users, ClipboardList, BarChart3, Quote, KeyRound, Megaphone, LayoutGrid, Eye, TrendingUp, Clock, CheckCircle2, Sparkles,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PropertyCard } from "@/components/site/PropertyCard";
import { Reveal } from "@/components/site/Reveal";
import { useLiquidGL } from "@/components/site/useLiquidGL";
import { faqs, images, properties } from "@/data/properties";
import { SeekerExtras } from "@/components/home/SeekerExtras";
import { OwnerExtras } from "@/components/home/OwnerExtras";

export const Route = createFileRoute("/")({
  validateSearch: zodValidator(z.object({ for: fallback(z.string(), "seekers").default("seekers") })),
  head: () => ({
    meta: [
      { title: "Urban Real Estate — Rent, buy or manage your property" },
      { name: "description", content: "Browse homes to rent or buy, or list your property, find tenants and manage rent, maintenance and residents from one platform." },
      { property: "og:title", content: "Urban Real Estate — Rent, buy or manage your property" },
      { property: "og:description", content: "One platform for home seekers and home owners." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Audience = "seekers" | "owners";

/* ---------- content ---------- */

const seekerStats = [["620+", "Homes to rent & buy"], ["14", "Cities"], ["9,800", "Happy tenants"], ["< 24h", "Enquiry response"]];
const ownerStats = [["1,200+", "Owners on the platform"], ["3.4×", "More enquiries per listing"], ["11 days", "Avg. time to find a tenant"], ["98%", "Rent collected on time"]];

const types = [
  { icon: Building2, label: "Buildings", count: 48, type: "Building" },
  { icon: Home, label: "Apartments", count: 412, type: "Apartment" },
  { icon: BedDouble, label: "PGs & co-living", count: 126, type: "PG" },
  { icon: Trees, label: "Villas", count: 34, type: "Villa" },
] as const;

const seekerSteps = [
  { t: "Search verified homes", d: "Rent or buy — every listing is published by its owner and reviewed before it goes live." },
  { t: "Enquire in a minute", d: "Tell us your move-in date. The owner's manager calls you back within a working day." },
  { t: "Visit & apply online", d: "Book a viewing, upload documents and follow your application status." },
  { t: "Move in, stay simple", d: "Your tenant portal handles rent, bills, issues, notices and amenity bookings." },
];
const ownerSteps = [
  { t: "List your property", d: "Add photos, units, pricing and amenities in the listing editor. Rent it out or put it up for sale." },
  { t: "Publish or schedule", d: "Go live now, schedule a launch date, or unpublish and archive any time." },
  { t: "Convert leads", d: "Every enquiry lands in your pipeline — call, schedule viewings and convert to tenants." },
  { t: "Manage everything", d: "Collect rent, assign maintenance, send notices and track performance in one dashboard." },
];

const portal = [
  { icon: Wallet, t: "Rent & bills", d: "Pay rent, electricity and water in one place with full history." },
  { icon: Wrench, t: "Maintenance", d: "Raise an issue with photos and follow it until it's fixed." },
  { icon: CalendarDays, t: "Amenity booking", d: "Reserve the gym, hall or rooftop from a shared calendar." },
  { icon: Bell, t: "Notices", d: "Building announcements by email, SMS and in-app." },
  { icon: FileText, t: "My documents", d: "Keep your ID, agreement and receipts safe." },
  { icon: ShieldCheck, t: "Secure profile", d: "Update email, phone and login whenever you need." },
];

const modules = [
  { icon: LayoutGrid, t: "Listing editor", d: "Photos, units, pricing, featured spots, scheduled publishing and archives." },
  { icon: Users, t: "Lead pipeline", d: "New → Contacted → Viewing → Application → Qualified → Converted, with a full timeline." },
  { icon: Wallet, t: "Rent & billing", d: "Automatic invoices, reminders and payment history for every tenant." },
  { icon: ClipboardList, t: "Tasks & inspections", d: "Assign inspections, meter readings and repairs with checklists." },
  { icon: Megaphone, t: "Announcements", d: "Notify every resident of a property by email or SMS in one click." },
  { icon: CalendarDays, t: "Amenity calendar", d: "Open or close amenities and manage advance bookings." },
  { icon: BarChart3, t: "Analytics", d: "Property views, enquiry sources, occupancy and collections at a glance." },
  { icon: KeyRound, t: "Tenant onboarding", d: "Convert a lead to a tenant and allocate a room in a few clicks." },
];

const seekerTestimonials = [
  { q: "I found my flat on a Sunday and had the keys by Friday. Paying rent from the portal is the best part.", n: "Ananya R.", r: "Tenant, Bengaluru" },
  { q: "We bought our first home here. Clear titles, real photos and no broker chasing us.", n: "Kabir & Meera", r: "Home buyers, Pune" },
  { q: "Raising a plumbing issue took ten seconds and it was fixed the same day.", n: "Ishaan P.", r: "PG resident, Hyderabad" },
];
const ownerTestimonials = [
  { q: "Leads from the website land straight in our pipeline. We stopped losing enquiries in spreadsheets.", n: "Farhan M.", r: "Owner, 3 buildings in Pune" },
  { q: "Inspection checklists on my manager's phone saved us hours every week.", n: "Lakshmi V.", r: "PG owner, Bengaluru" },
  { q: "Rent collection went from chasing people on WhatsApp to 98% on time.", n: "Rohan D.", r: "Landlord, Mumbai" },
];

const ownerFaqs = [
  { q: "How much does it cost to list?", a: "Listing is free. You only pay a small monthly fee per occupied unit once you use rent collection and management tools." },
  { q: "Can I rent out and sell on the same platform?", a: "Yes. Each listing can be marked for rent or for sale, and you can switch at any time." },
  { q: "Can I add my property manager?", a: "Yes. Invite managers per property; they get tasks, schedules and announcements, while you keep full control." },
  { q: "Can I schedule or pause a listing?", a: "Schedule a publish date, unpublish to pause, or archive a listing to keep its history." },
  { q: "How do I see how my listing performs?", a: "Your dashboard shows views, enquiries by source and conversion through every stage of the lead pipeline." },
];

/* ---------- page ---------- */

function Index() {
  const { for: aud } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [audience, setAud] = useState<Audience>(aud === "owners" ? "owners" : "seekers");
  useEffect(() => { setAud(aud === "owners" ? "owners" : "seekers"); }, [aud]);
  const bodyRef = useRef<HTMLDivElement>(null);
  useLiquidGL(".liquid-toggle");

  useEffect(() => {
    const el = bodyRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".swap", { opacity: 0, y: 24, duration: 0.7, ease: "power3.out", stagger: 0.06 });
    }, el);
    return () => ctx.revert();
  }, [audience]);

  const setAudience = (a: Audience) => {
    setAud(a);
    void navigate({ to: ".", search: { for: a }, replace: true, resetScroll: false });
  };

  return (
    <div ref={bodyRef}>
      <section className="mx-auto max-w-6xl px-6 pt-32">
        <div className="relative z-20 flex justify-center">
          <div role="tablist" aria-label="I am" className="relative inline-flex rounded-full border border-card p-1.5 shadow-soft">
            <div aria-hidden className="liquid-toggle liquidGL pointer-events-none absolute inset-0 rounded-full" />
            {([["seekers", "Looking for a home"], ["owners", "I own a property"]] as const).map(([v, l]) => (
              <button type="button" key={v} data-liquid-ignore role="tab" aria-selected={audience === v} onClick={() => setAudience(v)}
                className={`relative z-10 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${audience === v ? "bg-primary text-primary-foreground" : "text-foreground/70 hover:text-foreground"}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
        {audience === "seekers" ? <SeekerHero /> : <OwnerHero />}
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="swap grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-4">
          {(audience === "seekers" ? seekerStats : ownerStats).map(([v, l]) => (
            <div key={l} className="bg-background p-8">
              <p className="font-display text-4xl font-bold text-primary md:text-5xl">{v}</p>
              <p className="mt-2 text-sm text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {audience === "seekers" ? <SeekerBody /> : <OwnerBody />}

      <Steps audience={audience} />

      {audience === "seekers" ? <SeekerExtras /> : <OwnerExtras />}

      <Testimonials items={audience === "seekers" ? seekerTestimonials : ownerTestimonials} />

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHead eyebrow="FAQ" title={audience === "seekers" ? "Questions from home seekers" : "Questions from owners"} />
          <Link to="/faq" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">See all <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <Accordion key={audience} type="single" collapsible className="md:col-span-8">
          {(audience === "seekers" ? faqs : ownerFaqs).map((f, i) => (
            <AccordionItem key={f.q} value={`f${i}`}>
              <AccordionTrigger className="text-left font-display text-lg">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="mx-4 rounded-[2.5rem] bg-mint px-6 py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{audience === "seekers" ? "Your next home" : "For owners"}</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-bold md:text-6xl">{audience === "seekers" ? "Ready when you are." : "List free. Manage everything."}</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {audience === "seekers" ? (
              <>
                <Link to="/properties" search={{ listing: "rent" }} className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">Homes to rent</Link>
                <Link to="/properties" search={{ listing: "sale" }} className="rounded-full bg-card px-6 py-3 text-sm font-medium">Homes to buy</Link>
              </>
            ) : (
              <>
                <Link to="/contact" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">List your property</Link>
                <button onClick={() => setAudience("seekers")} className="rounded-full bg-card px-6 py-3 text-sm font-medium">See how renters find you</button>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- heroes ---------- */

function SeekerHero() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"rent" | "sale">("rent");
  const [q, setQ] = useState("");
  return (
    <div className="mt-14 grid gap-10 md:grid-cols-12 md:items-center">
      <div className="md:col-span-6">
        <p className="swap text-xs font-medium uppercase tracking-[0.2em] text-primary">For renters & buyers</p>
        <h1 className="swap mt-5 text-5xl font-bold leading-[0.95] md:text-7xl">Find a home you'll love living in.</h1>
        <p className="swap mt-6 max-w-md text-lg text-muted-foreground">Verified apartments, PGs and villas to rent or buy — listed directly by owners, with zero brokerage.</p>
        <form onSubmit={(e) => { e.preventDefault(); navigate({ to: "/properties", search: { listing: mode, q } }); }} className="swap mt-8 rounded-3xl bg-card p-2 shadow-soft">
          <div className="flex gap-1 p-1">
            {([["rent", "Rent"], ["sale", "Buy"]] as const).map(([v, l]) => (
              <button type="button" key={v} onClick={() => setMode(v)} className={`rounded-full px-4 py-1.5 text-sm font-medium ${mode === v ? "bg-secondary text-foreground" : "text-muted-foreground"}`}>{l}</button>
            ))}
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <label className="flex items-center gap-3 px-3">
              <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="City, locality or property" aria-label="Search properties" className="w-full bg-transparent py-3 outline-hidden" />
            </label>
            <button className="rounded-2xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">Search</button>
          </div>
        </form>
      </div>
      <div className="relative md:col-span-6">
        <div className="swap grid grid-cols-5 gap-3">
          <img src={images.p1} alt="Bright living room" fetchPriority="high" className="col-span-3 h-[440px] w-full rounded-[2rem] object-cover" />
          <div className="col-span-2 grid gap-3">
            <img src={images.hero} alt="Residential tower" className="h-[214px] w-full rounded-[2rem] object-cover" />
            <img src={images.p3} alt="Villa with pool" className="h-[214px] w-full rounded-[2rem] object-cover" />
          </div>
        </div>
        <FloatChip className="-left-4 bottom-10"><CheckCircle2 className="h-4 w-4 text-primary" />Verified by owner</FloatChip>
        <FloatChip className="-top-4 right-6"><Sparkles className="h-4 w-4 text-primary" />0% brokerage</FloatChip>
      </div>
    </div>
  );
}

function OwnerHero() {
  return (
    <div className="mt-14 grid gap-10 md:grid-cols-12 md:items-center">
      <div className="md:col-span-6">
        <p className="swap text-xs font-medium uppercase tracking-[0.2em] text-primary">For home owners</p>
        <h1 className="swap mt-5 text-5xl font-bold leading-[0.95] md:text-7xl">List once. Manage everything.</h1>
        <p className="swap mt-6 max-w-md text-lg text-muted-foreground">Find tenants or buyers, then run rent, maintenance, staff and residents from a single dashboard.</p>
        <div className="swap mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className="rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground">List your property — free</Link>
          <a href="#modules" className="rounded-full bg-secondary px-6 py-3.5 text-sm font-medium">Explore the platform</a>
        </div>
      </div>
      <div className="relative md:col-span-6">
        <DashboardMock />
        <FloatChip className="-left-4 -bottom-5"><Bell className="h-4 w-4 text-primary" />New lead · Verdant Heights</FloatChip>
      </div>
    </div>
  );
}

function DashboardMock() {
  const bars = [40, 62, 48, 75, 58, 88, 70];
  const pipeline = [["New", 18], ["Contacted", 12], ["Viewing", 7], ["Application", 4], ["Converted", 3]] as const;
  return (
    <div className="swap rounded-[2rem] bg-card p-6 shadow-soft ring-1 ring-border">
      <div className="flex items-center justify-between">
        <p className="font-display font-semibold">Overview · December</p>
        <span className="rounded-full bg-mint px-3 py-1 text-xs font-medium text-primary">Live</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[[Eye, "Views", "4,218"], [TrendingUp, "Occupancy", "94%"], [Wallet, "Collected", "₹18.4L"]].map(([I, l, v]) => {
          const Icon = I as typeof Eye;
          return (
            <div key={l as string} className="rounded-2xl bg-secondary p-4">
              <Icon className="h-4 w-4 text-primary" />
              <p className="mt-3 font-display text-xl font-bold">{v as string}</p>
              <p className="text-xs text-muted-foreground">{l as string}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-5 grid grid-cols-5 gap-4">
        <div className="col-span-3 rounded-2xl bg-mint p-4">
          <p className="text-xs text-muted-foreground">Property views</p>
          <div className="mt-4 flex h-28 items-end gap-2">
            {bars.map((h, i) => <div key={i} className="flex-1 rounded-t-lg bg-primary/70" style={{ height: `${h}%` }} />)}
          </div>
        </div>
        <div className="col-span-2 space-y-2 rounded-2xl bg-blush p-4">
          <p className="text-xs text-muted-foreground">Lead pipeline</p>
          {pipeline.map(([s, n]) => (
            <div key={s} className="flex items-center justify-between text-xs"><span>{s}</span><span className="font-semibold">{n}</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FloatChip({ children, className }: { children: ReactNode; className: string }) {
  return <div className={`swap absolute flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-sm font-medium shadow-soft ${className}`}>{children}</div>;
}

/* ---------- bodies ---------- */

function SeekerBody() {
  const featured = properties.filter((p) => p.featured);
  return (
    <>
      <section className="mx-auto max-w-6xl px-6">
        <SectionHead eyebrow="Browse" title="Find the kind of home you need" />
        <Reveal className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {types.map((t, i) => (
            <Link key={t.label} to="/properties" search={{ type: t.type }} className={`rounded-3xl p-6 transition-transform hover:-translate-y-1 ${["bg-mint", "bg-blush", "bg-secondary", "bg-mint"][i]}`}>
              <t.icon className="h-8 w-8 text-primary" />
              <p className="mt-10 font-display text-xl font-semibold">{t.label}</p>
              <p className="text-sm text-muted-foreground">{t.count} listings</p>
            </Link>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex items-end justify-between gap-6">
          <SectionHead eyebrow="Featured" title="Handpicked to rent or buy" />
          <Link to="/properties" className="hidden shrink-0 items-center gap-2 text-sm font-medium text-primary md:flex">All properties <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <Reveal className="mt-10 grid gap-6 md:grid-cols-3">
          {featured.slice(0, 6).map((p) => <PropertyCard key={p.id} p={p} />)}
        </Reveal>
      </section>

      <section className="mx-4 rounded-[2.5rem] bg-cream px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHead eyebrow="Tenant portal" title="Everything after move-in, in one place" />
            <p className="mt-6 text-muted-foreground">Rent reminders, bill payments, issue tracking and amenity bookings — no more chat threads.</p>
            <div className="mt-8 rounded-3xl bg-card p-6 shadow-soft">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Rent due · December</p>
              <p className="mt-2 font-display text-4xl font-bold text-primary">₹42,000</p>
              <div className="mt-6 h-2 rounded-full bg-secondary"><div className="h-2 w-2/3 rounded-full bg-primary" /></div>
              <p className="mt-3 text-sm text-muted-foreground">Due in 5 days</p>
            </div>
          </div>
          <Reveal className="grid gap-4 sm:grid-cols-2 md:col-span-7">
            {portal.map((f) => (
              <div key={f.t} className="rounded-3xl bg-card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint text-primary"><f.icon className="h-5 w-5" /></span>
                <p className="mt-6 font-display text-lg font-semibold">{f.t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}

function OwnerBody() {
  const stages = ["New", "Contacted", "Viewing", "Application", "Qualified", "Converted"];
  return (
    <>
      <section id="modules" className="mx-auto max-w-6xl scroll-mt-28 px-6">
        <SectionHead eyebrow="The platform" title="Every tool to run your property" />
        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m, i) => (
            <div key={m.t} className={`rounded-3xl p-6 ${i % 3 === 0 ? "bg-mint" : i % 3 === 1 ? "bg-cream" : "bg-blush"}`}>
              <m.icon className="h-6 w-6 text-primary" />
              <p className="mt-8 font-display text-lg font-semibold">{m.t}</p>
              <p className="mt-2 text-sm text-muted-foreground">{m.d}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHead eyebrow="Leads" title="Never lose an enquiry again" />
        <Reveal className="mt-10 rounded-[2rem] bg-card p-8 shadow-soft ring-1 ring-border">
          <div className="flex flex-wrap items-center gap-2">
            {stages.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <span className={`rounded-full px-4 py-2 text-sm font-medium ${i === stages.length - 1 ? "bg-primary text-primary-foreground" : "bg-mint text-primary"}`}>{s}</span>
                {i < stages.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground" />}
              </div>
            ))}
            <span className="ml-2 rounded-full bg-blush px-4 py-2 text-sm font-medium text-muted-foreground">Lost</span>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[["Priya S.", "Viewing scheduled · Sat 11 AM", "Website"], ["Arjun K.", "Application submitted", "Referral"], ["Neha T.", "New enquiry · 2 min ago", "Walk-in"]].map(([n, s, src]) => (
              <div key={n} className="rounded-2xl bg-secondary p-5">
                <div className="flex items-center justify-between"><p className="font-semibold">{n}</p><span className="text-xs text-muted-foreground">{src}</span></div>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><Clock className="h-3.5 w-3.5" />{s}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-4 rounded-[2.5rem] bg-cream px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHead eyebrow="Your team" title="Built for owners, admins and managers" />
          <Reveal className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { icon: Home, t: "Owners", d: "List for rent or sale, see performance and collections across every property.", p: ["Rent or sale listings", "Revenue overview", "Invite your team"] },
              { icon: BarChart3, t: "Property admins", d: "Publish, schedule or archive listings and work every lead to conversion.", p: ["Listing editor", "Lead pipeline", "View analytics"] },
              { icon: ClipboardList, t: "Property managers", d: "Inspections, meter readings and repairs with checklists, plus the amenity calendar.", p: ["Task checklists", "Schedules", "Announcements"] },
            ].map((r) => (
              <div key={r.t} className="rounded-3xl bg-card p-8">
                <r.icon className="h-7 w-7 text-primary" />
                <p className="mt-10 font-display text-2xl font-semibold">{r.t}</p>
                <p className="mt-3 text-sm text-muted-foreground">{r.d}</p>
                <ul className="mt-6 space-y-2 border-t pt-6 text-sm">
                  {r.p.map((x) => <li key={x} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" />{x}</li>)}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Steps({ audience }: { audience: Audience }) {
  const steps = audience === "seekers" ? seekerSteps : ownerSteps;
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead eyebrow="How it works" title={audience === "seekers" ? "From search to keys in four steps" : "From listing to full house in four steps"} />
      <div className="swap mt-12 grid gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-4">
        {steps.map((s, i) => (
          <div key={s.t} className="bg-background p-8">
            <p className="font-display text-sm font-semibold text-primary">0{i + 1}</p>
            <p className="mt-14 font-display text-xl font-semibold">{s.t}</p>
            <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials({ items }: { items: { q: string; n: string; r: string }[] }) {
  return (
    <section className="mx-auto max-w-6xl px-6">
      <SectionHead eyebrow="Voices" title="What people say" />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {items.map((t, i) => (
          <figure key={t.n} className={`swap flex flex-col rounded-3xl p-8 ${["bg-mint", "bg-cream", "bg-blush"][i]}`}>
            <Quote className="h-6 w-6 text-primary" />
            <blockquote className="mt-6 flex-1 font-display text-lg leading-snug">{t.q}</blockquote>
            <figcaption className="mt-8 text-sm"><span className="font-semibold">{t.n}</span><br /><span className="text-muted-foreground">{t.r}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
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
