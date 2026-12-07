import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { BedDouble, Bath, Maximize, MapPin, Eye, Check, Building2, CalendarDays, ArrowLeft } from "lucide-react";
import { formatPrice, getProperty, properties } from "@/data/properties";
import { PropertyCard } from "@/components/site/PropertyCard";
import { Reveal } from "@/components/site/Reveal";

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

function Detail() {
  const p = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const similar = properties.filter((x) => x.id !== p.id && x.type === p.type).slice(0, 3);
  const main = p.gallery[active] ?? p.cover;

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32">
      <Link to="/properties" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />All properties</Link>
      <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{p.type}</p>
          <h1 className="mt-3 text-5xl font-bold md:text-6xl">{p.name}</h1>
          <p className="mt-3 flex items-center gap-1 text-muted-foreground"><MapPin className="h-4 w-4" />{p.locality}, {p.city}</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground md:col-span-4 md:justify-end"><Eye className="h-4 w-4" />{p.views.toLocaleString("en-IN")} views</div>
      </div>

      <section className="mt-8">
        <img src={main} alt={p.name} className="aspect-[16/8] w-full rounded-[2rem] object-cover" />
        <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
          {p.gallery.map((g, i) => (
            <button key={i} onClick={() => setActive(i)} aria-label={`Photo ${i + 1}`} className={`shrink-0 overflow-hidden rounded-2xl ring-2 ${i === active ? "ring-primary" : "ring-transparent"}`}>
              <img src={g} alt="" loading="lazy" className="h-20 w-32 object-cover" />
            </button>
          ))}
        </div>
      </section>

      <div className="mt-12 grid gap-10 md:grid-cols-12">
        <div className="space-y-12 md:col-span-8">
          <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-border sm:grid-cols-4">
            {[[BedDouble, `${p.beds}`, "Bedrooms"], [Bath, `${p.baths}`, "Bathrooms"], [Maximize, `${p.area}`, "Sq ft"], [Building2, `${p.available}/${p.units}`, "Units free"]].map(([Icon, v, l]) => {
              const I = Icon as typeof BedDouble;
              return (
                <div key={l as string} className="bg-background p-6">
                  <I className="h-5 w-5 text-primary" />
                  <p className="mt-4 font-display text-2xl font-semibold">{v as string}</p>
                  <p className="text-xs text-muted-foreground">{l as string}</p>
                </div>
              );
            })}
          </Reveal>
          <div>
            <h2 className="text-2xl font-bold">About this property</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{p.summary}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Amenities</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {p.amenities.map((a) => <li key={a} className="flex items-center gap-3 rounded-2xl bg-secondary px-4 py-3 text-sm"><Check className="h-4 w-4 text-primary" />{a}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold">House rules</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {p.rules.map((r) => <li key={r} className="border-b py-3">{r}</li>)}
            </ul>
          </div>
        </div>
        <aside className="md:col-span-4">
          <div className="sticky top-28 rounded-3xl bg-card p-6 shadow-soft">
            <p className="text-sm text-muted-foreground">Starting from</p>
            <p className="font-display text-4xl font-bold text-primary">{formatPrice(p)}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><CalendarDays className="h-4 w-4" />Listed {new Date(p.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
            <Link to="/properties/$id/inquire" params={{ id: p.id }} className="mt-6 block rounded-full bg-primary px-6 py-3 text-center text-sm font-medium text-primary-foreground">Enquire now</Link>
            <Link to="/contact" className="mt-2 block rounded-full bg-secondary px-6 py-3 text-center text-sm font-medium">Talk to us</Link>
            <p className="mt-4 text-center text-xs text-muted-foreground">No brokerage · Reply within 24h</p>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-24">
          <h2 className="text-3xl font-bold">Similar properties</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{similar.map((s) => <PropertyCard key={s.id} p={s} />)}</div>
        </section>
      )}
    </div>
  );
}
