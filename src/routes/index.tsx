import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ArrowRight, Search, CheckCircle2, Sparkles, Bell, Wallet, Wrench, Quote, Star } from "lucide-react";
import { PropertyCard } from "@/components/site/PropertyCard";
import { Reveal } from "@/components/site/Reveal";
import { useLiquidGL } from "@/components/site/useLiquidGL";
import { SearchIllo, VisitIllo, KeyIllo, ListIllo, LeadsIllo, ManageIllo } from "@/components/site/Illustrations";
import { ListingMock, LeadsMock, RentMock, TasksMock } from "@/components/home/Mocks";
import { EmiCalculator, Affordability } from "@/components/home/Calculators";
import { Estimator } from "@/components/home/Estimator";
import { SectionHead } from "@/components/home/shared";
import { OwnerStats, OwnerBento, ProfitBreakdown, FeatureTabs, OwnerCompare, OwnerTypes } from "@/components/home/OwnerDetails";
import { images, properties } from "@/data/properties";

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

function Index() {
  const { for: aud } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [audience, setAud] = useState<Audience>(aud === "owners" ? "owners" : "seekers");
  useEffect(() => { setAud(aud === "owners" ? "owners" : "seekers"); }, [aud]);
  const ref = useRef<HTMLDivElement>(null);
  useLiquidGL(".liquid-toggle");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => { gsap.from(".swap", { opacity: 0, y: 24, duration: 0.7, ease: "power3.out", stagger: 0.06 }); }, el);
    return () => ctx.revert();
  }, [audience]);

  const setAudience = (a: Audience) => {
    setAud(a);
    void navigate({ to: ".", search: { for: a }, replace: true, resetScroll: false });
  };

  return (
    <div ref={ref}>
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
      {audience === "seekers" ? <SeekerPage /> : <OwnerPage onSwitch={() => setAudience("seekers")} />}
    </div>
  );
}

/* ---------------- Seekers ---------------- */

function SeekerHero() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"rent" | "sale">("rent");
  const [q, setQ] = useState("");
  return (
    <div className="mt-14 grid gap-10 md:grid-cols-12 md:items-center">
      <div className="md:col-span-6">
        <p className="swap text-xs font-medium uppercase tracking-[0.2em] text-primary">For renters & buyers</p>
        <h1 className="swap mt-5 text-5xl font-bold leading-[0.95] md:text-7xl">Find a home you'll love living in.</h1>
        <p className="swap mt-6 max-w-md text-lg text-muted-foreground">Verified homes to rent or buy. Zero brokerage.</p>
        <form onSubmit={(e) => { e.preventDefault(); navigate({ to: "/properties", search: { listing: mode, q } }); }} className="swap mt-8 rounded-3xl bg-card p-2 shadow-soft ring-1 ring-border">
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
        <div className="swap mt-5 flex flex-wrap gap-2 text-xs">
          {["Bengaluru", "Pune", "Mumbai", "Goa"].map((c) => <Link key={c} to="/properties" search={{ q: c }} className="rounded-full bg-secondary px-3 py-1.5 font-medium hover:bg-accent">{c}</Link>)}
        </div>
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

const typeTiles = [
  { label: "Apartments", type: "Apartment", img: images.p1, n: 412 },
  { label: "PGs & co-living", type: "PG", img: images.p2, n: 126 },
  { label: "Villas", type: "Villa", img: images.p3, n: 34 },
  { label: "Buildings", type: "Building", img: images.hero, n: 48 },
] as const;

function SeekerPage() {
  const [tab, setTab] = useState<"rent" | "sale">("rent");
  const list = properties.filter((p) => p.listing === tab).slice(0, 6);
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <Reveal className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {typeTiles.map((t) => (
            <Link key={t.type} to="/properties" search={{ type: t.type }} className="group relative h-48 overflow-hidden rounded-3xl md:h-64">
              <img src={t.img} alt={t.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-ink/70 to-transparent" />
              <div className="absolute bottom-4 left-4 text-ink-foreground"><p className="font-display text-lg font-semibold">{t.label}</p><p className="text-xs opacity-80">{t.n} listings</p></div>
            </Link>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead eyebrow="Listings" title="Popular right now" />
          <div className="flex rounded-full bg-secondary p-1">
            {([["rent", "To rent"], ["sale", "To buy"]] as const).map(([v, l]) => <button key={v} type="button" onClick={() => setTab(v)} className={`rounded-full px-4 py-2 text-sm font-medium ${tab === v ? "bg-card shadow-sm" : "text-muted-foreground"}`}>{l}</button>)}
          </div>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <PropertyCard key={p.id} p={p} />)}</div>
        <Link to="/properties" search={{ listing: tab }} className="mx-auto mt-10 flex w-fit items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-medium">View all {tab === "rent" ? "rentals" : "homes for sale"} <ArrowRight className="h-4 w-4" /></Link>
      </section>

      <IlloSteps eyebrow="How it works" title="Three steps to your keys" steps={[[SearchIllo, "Search", "Filter verified homes by city, budget and type."], [VisitIllo, "Visit", "Pick a slot — the manager confirms it."], [KeyIllo, "Move in", "Sign online and get your tenant portal."]]} />

      <section className="mx-4 rounded-[2.5rem] bg-mint px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHead eyebrow="Plan ahead" title="Know your budget" />
          <div className="mt-10 grid gap-4 md:grid-cols-2"><EmiCalculator /><Affordability /></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <SectionHead eyebrow="After you move in" title="Your home, in your pocket" />
          <ul className="mt-8 space-y-4">
            {([[Wallet, "Pay rent & bills online"], [Wrench, "Raise and track repairs"], [Bell, "Get building notices"]] as const).map(([I, t]) => (
              <li key={t} className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint"><I className="h-5 w-5 text-primary" /></span><span className="font-medium">{t}</span></li>
            ))}
          </ul>
        </div>
        <PhoneMock />
      </section>

      <Voices items={[["Found my flat on Sunday, keys by Friday.", "Ananya R.", "Tenant, Bengaluru"], ["Clear titles, real photos, no broker.", "Kabir & Meera", "Buyers, Pune"], ["Plumbing fixed the same day I raised it.", "Ishaan P.", "PG resident"]]} />

      <Cta title="Ready when you are." primary={{ label: "Homes to rent", to: "rent" }} secondary={{ label: "Homes to buy", to: "sale" }} />
    </>
  );
}

function PhoneMock() {
  return (
    <div className="relative mx-auto">
      <div className="absolute -inset-8 rounded-[3rem] bg-blush" />
      <div className="relative w-72 rounded-[2.5rem] bg-ink p-3 shadow-soft">
        <div className="space-y-3 rounded-[2rem] bg-background p-5">
          <p className="text-xs text-muted-foreground">Good evening, Ananya</p>
          <div className="rounded-2xl bg-primary p-4 text-primary-foreground"><p className="text-xs opacity-80">Rent due in 5 days</p><p className="font-display text-2xl font-bold">₹42,000</p></div>
          {([[Wallet, "Electricity bill", "₹1,840"], [Wrench, "Leaking tap", "In progress"], [Bell, "Water shutdown Sat", "Notice"]] as const).map(([I, t, v]) => (
            <div key={t} className="flex items-center gap-3 rounded-2xl bg-secondary p-3 text-sm"><I className="h-4 w-4 text-primary" /><span className="flex-1">{t}</span><span className="text-xs text-muted-foreground">{v}</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Owners ---------------- */

function OwnerHero() {
  return (
    <div className="mt-14">
      <div className="mx-auto max-w-3xl text-center">
        <p className="swap inline-flex items-center gap-2 rounded-full bg-mint px-4 py-1.5 text-xs font-medium text-primary"><Sparkles className="h-3.5 w-3.5" />For home owners · List free, pay only when you grow</p>
        <h1 className="swap mt-6 text-5xl font-bold leading-[0.95] md:text-7xl">Your property, <span className="text-primary">rented faster</span> and run on autopilot.</h1>
        <p className="swap mx-auto mt-6 max-w-xl text-lg text-muted-foreground">List your flat, PG or building in minutes. Verified tenants find you, rent arrives on time, and repairs get tracked — all from one app.</p>
        <div className="swap mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground">List your property — free <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/platform" className="rounded-full bg-secondary px-7 py-4 text-sm font-medium">See how it works</Link>
        </div>
      </div>

      <div className="swap relative mt-14 grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
        <HeroStep n="1" title="You list" className="bg-card shadow-soft">
          <img src={images.p1} alt="Your listed flat" className="h-32 w-full rounded-2xl object-cover" />
          <p className="mt-3 text-sm font-semibold">2 BHK · Koregaon Park</p>
          <p className="text-xs text-muted-foreground">₹36,000/mo · Live in 4 min</p>
        </HeroStep>
        <FlowArrow />
        <HeroStep n="2" title="Tenants find you" className="bg-blush">
          <div className="space-y-2">
            {[["Ananya R.", "Verified · Visit Sat 11 AM"], ["Karan S.", "Verified · Moving 1 Jan"], ["Meera J.", "Asked about parking"]].map(([n, d]) => (
              <div key={n} className="flex items-center gap-3 rounded-2xl bg-card p-2.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint text-xs font-bold text-primary">{n?.slice(0, 1)}</span>
                <div className="min-w-0"><p className="truncate text-sm font-medium">{n}</p><p className="truncate text-xs text-muted-foreground">{d}</p></div>
              </div>
            ))}
          </div>
        </HeroStep>
        <FlowArrow />
        <HeroStep n="3" title="You get paid" className="bg-ink text-ink-foreground">
          <p className="text-xs opacity-70">Rent received</p>
          <p className="font-display text-4xl font-bold">₹36,000</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs opacity-80"><CheckCircle2 className="h-3.5 w-3.5" />Paid on 1 Dec · auto receipt sent</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            {[["0%", "brokerage"], ["18d", "to fill"], ["98%", "on time"]].map(([v, l]) => <div key={l} className="rounded-xl bg-ink-foreground/10 py-2"><b className="block text-base">{v}</b>{l}</div>)}
          </div>
        </HeroStep>
      </div>

      <div className="swap mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
        <span className="flex items-center gap-2"><div className="flex -space-x-2">{["FM", "LV", "RD", "AK"].map((i, k) => <span key={i} className={`grid h-8 w-8 place-items-center rounded-full text-[10px] font-semibold ring-2 ring-background ${["bg-mint", "bg-blush", "bg-cream", "bg-accent"][k]}`}>{i}</span>)}</div><b className="text-foreground">1,200+</b> owners</span>
        <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-primary text-primary" /><b className="text-foreground">4.8</b> average rating</span>
        <span className="flex items-center gap-1"><Wallet className="h-4 w-4 text-primary" /><b className="text-foreground">₹42 Cr</b> rent collected</span>
      </div>
    </div>
  );
}

function HeroStep({ n, title, className, children }: { n: string; title: string; className: string; children: ReactNode }) {
  return (
    <div className={`rounded-[2rem] p-5 ${className}`}>
      <p className="mb-4 flex items-center gap-2 text-sm font-semibold"><span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs text-primary-foreground">{n}</span>{title}</p>
      {children}
    </div>
  );
}

function FlowArrow() {
  return (
    <svg viewBox="0 0 48 24" className="mx-auto h-6 w-12 rotate-90 text-primary md:rotate-0" aria-hidden>
      <path d="M2 12h40m-8-8 8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
    </svg>
  );
}

const features = [
  { eyebrow: "Listings", t: "Publish in minutes", d: "Photos, units and price — go live now or schedule a launch.", Mock: ListingMock, bg: "bg-mint" },
  { eyebrow: "Leads", t: "Every enquiry, one pipeline", d: "Drag leads from new to converted. Nothing slips through.", Mock: LeadsMock, bg: "bg-blush" },
  { eyebrow: "Rent", t: "Rent that collects itself", d: "Automatic invoices and reminders for rent and bills.", Mock: RentMock, bg: "bg-cream" },
  { eyebrow: "Operations", t: "Your team, on track", d: "Inspections, readings and repairs with checklists.", Mock: TasksMock, bg: "bg-mint" },
];

function OwnerPage({ onSwitch }: { onSwitch: () => void }) {
  return (
    <>
      <IlloSteps eyebrow="How it works" title="From empty to full house" steps={[[ListIllo, "List", "Add your property for rent or sale."], [LeadsIllo, "Fill", "Enquiries flow into your lead pipeline."], [ManageIllo, "Manage", "Rent, repairs and residents in one place."]]} />
      <OwnerStats />
      <OwnerBento />
      <ProfitBreakdown />
      <FeatureTabs />

      <section className="mx-auto max-w-6xl space-y-6 px-6 pb-24">
        {features.map((f, i) => (
          <Reveal key={f.t} className={`grid items-center gap-10 rounded-[2.5rem] p-6 md:grid-cols-2 md:p-12 ${f.bg}`}>
            <div className={i % 2 ? "md:order-2" : ""}>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{f.eyebrow}</p>
              <h3 className="mt-4 text-3xl font-bold md:text-4xl">{f.t}</h3>
              <p className="mt-3 max-w-sm text-muted-foreground">{f.d}</p>
              <Link to="/platform" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">Learn more <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <f.Mock />
          </Reveal>
        ))}
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 md:grid-cols-2">
        <div>
          <SectionHead eyebrow="Estimate" title="What could your property earn?" />
          <img src={images.p4} alt="Rooftop amenity deck" loading="lazy" className="mt-8 h-56 w-full rounded-3xl object-cover" />
        </div>
        <Estimator />
      </section>

      <OwnerCompare />
      <OwnerTypes />

      <Voices items={[["We stopped losing enquiries in spreadsheets.", "Farhan M.", "Owner, Pune"], ["Checklists save my manager hours weekly.", "Lakshmi V.", "PG owner"], ["98% of rent now arrives on time.", "Rohan D.", "Landlord, Mumbai"]]} />

      <section className="mx-4 mt-24 rounded-[2.5rem] bg-mint px-6 py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-4xl font-bold md:text-6xl">List free. Manage everything.</h2>
          <div className="flex flex-wrap gap-3">
            <Link to="/platform" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">See plans</Link>
            <button type="button" onClick={onSwitch} className="rounded-full bg-card px-6 py-3 text-sm font-medium">See what renters see</button>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- shared ---------------- */

type Illo = (p: { className?: string }) => ReactNode;

function IlloSteps({ eyebrow, title, steps }: { eyebrow: string; title: string; steps: [Illo, string, string][] }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHead eyebrow={eyebrow} title={title} />
      <Reveal className="mt-10 grid gap-4 md:grid-cols-3">
        {steps.map(([I, t, d], i) => (
          <div key={t} className="rounded-3xl bg-card p-6 ring-1 ring-border">
            <I className="w-full" />
            <p className="mt-6 flex items-center gap-3 font-display text-xl font-semibold"><span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs text-primary-foreground">{i + 1}</span>{t}</p>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Voices({ items }: { items: [string, string, string][] }) {
  return (
    <section className="mx-auto max-w-6xl px-6">
      <div className="grid gap-4 md:grid-cols-3">
        {items.map(([q, n, r], i) => (
          <figure key={n} className={`swap rounded-3xl p-8 ${["bg-mint", "bg-cream", "bg-blush"][i]}`}>
            <Quote className="h-6 w-6 text-primary" />
            <blockquote className="mt-6 font-display text-xl leading-snug">{q}</blockquote>
            <figcaption className="mt-6 text-sm"><b>{n}</b> · <span className="text-muted-foreground">{r}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Cta({ title, primary, secondary }: { title: string; primary: { label: string; to: string }; secondary: { label: string; to: string } }) {
  return (
    <section className="mx-4 mt-24 rounded-[2.5rem] bg-mint px-6 py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <h2 className="max-w-2xl text-4xl font-bold md:text-6xl">{title}</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/properties" search={{ listing: primary.to }} className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">{primary.label}</Link>
          <Link to="/properties" search={{ listing: secondary.to }} className="rounded-full bg-card px-6 py-3 text-sm font-medium">{secondary.label}</Link>
        </div>
      </div>
    </section>
  );
}

function FloatChip({ children, className }: { children: ReactNode; className: string }) {
  return <div className={`swap absolute flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-sm font-medium shadow-soft ${className}`}>{children}</div>;
}

