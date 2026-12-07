import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, ArrowRight, KeyRound, Home, ShieldCheck, BadgeCheck, Camera, Scale, FileCheck2, Smartphone, Wallet, Wrench, Bell } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { PropertyCard } from "@/components/site/PropertyCard";
import { images, properties } from "@/data/properties";
import { SectionHead, inr } from "./shared";

const cities = [
  { c: "Bengaluru", n: 214, img: images.hero },
  { c: "Pune", n: 96, img: images.p1 },
  { c: "Mumbai", n: 132, img: images.p4 },
  { c: "Hyderabad", n: 88, img: images.p2 },
  { c: "Goa", n: 41, img: images.p3 },
];

export function SeekerExtras() {
  const recent = [...properties].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3);
  return (
    <>
      {/* Rent or buy */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Reveal className="grid gap-4 md:grid-cols-2">
          {[
            { icon: KeyRound, t: "Rent a home", d: "Flexible leases, PGs with meals and furnished apartments — move in within days.", pts: ["11-month or flexible leases", "Online rent & bills", "Maintenance on demand"], to: "rent", bg: "bg-mint", img: images.p1 },
            { icon: Home, t: "Buy a home", d: "Ready-to-move apartments and villas with clear titles and owner-verified details.", pts: ["RERA registered projects", "Home loan support", "Site visits on your schedule"], to: "sale", bg: "bg-blush", img: images.p3 },
          ].map((x) => (
            <div key={x.t} className={`overflow-hidden rounded-[2rem] ${x.bg}`}>
              <img src={x.img} alt="" loading="lazy" className="h-56 w-full object-cover" />
              <div className="p-8">
                <x.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-6 text-3xl font-bold">{x.t}</h3>
                <p className="mt-3 text-muted-foreground">{x.d}</p>
                <ul className="mt-6 space-y-2 text-sm">{x.pts.map((p) => <li key={p} className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-primary" />{p}</li>)}</ul>
                <Link to="/properties" search={{ listing: x.to }} className="mt-8 inline-flex items-center gap-2 rounded-full bg-card px-5 py-3 text-sm font-medium">Browse <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Cities */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <SectionHead eyebrow="Explore" title="Popular cities" text="Homes across 14 cities, with the most choice where people move most." />
        <Reveal className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
          {cities.map((c) => (
            <Link key={c.c} to="/properties" search={{ q: c.c }} className="group relative h-64 overflow-hidden rounded-3xl">
              <img src={c.img} alt={c.c} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-ink/70 to-transparent" />
              <div className="absolute bottom-4 left-4 text-ink-foreground">
                <p className="font-display text-lg font-semibold">{c.c}</p>
                <p className="flex items-center gap-1 text-xs opacity-80"><MapPin className="h-3 w-3" />{c.n} homes</p>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* Calculators */}
      <section className="mx-4 rounded-[2.5rem] bg-mint px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHead eyebrow="Plan ahead" title="Know your numbers before you visit" />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <EmiCalculator />
            <Affordability />
          </div>
        </div>
      </section>

      {/* Recently added */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHead eyebrow="Just listed" title="Recently added" />
        <Reveal className="mt-10 grid gap-6 md:grid-cols-3">{recent.map((p) => <PropertyCard key={p.id} p={p} />)}</Reveal>
      </section>

      {/* Trust */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <SectionHead eyebrow="Why Urban" title="Every listing checked before you see it" />
        <Reveal className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-4">
          {[[ShieldCheck, "Owner verified", "Ownership documents checked for every property."], [Camera, "Real photos", "Shot on site — no stock images, no surprises."], [Scale, "Fair pricing", "Compared with similar homes in the area."], [FileCheck2, "Digital paperwork", "Agreements and KYC done online, securely."]].map(([I, t, d]) => {
            const Icon = I as typeof ShieldCheck;
            return <div key={t as string} className="bg-background p-8"><Icon className="h-6 w-6 text-primary" /><p className="mt-10 font-display text-lg font-semibold">{t as string}</p><p className="mt-2 text-sm text-muted-foreground">{d as string}</p></div>;
          })}
        </Reveal>
      </section>

      {/* App preview */}
      <section className="mx-4 rounded-[2.5rem] bg-blush px-6 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <SectionHead eyebrow="Your pocket portal" title="Rent, issues and notices on your phone" text="Get reminders before rent is due, raise an issue with a photo, and book the gym in two taps." />
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="flex items-center gap-2 rounded-full bg-card px-5 py-3 text-sm font-medium"><Smartphone className="h-4 w-4" />Works on any phone</span>
            </div>
          </div>
          <div className="mx-auto w-72 rounded-[2.5rem] bg-ink p-3 shadow-soft">
            <div className="space-y-3 rounded-[2rem] bg-background p-5">
              <p className="text-xs text-muted-foreground">Good evening, Ananya</p>
              <div className="rounded-2xl bg-primary p-4 text-primary-foreground"><p className="text-xs opacity-80">Rent due in 5 days</p><p className="font-display text-2xl font-bold">₹42,000</p></div>
              {[[Wallet, "Electricity bill", "₹1,840"], [Wrench, "Leaking tap", "In progress"], [Bell, "Water shutdown Sat", "Notice"]].map(([I, t, v]) => {
                const Icon = I as typeof Wallet;
                return <div key={t as string} className="flex items-center gap-3 rounded-2xl bg-secondary p-3 text-sm"><Icon className="h-4 w-4 text-primary" /><span className="flex-1">{t as string}</span><span className="text-xs text-muted-foreground">{v as string}</span></div>;
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Range({ label, value, min, max, step, onChange, fmt }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; fmt: (v: number) => string }) {
  return (
    <label className="block">
      <span className="flex justify-between text-sm"><span>{label}</span><span className="font-semibold">{fmt(value)}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 w-full accent-[var(--primary)]" />
    </label>
  );
}

function EmiCalculator() {
  const [amt, setAmt] = useState(8000000);
  const [rate, setRate] = useState(8.5);
  const [yrs, setYrs] = useState(20);
  const r = rate / 1200, n = yrs * 12;
  const emi = (amt * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  return (
    <div className="rounded-3xl bg-card p-8">
      <p className="font-display text-xl font-semibold">Home loan EMI</p>
      <div className="mt-6 space-y-5">
        <Range label="Loan amount" value={amt} min={1000000} max={30000000} step={100000} onChange={setAmt} fmt={inr} />
        <Range label="Interest rate" value={rate} min={6} max={12} step={0.1} onChange={setRate} fmt={(v) => `${v.toFixed(1)}%`} />
        <Range label="Tenure" value={yrs} min={5} max={30} step={1} onChange={setYrs} fmt={(v) => `${v} yrs`} />
      </div>
      <div className="mt-8 rounded-2xl bg-mint p-5"><p className="text-sm text-muted-foreground">Monthly EMI</p><p className="font-display text-3xl font-bold text-primary">{inr(emi)}</p></div>
    </div>
  );
}

function Affordability() {
  const [income, setIncome] = useState(150000);
  const rent = income * 0.3;
  return (
    <div className="rounded-3xl bg-card p-8">
      <p className="font-display text-xl font-semibold">How much rent can I afford?</p>
      <div className="mt-6"><Range label="Monthly take-home" value={income} min={20000} max={600000} step={5000} onChange={setIncome} fmt={inr} /></div>
      <div className="mt-8 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-mint p-5"><p className="text-sm text-muted-foreground">Comfortable rent</p><p className="font-display text-2xl font-bold text-primary">{inr(rent)}</p></div>
        <div className="rounded-2xl bg-blush p-5"><p className="text-sm text-muted-foreground">Deposit (≈2 months)</p><p className="font-display text-2xl font-bold">{inr(rent * 2)}</p></div>
      </div>
      <Link to="/properties" search={{ listing: "rent" }} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">See homes in budget <ArrowRight className="h-4 w-4" /></Link>
    </div>
  );
}
