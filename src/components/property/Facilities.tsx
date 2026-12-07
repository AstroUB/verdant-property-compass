import { useState } from "react";
import {
  Dumbbell, Waves, Car, ShieldCheck, Wifi, Zap, Droplets, Trees, Baby, Utensils, WashingMachine, Cctv, Flame, ArrowUpDown,
  Sun, Wind, Sofa, Refrigerator, Tv, BookOpen, PawPrint, Bike, Clock, Check, ChevronDown, FileText, KeyRound, Ban, Sparkles,
} from "lucide-react";
import type { Property } from "@/data/properties";
import { images } from "@/data/properties";
import { Reveal } from "@/components/site/Reveal";

type F = { Icon: typeof Dumbbell; n: string; d: string };
const groups: { k: string; items: F[] }[] = [
  { k: "Lifestyle", items: [
    { Icon: Dumbbell, n: "Fitness centre", d: "Cardio & weights, 6 AM – 10 PM" },
    { Icon: Waves, n: "Swimming pool", d: "Temperature-controlled, kids' lane" },
    { Icon: Trees, n: "Landscaped garden", d: "Walking track & seating" },
    { Icon: Baby, n: "Kids' play area", d: "Soft-floor, shaded" },
    { Icon: BookOpen, n: "Library & co-work", d: "Quiet desks, high-speed Wi-Fi" },
    { Icon: Bike, n: "Cycle stand", d: "Covered, 40 bays" },
  ] },
  { k: "Safety", items: [
    { Icon: ShieldCheck, n: "24×7 security", d: "Trained guards at every gate" },
    { Icon: Cctv, n: "CCTV coverage", d: "Lobbies, lifts, parking" },
    { Icon: KeyRound, n: "Smart access", d: "App-based visitor entry" },
    { Icon: Flame, n: "Fire safety", d: "Sprinklers & alarms on each floor" },
  ] },
  { k: "Utilities", items: [
    { Icon: Zap, n: "100% power backup", d: "Lifts, common areas & flats" },
    { Icon: Droplets, n: "24×7 water", d: "RO + borewell supply" },
    { Icon: Wifi, n: "Fibre internet", d: "Up to 1 Gbps, pre-wired" },
    { Icon: ArrowUpDown, n: "High-speed lifts", d: "2 per tower, incl. service lift" },
    { Icon: Car, n: "Covered parking", d: "1 reserved slot per flat" },
    { Icon: WashingMachine, n: "Laundry room", d: "Coin-free, app booking" },
  ] },
  { k: "In your home", items: [
    { Icon: Sofa, n: "Modular furniture", d: "Wardrobes, bed, sofa" },
    { Icon: Refrigerator, n: "Appliances", d: "Fridge, washing machine, RO" },
    { Icon: Wind, n: "Air conditioning", d: "Split AC in bedrooms" },
    { Icon: Utensils, n: "Fitted kitchen", d: "Chimney, hob, granite top" },
    { Icon: Tv, n: "TV & DTH point", d: "Living room ready" },
    { Icon: Sun, n: "Natural light", d: "Large windows, cross ventilation" },
  ] },
];

export function FacilitiesSection({ p }: { p: Property }) {
  const [g, setG] = useState(0);
  const cur = groups[g] ?? groups[0]!;
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Facilities</p>
      <h2 className="mt-2 text-3xl font-bold">Everything you get at {p.name}</h2>
      <p className="mt-2 max-w-xl text-muted-foreground">{groups.reduce((n, x) => n + x.items.length, 0)}+ facilities included in your rent — no hidden charges for common amenities.</p>

      <Reveal className="mt-6 grid gap-3 md:grid-cols-3">
        {[[images.p4, "Rooftop deck", "Sunset lounge & BBQ"], [images.p3, "Resort pool", "Open 6 AM – 9 PM"], [images.p2, "Green courtyard", "1.2 acres of open space"]].map(([src, t, d]) => (
          <figure key={t} className="relative h-56 overflow-hidden rounded-3xl">
            <img src={src} alt={t} loading="lazy" className="h-full w-full object-cover" />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-card/90 p-3 backdrop-blur"><p className="text-sm font-bold">{t}</p><p className="text-xs text-muted-foreground">{d}</p></figcaption>
          </figure>
        ))}
      </Reveal>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
        {groups.map((x, i) => (
          <button key={x.k} type="button" onClick={() => setG(i)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium ${i === g ? "bg-primary text-primary-foreground" : "bg-mint"}`}>{x.k} <span className="opacity-70">· {x.items.length}</span></button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {cur.items.map(({ Icon, n, d }) => (
          <div key={n} className="flex items-start gap-4 rounded-3xl bg-card p-5 ring-1 ring-border">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mint"><Icon className="h-6 w-6 text-primary" /></span>
            <div className="min-w-0"><p className="font-semibold">{n}</p><p className="text-sm text-muted-foreground">{d}</p></div>
          </div>
        ))}
      </div>

      <h3 className="mt-10 text-lg font-semibold">Listed by the owner</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {p.amenities.map((a) => <li key={a} className="flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm"><Check className="h-4 w-4 text-primary" />{a}</li>)}
      </ul>

      <div className="mt-8 grid gap-3 rounded-3xl bg-ink p-6 text-ink-foreground sm:grid-cols-3">
        {[[Clock, "Gym & pool", "6 AM – 10 PM daily"], [Sparkles, "Housekeeping", "Common areas twice daily"], [PawPrint, "Pet friendly", "Pet park on ground floor"]].map(([I, t, d]) => {
          const Ic = I as typeof Clock;
          return <div key={t as string} className="flex items-start gap-3"><Ic className="h-5 w-5 shrink-0" /><div><p className="font-semibold">{t as string}</p><p className="text-sm opacity-70">{d as string}</p></div></div>;
        })}
      </div>
    </div>
  );
}

export function FloorPlan({ p }: { p: Property }) {
  return (
    <div>
      <h2 className="text-2xl font-bold">Floor plan & specifications</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-5">
        <div className="rounded-3xl bg-cream p-5 md:col-span-3">
          <svg viewBox="0 0 400 260" className="h-auto w-full" aria-label="Floor plan">
            <g fill="none" stroke="currentColor" strokeWidth="3" className="text-primary">
              <rect x="10" y="10" width="380" height="240" rx="8" />
              <line x1="170" y1="10" x2="170" y2="250" /><line x1="10" y1="140" x2="170" y2="140" />
              <line x1="170" y1="160" x2="390" y2="160" /><line x1="290" y1="10" x2="290" y2="160" />
            </g>
            <g className="fill-foreground text-[13px]" fontFamily="DM Sans">
              <text x="40" y="75">Bedroom 1</text><text x="50" y="92" className="fill-muted-foreground text-[11px]">12′ × 11′</text>
              <text x="40" y="200">Bedroom 2</text><text x="50" y="217" className="fill-muted-foreground text-[11px]">11′ × 10′</text>
              <text x="200" y="85">Living</text><text x="196" y="102" className="fill-muted-foreground text-[11px]">16′ × 13′</text>
              <text x="310" y="85">Kitchen</text><text x="240" y="210">Balcony · Bath</text>
            </g>
          </svg>
        </div>
        <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-3xl bg-border text-sm md:col-span-2">
          {[["Carpet area", `${p.area} ft²`], ["Super built-up", `${Math.round(p.area * 1.3)} ft²`], ["Flooring", "Vitrified tiles"], ["Doors", "Teak wood main"], ["Windows", "UPVC, mosquito mesh"], ["Kitchen", "Granite platform"], ["Bathrooms", "Jaquar fittings"], ["Electrical", "Modular switches"]].map(([k, v]) => (
            <div key={k} className="bg-card p-4"><dt className="text-xs text-muted-foreground">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function Included({ p }: { p: Property }) {
  return (
    <div>
      <h2 className="text-2xl font-bold">What's included & move-in</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-mint p-6">
          <p className="font-semibold">Included in {p.listing === "sale" ? "the price" : "your rent"}</p>
          <ul className="mt-3 space-y-2 text-sm">{["Common area maintenance", "Security & housekeeping", "Gym, pool & clubhouse access", "Tenant portal & 24×7 helpdesk", "Annual deep cleaning"].map((t) => <li key={t} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-primary" />{t}</li>)}</ul>
        </div>
        <div className="rounded-3xl bg-blush p-6">
          <p className="font-semibold">Paid separately</p>
          <ul className="mt-3 space-y-2 text-sm">{["Electricity (prepaid meter)", "Cooking gas (piped)", "Internet plan of your choice", "Parking for a second vehicle"].map((t) => <li key={t} className="flex gap-2"><Ban className="h-4 w-4 shrink-0" />{t}</li>)}</ul>
        </div>
      </div>
      <ol className="mt-6 grid gap-3 sm:grid-cols-4">
        {[["Visit", "Book a slot online"], ["Verify", "KYC in 10 minutes"], ["Sign", "E-sign the agreement"], ["Move in", "Keys on your date"]].map(([t, d], i) => (
          <li key={t} className="rounded-3xl bg-card p-5 ring-1 ring-border"><span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span><p className="mt-3 font-semibold">{t}</p><p className="text-sm text-muted-foreground">{d}</p></li>
        ))}
      </ol>
      <div className="mt-6 flex items-center gap-3 rounded-3xl bg-card p-5 ring-1 ring-border"><FileText className="h-5 w-5 shrink-0 text-primary" /><p className="text-sm">Documents needed: ID proof, PAN, employer/college letter and 2 photos.</p></div>
    </div>
  );
}

const faqs = [
  ["Is the deposit refundable?", "Yes. It is returned within 7 days of move-out after a joint inspection, minus any damages."],
  ["Can I visit before booking?", "Yes — pick an in-person or video tour slot from the panel on the right."],
  ["What is the minimum lease?", "11 months for flats; PGs allow 3 months. Early exit needs 30 days' notice."],
  ["How do I raise a repair?", "Raise a ticket with photos in the tenant portal. Most are fixed within 48 hours."],
];
export function PropertyFaq() {
  const [o, setO] = useState(0);
  return (
    <div>
      <h2 className="text-2xl font-bold">Common questions</h2>
      <div className="mt-4 space-y-2">
        {faqs.map(([q, a], i) => (
          <div key={q} className="rounded-2xl bg-card ring-1 ring-border">
            <button type="button" onClick={() => setO(o === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-4 text-left font-medium">{q}<ChevronDown className={`h-4 w-4 shrink-0 transition ${o === i ? "rotate-180" : ""}`} /></button>
            {o === i && <p className="px-4 pb-4 text-sm text-muted-foreground">{a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
