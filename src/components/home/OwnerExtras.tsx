import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, X, Mail, MessageSquare, Bell, ShieldCheck, Lock, Server, CalendarClock, Archive, Send, Star } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { images } from "@/data/properties";
import { SectionHead, inr } from "./shared";

const plans = [
  { n: "Starter", p: "Free", d: "For a single home or flat.", f: ["1 listing (rent or sale)", "Lead inbox", "Basic view stats"], hi: false },
  { n: "Growth", p: "₹499", unit: "/unit/mo", d: "For landlords with a few properties.", f: ["Unlimited listings", "Full lead pipeline", "Rent collection & reminders", "Tenant portal", "Maintenance tickets"], hi: true },
  { n: "Portfolio", p: "Custom", d: "For buildings, PGs and teams.", f: ["Everything in Growth", "Managers & admins", "Tasks & inspections", "Announcements by SMS", "Priority support"], hi: false },
];

export function OwnerExtras() {
  return (
    <>
      {/* Rent estimator */}
      <section className="mx-4 rounded-[2.5rem] bg-mint px-6 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <SectionHead eyebrow="Estimate" title="What could your property earn?" text="A quick estimate based on similar homes listed on Urban. Your manager confirms the final price." />
          <Estimator />
        </div>
      </section>

      {/* Before / after */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHead eyebrow="The difference" title="Spreadsheets and chats, or one platform" />
        <Reveal className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-secondary p-8">
            <p className="font-display text-xl font-semibold text-muted-foreground">Before</p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Enquiries lost across WhatsApp and calls", "Chasing rent every month", "Repairs tracked on paper", "No idea which listing performs", "Notices sent one by one"].map((x) => <li key={x} className="flex gap-3"><X className="h-4 w-4 shrink-0 text-destructive" />{x}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl bg-primary p-8 text-primary-foreground">
            <p className="font-display text-xl font-semibold">With Urban</p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Every lead in one pipeline with a timeline", "Automatic invoices and reminders", "Tasks with checklists and status", "Views and enquiries per property", "One announcement to every resident"].map((x) => <li key={x} className="flex gap-3"><Check className="h-4 w-4 shrink-0" />{x}</li>)}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Publishing */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 md:grid-cols-2">
        <img src={images.hero} alt="Residential building" loading="lazy" className="h-[460px] w-full rounded-[2rem] object-cover" />
        <div>
          <SectionHead eyebrow="Publishing" title="You decide when a listing goes live" />
          <div className="mt-8 space-y-3">
            {[[Send, "Publish now", "Live in minutes after a quick review."], [CalendarClock, "Schedule", "Pick a date — perfect for new launches."], [Archive, "Unpublish or archive", "Pause anytime and keep the full history."], [Star, "Feature", "Pin your listing to the top of search."]].map(([I, t, d]) => {
              const Icon = I as typeof Send;
              return <div key={t as string} className="flex gap-4 rounded-2xl bg-cream p-5"><Icon className="h-5 w-5 shrink-0 text-primary" /><div><p className="font-semibold">{t as string}</p><p className="text-sm text-muted-foreground">{d as string}</p></div></div>;
            })}
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section className="mx-4 rounded-[2.5rem] bg-blush px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHead eyebrow="Stay informed" title="The right people hear about it, automatically" />
          <Reveal className="mt-10 grid gap-4 md:grid-cols-5">
            {[["New lead", "Manager + admin", Mail], ["Status changed", "Manager (in-app)", Bell], ["Viewing scheduled", "Lead + manager", Mail], ["Lead qualified", "Lead", MessageSquare], ["Converted", "Lead", Mail]].map(([t, w, I]) => {
              const Icon = I as typeof Mail;
              return <div key={t as string} className="rounded-3xl bg-card p-6"><Icon className="h-5 w-5 text-primary" /><p className="mt-8 font-display font-semibold">{t as string}</p><p className="mt-1 text-xs text-muted-foreground">{w as string}</p></div>;
            })}
          </Reveal>
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHead eyebrow="Pricing" title="Free to list. Pay as you grow." />
        <Reveal className="mt-10 grid gap-4 md:grid-cols-3">
          {plans.map((p) => (
            <div key={p.n} className={`flex flex-col rounded-3xl p-8 ${p.hi ? "bg-primary text-primary-foreground shadow-soft" : "bg-card ring-1 ring-border"}`}>
              <p className="font-display text-lg font-semibold">{p.n}</p>
              <p className="mt-6 font-display text-4xl font-bold">{p.p}<span className="text-sm font-normal opacity-70">{p.unit ?? ""}</span></p>
              <p className={`mt-2 text-sm ${p.hi ? "opacity-80" : "text-muted-foreground"}`}>{p.d}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm">{p.f.map((f) => <li key={f} className="flex gap-2"><Check className="h-4 w-4 shrink-0" />{f}</li>)}</ul>
              <Link to="/contact" className={`mt-8 rounded-full px-5 py-3 text-center text-sm font-medium ${p.hi ? "bg-primary-foreground text-primary" : "bg-secondary"}`}>Get started</Link>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Security */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Reveal className="grid gap-4 md:grid-cols-3">
          {[[ShieldCheck, "Role-based access", "Owners, admins, managers and tenants only see what they should."], [Lock, "Private documents", "Tenant IDs and agreements are stored encrypted."], [Server, "Always backed up", "Daily backups so your records are never lost."]].map(([I, t, d]) => {
            const Icon = I as typeof Lock;
            return <div key={t as string} className="rounded-3xl bg-cream p-8"><Icon className="h-6 w-6 text-primary" /><p className="mt-8 font-display text-lg font-semibold">{t as string}</p><p className="mt-2 text-sm text-muted-foreground">{d as string}</p></div>;
          })}
        </Reveal>
      </section>
    </>
  );
}

function Estimator() {
  const [type, setType] = useState<"Apartment" | "PG" | "Villa">("Apartment");
  const [units, setUnits] = useState(4);
  const base = { Apartment: 32000, PG: 13000, Villa: 150000 }[type];
  const monthly = base * units * 0.94;
  return (
    <div className="rounded-3xl bg-card p-8 shadow-soft">
      <div className="flex flex-wrap gap-2">
        {(["Apartment", "PG", "Villa"] as const).map((t) => (
          <button key={t} type="button" onClick={() => setType(t)} className={`rounded-full px-4 py-2 text-sm font-medium ${type === t ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{t}</button>
        ))}
      </div>
      <label className="mt-6 block">
        <span className="flex justify-between text-sm"><span>{type === "PG" ? "Beds" : "Units"}</span><span className="font-semibold">{units}</span></span>
        <input type="range" min={1} max={type === "PG" ? 150 : 60} value={units} onChange={(e) => setUnits(Number(e.target.value))} className="mt-2 w-full accent-[var(--primary)]" />
      </label>
      <div className="mt-8 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-mint p-5"><p className="text-sm text-muted-foreground">Est. monthly</p><p className="font-display text-2xl font-bold text-primary">{inr(monthly)}</p></div>
        <div className="rounded-2xl bg-blush p-5"><p className="text-sm text-muted-foreground">Est. yearly</p><p className="font-display text-2xl font-bold">{inr(monthly * 12)}</p></div>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Assumes 94% occupancy.</p>
    </div>
  );
}
