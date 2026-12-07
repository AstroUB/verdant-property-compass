import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, LayoutGrid, Users, Wallet, ClipboardList, Megaphone, BarChart3, Home, ShieldCheck, Lock, Server } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { DashboardMock, LeadsMock, ListingMock, NoticeMock, RentMock, TasksMock } from "@/components/home/Mocks";

export const Route = createFileRoute("/platform")({
  head: () => ({
    meta: [
      { title: "Platform for owners — Urban Real Estate" },
      { name: "description", content: "List, fill and run your properties: listings, leads, rent, tasks, notices and analytics in one dashboard." },
      { property: "og:title", content: "The Urban platform for property owners" },
      { property: "og:description", content: "One dashboard for listings, leads, rent, maintenance and residents." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Platform,
});

const modules = [
  { id: "listings", icon: LayoutGrid, t: "Listings", d: "Create listings with photos and unit types, then publish, schedule, feature or archive.", pts: ["Scheduled publishing", "Rent or sale", "View counts per listing"], Mock: ListingMock },
  { id: "leads", icon: Users, t: "Leads", d: "Every enquiry lands in a visual pipeline with a full timeline of calls, emails and notes.", pts: ["New → Converted pipeline", "Internal notes", "Convert to tenant"], Mock: LeadsMock },
  { id: "rent", icon: Wallet, t: "Rent & bills", d: "Automatic invoices and reminders for rent, electricity and water, with full history.", pts: ["Reminders before due date", "Online payments", "Receipts"], Mock: RentMock },
  { id: "tasks", icon: ClipboardList, t: "Tasks", d: "Assign inspections, meter readings and repairs with checklists your managers tick off.", pts: ["Checklists", "Status reports", "Schedules"], Mock: TasksMock },
  { id: "notices", icon: Megaphone, t: "Notices & amenities", d: "Announce to every resident by email or SMS, and run the amenity booking calendar.", pts: ["Email & SMS", "Open / close amenities", "Advance bookings"], Mock: NoticeMock },
  { id: "analytics", icon: BarChart3, t: "Analytics", d: "Property views, enquiry sources, occupancy and collections at a glance.", pts: ["Views & conversions", "Occupancy", "Collections"], Mock: DashboardMock },
];

const plans = [
  { n: "Starter", p: "Free", d: "One home or flat.", f: ["1 listing", "Lead inbox", "View stats"], hi: false },
  { n: "Growth", p: "₹499", unit: "/unit/mo", d: "Landlords with a few properties.", f: ["Unlimited listings", "Lead pipeline", "Rent collection", "Tenant portal", "Maintenance"], hi: true },
  { n: "Portfolio", p: "Custom", d: "Buildings, PGs and teams.", f: ["Everything in Growth", "Managers & admins", "Tasks & inspections", "SMS announcements"], hi: false },
];

function Platform() {
  const [active, setActive] = useState("listings");
  const m = modules.find((x) => x.id === active) ?? modules[0]!;
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pt-36 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Platform</p>
          <h1 className="mt-4 text-5xl font-bold leading-[0.95] md:text-7xl">Run every property from one place.</h1>
          <p className="mt-6 text-lg text-muted-foreground">Built for owners, property admins and managers — with a portal your tenants will actually use.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground">Start free</Link>
            <a href="#pricing" className="rounded-full bg-secondary px-6 py-3.5 text-sm font-medium">See pricing</a>
          </div>
        </div>
        <DashboardMock />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-4xl font-bold md:text-5xl">Six modules, one login</h2>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {modules.map((x) => (
            <button key={x.id} type="button" onClick={() => setActive(x.id)} className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium ${active === x.id ? "bg-primary text-primary-foreground" : "bg-secondary"}`}><x.icon className="h-4 w-4" />{x.t}</button>
          ))}
        </div>
        <div key={m.id} className="mt-8 grid gap-10 rounded-[2.5rem] bg-mint p-6 md:grid-cols-2 md:items-center md:p-12">
          <div>
            <m.icon className="h-8 w-8 text-primary" />
            <h3 className="mt-6 text-3xl font-bold">{m.t}</h3>
            <p className="mt-3 text-muted-foreground">{m.d}</p>
            <ul className="mt-6 space-y-2 text-sm">{m.pts.map((p) => <li key={p} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{p}</li>)}</ul>
          </div>
          <m.Mock />
        </div>
      </section>

      <section className="mx-4 rounded-[2.5rem] bg-cream px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold md:text-5xl">A seat for every role</h2>
          <Reveal className="mt-10 grid gap-4 md:grid-cols-4">
            {[[Home, "Owner", "Portfolio view, revenue and team."], [BarChart3, "Property admin", "Listings, leads, notices and analytics."], [ClipboardList, "Manager", "Tasks, schedules and amenity calendar."], [Users, "Tenant", "Rent, bills, issues and bookings."]].map(([I, t, d]) => {
              const Icon = I as typeof Home;
              return <div key={t as string} className="rounded-3xl bg-card p-6"><Icon className="h-6 w-6 text-primary" /><p className="mt-8 font-display text-xl font-semibold">{t as string}</p><p className="mt-2 text-sm text-muted-foreground">{d as string}</p></div>;
            })}
          </Reveal>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
        <h2 className="text-4xl font-bold md:text-5xl">Free to list. Pay as you grow.</h2>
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
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[[ShieldCheck, "Role-based access"], [Lock, "Encrypted documents"], [Server, "Daily backups"]].map(([I, t]) => { const Icon = I as typeof Lock; return <div key={t as string} className="flex items-center gap-3 rounded-2xl bg-secondary p-4 text-sm font-medium"><Icon className="h-5 w-5 text-primary" />{t as string}</div>; })}
        </div>
      </section>
    </>
  );
}
