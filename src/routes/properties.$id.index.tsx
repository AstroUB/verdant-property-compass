import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  BedDouble, Bath, Maximize, MapPin, Eye, Building2, CalendarDays, Star, Heart, Share2, Sofa, Compass, Layers, Hammer,
  Train, HeartPulse, GraduationCap, ShoppingBag, Briefcase, ShieldCheck, MessageSquare, Phone, Images, Clock, Copy, Check, ChevronLeft, ChevronRight, X,
} from "lucide-react";
import { formatPrice, getProperty, properties, type Property } from "@/data/properties";
import { PropertyCard } from "@/components/site/PropertyCard";
import { MapIllo } from "@/components/site/Illustrations";
import { Reveal } from "@/components/site/Reveal";
import { UnitPhotos } from "@/components/property/UnitPhotos";
import { FacilitiesSection, FloorPlan, Included, PropertyFaq } from "@/components/property/Facilities";

export const Route = createFileRoute("/properties/$id/")({
  loader: ({ params }) => {
    const p = getProperty(params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name}, ${loaderData.locality} — Urban Real Estate` },
          { name: "description", content: loaderData.summary },
          { property: "og:title", content: `${loaderData.name} — Urban Real Estate` },
          { property: "og:description", content: loaderData.summary },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Property — Urban Real Estate" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 pt-40 text-center">
      <h1 className="text-4xl font-bold">Property not found</h1>
      <Link to="/properties" className="mt-6 inline-block text-primary">Back to properties</Link>
    </div>
  ),
  errorComponent: () => <div className="pt-40 text-center">Could not load this property.</div>,
  component: Detail,
});

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const nearIcon: Record<string, typeof Train> = { Transit: Train, Health: HeartPulse, Education: GraduationCap, "Daily needs": ShoppingBag, Work: Briefcase };
const tabs = [["overview", "Overview"], ["units", "Units & pricing"], ["rooms", "Photos"], ["amenities", "Facilities"], ["plan", "Floor plan"], ["location", "Location"], ["reviews", "Reviews"]] as const;

const reviews = [
  { n: "Rahul M.", d: "Oct 2026", r: 5, t: "Very well maintained. The manager responds fast and the portal makes paying rent easy." },
  { n: "Pooja S.", d: "Sep 2026", r: 5, t: "Exactly like the photos. Quiet, clean and great amenities for the price." },
  { n: "Dev A.", d: "Aug 2026", r: 4, t: "Great location. Parking can get tight on weekends, otherwise perfect." },
];

function Detail() {
  const p = Route.useLoaderData();
  const [saved, setSaved] = useState(false);
  const similar = properties.filter((x) => x.id !== p.id && (x.type === p.type || x.city === p.city)).slice(0, 3);
  const g = [...p.gallery, ...p.gallery].slice(0, 5);
  const saveRef = useRef<HTMLButtonElement>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [viewer, setViewer] = useState<number | null>(null);
  const [hoverNear, setHoverNear] = useState<number | null>(null);
  const toggleSave = () => {
    const next = !saved;
    setSaved(next);
    if (saveRef.current) gsap.fromTo(saveRef.current, { scale: 0.85 }, { scale: 1, duration: 0.35, ease: "back.out(3)" });
    toast.success(next ? "Property added to your favourites" : "Removed from your favourites", { duration: 2000 });
  };
  // Spread nearby places around the property pin so each one has a spot on the map.
  const nearPins = p.nearby.map((n, i) => {
    const a = (i / Math.max(p.nearby.length, 1)) * Math.PI * 2 + 0.6;
    const d = 14 + (i % 2) * 6;
    return { id: `near-${i}`, x: Math.min(90, Math.max(10, p.pos.x + Math.cos(a) * d)), y: Math.min(90, Math.max(14, p.pos.y + Math.sin(a) * d)), label: n.name.split(" ").slice(0, 2).join(" ") };
  });
  const focus = hoverNear !== null ? nearPins[hoverNear] : undefined;
  const fx = focus?.x ?? p.pos.x;
  const fy = focus?.y ?? p.pos.y;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 sm:px-6">
      <nav className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link>/<Link to="/properties" className="hover:text-foreground">Properties</Link>/<span className="truncate text-foreground">{p.name}</span>
      </nav>

      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-mint px-3 py-1 font-medium text-primary">{p.listing === "sale" ? "For sale" : "For rent"} · {p.type}</span>
            {p.tags.map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 font-medium">{t}</span>)}
          </div>
          <h1 className="mt-3 text-4xl font-bold md:text-6xl">{p.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{p.locality}, {p.city}</span>
            <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-primary text-primary" /><b className="text-foreground">{p.rating}</b> · {p.reviews} reviews</span>
            <span className="flex items-center gap-1"><Eye className="h-4 w-4" />{p.views.toLocaleString("en-IN")} views</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setShareOpen(true)} className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:bg-mint"><Share2 className="h-4 w-4" />Share</button>
          <button ref={saveRef} type="button" onClick={toggleSave} className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium"><Heart className={`h-4 w-4 ${saved ? "fill-primary text-primary" : ""}`} />{saved ? "Saved" : "Save"}</button>
        </div>
      </div>

      {/* Bento gallery */}
      <section className="relative mt-6 grid h-[300px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-[2rem] md:h-[480px]">
        {g.map((src, i) => (
          <button key={i} type="button" aria-label={`Open photo ${i + 1}`} onClick={() => setViewer(i % p.gallery.length)} className={`group relative h-full w-full cursor-pointer overflow-hidden ${i === 0 ? "col-span-4 row-span-2 md:col-span-2" : "hidden md:block"}`}>
            <img src={src} alt={`${p.name} photo ${i + 1}`} loading={i ? "lazy" : "eager"} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            <span aria-hidden className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/20" />
          </button>
        ))}
        <button type="button" onClick={() => setViewer(0)} className="absolute bottom-4 right-4 flex cursor-pointer items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium shadow-soft transition-transform hover:-translate-y-0.5"><Images className="h-4 w-4" />{p.gallery.length} photos</button>
      </section>

      <ImageViewer images={p.gallery} name={p.name} index={viewer} onIndex={setViewer} />
      <ShareDialog open={shareOpen} onOpenChange={setShareOpen} name={p.name} />

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="min-w-0 space-y-14">
          <SubNav hasRooms={p.type === "Building" || p.type === "PG"} />
          <section id="overview" className="-mt-6 scroll-mt-44">
            <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-border sm:grid-cols-4">
              {([[BedDouble, `${p.beds}`, "Bedrooms"], [Bath, `${p.baths}`, "Bathrooms"], [Maximize, `${p.area} ft²`, "Carpet area"], [Building2, `${p.available}/${p.units}`, "Units free"], [Sofa, p.furnishing, "Furnishing"], [Layers, p.floor, "Floor"], [Compass, p.facing, "Facing"], [Hammer, `${p.builtYear}`, "Built"]] as const).map(([I, v, l]) => (
                <div key={l} className="bg-card p-5"><I className="h-5 w-5 text-primary" /><p className="mt-3 font-display text-lg font-semibold">{v}</p><p className="text-xs text-muted-foreground">{l}</p></div>
              ))}
            </Reveal>
            <h2 className="mt-10 text-2xl font-bold">About this property</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{p.summary} Managed end to end by Urban — repairs, rent and resident notices all run through the tenant portal, so you always know what's happening in your home.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[[ShieldCheck, "Owner verified", "Documents checked"], [Clock, "Quick move-in", "Ready in 7 days"], [MessageSquare, "Managed", `Replies in ${p.manager.responds}`]].map(([I, t, d]) => {
                const Icon = I as typeof Clock;
                return <div key={t as string} className="flex items-center gap-3 rounded-2xl bg-mint p-4"><Icon className="h-5 w-5 shrink-0 text-primary" /><div><p className="text-sm font-semibold">{t as string}</p><p className="text-xs text-muted-foreground">{d as string}</p></div></div>;
              })}
            </div>
          </section>

          <section id="units" className="scroll-mt-44">
            <h2 className="text-2xl font-bold">Units & pricing</h2>
            <div className="mt-4 overflow-hidden rounded-3xl ring-1 ring-border">
              <table className="w-full text-sm">
                <thead className="bg-secondary text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr><th className="p-4">Type</th><th className="p-4">Area</th><th className="hidden p-4 md:table-cell">Per ft²</th><th className="p-4">Price</th><th className="p-4 text-right">Available</th></tr>
                </thead>
                <tbody>
                  {p.unitTypes.map((u) => (
                    <tr key={u.name} className="border-t bg-card">
                      <td className="p-4 font-medium">{u.name}</td>
                      <td className="p-4 text-muted-foreground">{u.area} ft²</td>
                      <td className="hidden p-4 text-muted-foreground md:table-cell">{inr(Math.round(u.price / u.area))}</td>
                      <td className="p-4 font-semibold text-primary">{p.listing === "sale" ? `₹${(u.price / 10000000).toFixed(2)} Cr` : inr(u.price)}</td>
                      <td className="p-4 text-right"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${u.available ? "bg-mint text-primary" : "bg-secondary text-muted-foreground"}`}>{u.available ? `${u.available} left` : "Full"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <CostBreakdown p={p} />
          </section>

          {(p.type === "Building" || p.type === "PG") && <section id="rooms" className="scroll-mt-44"><UnitPhotos p={p} /></section>}

          <section id="amenities" className="scroll-mt-44">
            <FacilitiesSection p={p} />
            <h3 className="mt-10 text-lg font-semibold">House rules</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {p.rules.map((r) => <li key={r} className="rounded-2xl bg-blush px-4 py-3 text-sm">{r}</li>)}
            </ul>
          </section>

          <section id="plan" className="scroll-mt-44"><FloorPlan p={p} /></section>
          <section className="scroll-mt-44"><Included p={p} /></section>

          <section id="location" className="scroll-mt-44">
            <h2 className="text-2xl font-bold">Location</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-5">
              <div className="relative h-72 overflow-hidden rounded-3xl md:col-span-3">
                <div className="h-full w-full transition-transform duration-700 ease-out" style={{ transformOrigin: `${fx}% ${fy}%`, transform: focus ? "scale(1.35)" : "scale(1.1)" }}>
                  <MapIllo className="h-full w-full" active={focus?.id ?? p.id} pins={[{ id: p.id, x: p.pos.x, y: p.pos.y, label: p.locality }, ...(focus ? [focus] : [])]} />
                </div>
                <span className="absolute bottom-3 left-3 rounded-full bg-card px-3 py-1.5 text-xs font-medium shadow-soft">{focus && hoverNear !== null ? `${p.nearby[hoverNear]?.name} · ${p.nearby[hoverNear]?.distance}` : p.name}</span>
              </div>
              <ul className="space-y-2 md:col-span-2" onMouseLeave={() => setHoverNear(null)}>
                {p.nearby.map((n, i) => {
                  const I = nearIcon[n.kind] ?? MapPin;
                  return <li key={n.name} tabIndex={0} onMouseEnter={() => setHoverNear(i)} onFocus={() => setHoverNear(i)} onBlur={() => setHoverNear(null)} onClick={() => setHoverNear(hoverNear === i ? null : i)} className={`flex cursor-pointer items-center gap-3 rounded-2xl p-3 ring-1 outline-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft ${hoverNear === i ? "bg-mint ring-primary/40" : "bg-card ring-border"}`}><span className="grid h-9 w-9 place-items-center rounded-xl bg-cream"><I className="h-4 w-4 text-primary" /></span><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{n.name}</p><p className="text-xs text-muted-foreground">{n.kind}</p></div><span className="text-sm font-semibold">{n.distance}</span></li>;
                })}
              </ul>
            </div>
          </section>

          <section id="reviews" className="scroll-mt-44">
            <h2 className="text-2xl font-bold">Reviews</h2>
            <div className="mt-4 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl bg-mint p-6">
                <p className="font-display text-5xl font-bold">{p.rating}</p>
                <div className="mt-1 flex">{[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}</div>
                <p className="mt-1 text-sm text-muted-foreground">{p.reviews} verified tenant reviews</p>
                <div className="mt-5 space-y-2">
                  {[["Upkeep", 92], ["Management", 96], ["Value", 84], ["Location", 90]].map(([l, v]) => (
                    <div key={l as string} className="text-xs"><div className="flex justify-between"><span>{l as string}</span><span>{((v as number) / 20).toFixed(1)}</span></div><div className="mt-1 h-1.5 rounded-full bg-card"><div className="h-1.5 rounded-full bg-primary" style={{ width: `${v as number}%` }} /></div></div>
                  ))}
                </div>
              </div>
              <div className="space-y-3 md:col-span-2">
                {reviews.map((r) => (
                  <div key={r.n} className="rounded-3xl bg-card p-5 ring-1 ring-border">
                    <div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-blush text-xs font-semibold">{r.n.slice(0, 1)}</span><div className="flex-1"><p className="text-sm font-semibold">{r.n}</p><p className="text-xs text-muted-foreground">{r.d}</p></div><span className="flex items-center gap-1 text-sm"><Star className="h-3.5 w-3.5 fill-primary text-primary" />{r.r}</span></div>
                    <p className="mt-3 text-sm text-muted-foreground">{r.t}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section><PropertyFaq /></section>
        </div>

        <Sidebar p={p} />
      </div>

      {similar.length > 0 && (
        <section className="mt-24">
          <h2 className="text-3xl font-bold">Similar properties</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{similar.map((s) => <PropertyCard key={s.id} p={s} />)}</div>
        </section>
      )}
    </div>
  );
}

function CostBreakdown({ p }: { p: Property }) {
  if (p.listing === "sale") {
    const stamp = p.price * 0.06;
    return (
      <div className="mt-6 rounded-3xl bg-cream p-6">
        <p className="font-semibold">Estimated purchase cost</p>
        {[["Property price", p.price], ["Stamp duty & registration (≈6%)", stamp], ["Maintenance (yearly)", p.maintenance * 12]].map(([l, v]) => <div key={l as string} className="mt-3 flex justify-between text-sm"><span className="text-muted-foreground">{l as string}</span><span>{inr(Math.round(v as number))}</span></div>)}
        <div className="mt-4 flex justify-between border-t pt-4 font-semibold"><span>Total</span><span className="text-primary">{inr(Math.round(p.price + stamp + p.maintenance * 12))}</span></div>
      </div>
    );
  }
  return (
    <div className="mt-6 rounded-3xl bg-cream p-6">
      <p className="font-semibold">Move-in cost</p>
      {[["First month rent", p.price], ["Security deposit (refundable)", p.deposit], ["Maintenance", p.maintenance]].map(([l, v]) => <div key={l as string} className="mt-3 flex justify-between text-sm"><span className="text-muted-foreground">{l as string}</span><span>{inr(v as number)}</span></div>)}
      <div className="mt-4 flex justify-between border-t pt-4 font-semibold"><span>Total to move in</span><span className="text-primary">{inr(p.price + p.deposit + p.maintenance)}</span></div>
    </div>
  );
}

function Sidebar({ p }: { p: Property }) {
  const days = ["Mon 8", "Tue 9", "Wed 10", "Thu 11", "Fri 12", "Sat 13"];
  const [day, setDay] = useState(days[5]);
  const [unit, setUnit] = useState(p.unitTypes[0]?.name ?? "");
  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div data-testid="property-sidebar" className="space-y-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:overscroll-contain lg:pb-2 lg:pr-1 [scrollbar-width:thin]">
        <div className="rounded-3xl bg-card p-6 shadow-soft ring-1 ring-border">
          <p className="text-sm text-muted-foreground">{p.listing === "sale" ? "Price" : "Starting from"}</p>
          <p className="font-display text-4xl font-bold text-primary">{formatPrice(p)}</p>
          <label className="mt-5 block text-xs font-medium uppercase tracking-widest text-muted-foreground">Unit
            <select value={unit} onChange={(e) => setUnit(e.target.value)} className="mt-2 w-full rounded-xl bg-secondary px-3 py-2.5 text-sm normal-case tracking-normal text-foreground">
              {p.unitTypes.map((u) => <option key={u.name}>{u.name}</option>)}
            </select>
          </label>
          <p className="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted-foreground"><CalendarDays className="h-3.5 w-3.5" />Pick a viewing day</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {days.map((d) => <button key={d} type="button" onClick={() => setDay(d)} className={`rounded-xl py-2 text-xs font-medium ${day === d ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{d}</button>)}
          </div>
          <Link to="/properties/$id/inquire" params={{ id: p.id }} className="mt-5 block rounded-full bg-primary px-6 py-3 text-center text-sm font-medium text-primary-foreground">Schedule viewing</Link>
          <Link to="/properties/$id/inquire" params={{ id: p.id }} className="mt-2 block rounded-full bg-secondary px-6 py-3 text-center text-sm font-medium">Send enquiry</Link>
          <p className="mt-4 text-center text-xs text-muted-foreground">No brokerage · Free cancellation</p>
        </div>
        <div className="flex items-center gap-3 rounded-3xl bg-mint p-5">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-card font-display font-semibold">{p.manager.initials}</span>
          <div className="min-w-0 flex-1"><p className="font-semibold">{p.manager.name}</p><p className="text-xs text-muted-foreground">{p.manager.role} · replies {p.manager.responds}</p></div>
          <a href="tel:+918040001234" aria-label="Call manager" className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><Phone className="h-4 w-4" /></a>
        </div>
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="rounded-2xl bg-blush p-4"><p className="font-display text-xl font-bold">{Math.round(p.views / 60)}</p><p className="text-xs text-muted-foreground">enquiries this month</p></div>
          <div className="rounded-2xl bg-cream p-4"><p className="font-display text-xl font-bold">{new Date(p.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</p><p className="text-xs text-muted-foreground">listed on</p></div>
        </div>
      </div>
    </aside>
  );
}

function SubNav({ hasRooms }: { hasRooms: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState<string>("overview");
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (el) setStuck(window.scrollY > 12 && el.getBoundingClientRect().top <= 97);
      let cur = "overview";
      for (const [id] of tabs) {
        const s = document.getElementById(id);
        if (s && s.getBoundingClientRect().top <= 200) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const go = (e: React.MouseEvent, id: string) => {
    const s = document.getElementById(id);
    if (!s) return;
    e.preventDefault();
    gsap.registerPlugin(ScrollToPlugin);
    // GSAP drives the glide so it stays smooth even where the browser's native smooth scrolling is off.
    gsap.to(window, { duration: 0.9, ease: "power3.inOut", scrollTo: { y: s, offsetY: 170, autoKill: true } });
    // No hash update: the router reacts to hash changes by jumping straight to the section.
  };
  return (
    <div
      ref={ref}
      data-testid="property-subnav"
      data-stuck={stuck}
      className={`sticky top-24 z-30 flex gap-1 overflow-x-auto rounded-2xl border bg-card p-1.5 transition-all duration-500 ease-out ${stuck ? "-translate-y-[3px] border-border shadow-[0_12px_32px_-10px_oklch(0.17_0.01_160/0.28),0_2px_8px_-2px_oklch(0.17_0.01_160/0.12)]" : "translate-y-0 border-transparent bg-secondary shadow-none"}`}
    >
      {tabs.filter(([id]) => hasRooms || id !== "rooms").map(([id, l]) => (
        <a key={id} href={`#${id}`} onClick={(e) => go(e, id)} className={`shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${active === id ? "bg-primary text-primary-foreground" : "hover:bg-mint"}`}>{l}</a>
      ))}
    </div>
  );
}

function ShareDialog({ open, onOpenChange, name }: { open: boolean; onOpenChange: (o: boolean) => void; name: string }) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");
  useEffect(() => {
    if (open) { setUrl(window.location.href.split("#")[0] ?? ""); setCopied(false); }
  }, [open]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); } catch { /* ignore */ }
    setCopied(true);
    toast.success("Link copied", { duration: 2000 });
  };
  const text = encodeURIComponent(`Check out ${name} on Urban Real Estate`);
  const u = encodeURIComponent(url);
  const apps = [
    ["WhatsApp", `https://wa.me/?text=${text}%20${u}`],
    ["X", `https://twitter.com/intent/tweet?text=${text}&url=${u}`],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["Email", `mailto:?subject=${text}&body=${u}`],
  ] as const;
  const canNative = typeof navigator !== "undefined" && "share" in navigator;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] overflow-hidden rounded-3xl sm:max-w-md [&>*]:min-w-0">
        <DialogHeader>
          <DialogTitle>Share this property</DialogTitle>
          <DialogDescription>Send {name} to friends or family.</DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2 rounded-2xl bg-secondary p-1.5 pl-4">
          <span className="min-w-0 flex-1 truncate text-sm" title={url}>{url}</span>
          <button type="button" onClick={copy} className="flex shrink-0 items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-medium text-primary-foreground">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}{copied ? "Copied" : "Copy link"}
          </button>
        </div>
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Share to</p>
        <div className="flex flex-wrap gap-2">
          {apps.map(([l, href]) => (
            <a key={l} href={href} target="_blank" rel="noopener noreferrer" className="rounded-full bg-mint px-4 py-2 text-center text-xs font-medium transition-transform hover:-translate-y-0.5">{l}</a>
          ))}
        </div>
        {canNative && (
          <button type="button" onClick={() => navigator.share({ title: name, url }).catch(() => {})} className="rounded-full bg-secondary px-4 py-2.5 text-sm font-medium hover:bg-mint">More apps…</button>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ImageViewer({ images, name, index, onIndex }: { images: string[]; name: string; index: number | null; onIndex: (i: number | null) => void }) {
  const n = images.length;
  const i = index ?? 0;
  const go = (d: number) => onIndex((i + d + n) % n);
  const stripRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = stripRef.current?.children[i] as HTMLElement | undefined;
    t?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [i]);
  return (
    <Dialog open={index !== null} onOpenChange={(o) => !o && onIndex(null)}>
      <DialogContent
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="flex h-[min(calc(100dvh-2rem),720px)] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl flex-col gap-3 overflow-hidden rounded-3xl p-4 sm:p-6 [&>button:last-child]:hidden"
      >
        <div className="flex shrink-0 items-center justify-between gap-3">
          <DialogHeader className="text-left">
            <DialogTitle>Images</DialogTitle>
            <DialogDescription>{name} · {i + 1} of {n}</DialogDescription>
          </DialogHeader>
          <button type="button" aria-label="Close images" onClick={() => onIndex(null)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary transition-colors hover:bg-mint"><X className="h-5 w-5" /></button>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-secondary">
          <div className="absolute inset-0 flex transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
            {images.map((src, k) => (
              <img key={k} src={src} alt={`${name} photo ${k + 1}`} className="h-full w-full shrink-0 object-cover" />
            ))}
          </div>
          <button type="button" aria-label="Previous image" onClick={() => go(-1)} className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow-soft transition-transform hover:scale-105"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" aria-label="Next image" onClick={() => go(1)} className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow-soft transition-transform hover:scale-105"><ChevronRight className="h-5 w-5" /></button>
        </div>
        <div ref={stripRef} className="flex shrink-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          {images.map((src, k) => (
            <button key={k} type="button" aria-label={`Show photo ${k + 1}`} aria-current={k === i} onClick={() => onIndex(k)} className={`group relative h-16 w-24 shrink-0 cursor-pointer overflow-hidden rounded-xl ring-2 transition-all ${k === i ? "ring-primary" : "opacity-70 ring-transparent hover:opacity-100"}`}>
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              <span aria-hidden className="absolute inset-0 bg-foreground/0 transition-colors group-hover:bg-foreground/20" />
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
