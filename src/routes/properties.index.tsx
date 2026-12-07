import { createFileRoute } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Search } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { PropertyCard } from "@/components/site/PropertyCard";
import { properties } from "@/data/properties";

const schema = z.object({
  q: fallback(z.string(), "").default(""),
  type: fallback(z.string(), "All").default("All"),
  listing: fallback(z.string(), "all").default("all"),
  sort: fallback(z.string(), "featured").default("featured"),
});

export const Route = createFileRoute("/properties/")({
  validateSearch: zodValidator(schema),
  head: () => ({
    meta: [
      { title: "Properties for rent — Urban Real Estate" },
      { name: "description", content: "Browse verified apartments, PGs, buildings and villas for rent across India." },
      { property: "og:title", content: "Properties for rent — Urban Real Estate" },
      { property: "og:description", content: "Verified, professionally managed rentals with zero brokerage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Listings,
});

const typeOptions = ["All", "Apartment", "PG", "Building", "Villa"];

function Listings() {
  const { q, type, sort, listing } = Route.useSearch();
  const navigate = Route.useNavigate();
  const term = q.toLowerCase();
  const list = properties
    .filter((p) => (listing === "all" || p.listing === listing) && (type === "All" || p.type === type) && (!term || `${p.name} ${p.city} ${p.locality}`.toLowerCase().includes(term)))
    .sort((a, b) => sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : sort === "newest" ? b.publishedAt.localeCompare(a.publishedAt) : Number(b.featured) - Number(a.featured));

  return (
    <>
      <PageHero eyebrow="Properties" title="Every listing, verified." text="Published directly by owners and reviewed by our team before going live." />
      <section className="mx-auto max-w-6xl px-6">
        <div className="sticky top-24 z-30 grid gap-3 rounded-3xl border bg-card/90 p-3 backdrop-blur lg:grid-cols-[minmax(0,1fr)_auto_auto]">
          <label className="flex items-center gap-2 rounded-2xl bg-secondary px-4">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <input value={q} onChange={(e) => navigate({ to: ".", search: (p) => ({ ...p, q: e.target.value }), replace: true })} placeholder="City, locality or name" aria-label="Search" className="w-full bg-transparent py-3 text-sm outline-hidden" />
          </label>
          <div className="flex flex-wrap gap-1">
            {[["all", "All"], ["rent", "Rent"], ["sale", "Buy"]].map(([v, l]) => (
              <button key={v} onClick={() => navigate({ to: ".", search: (p) => ({ ...p, listing: v ?? "all" }) })} className={`rounded-full px-4 py-2 text-sm font-medium ${listing === v ? "bg-ink text-ink-foreground" : "bg-secondary"}`}>{l}</button>
            ))}
            <span className="mx-1 w-px bg-border" />
            {typeOptions.map((t) => (
              <button key={t} onClick={() => navigate({ to: ".", search: (p) => ({ ...p, type: t }) })} className={`rounded-full px-4 py-2 text-sm font-medium ${type === t ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}>{t}</button>
            ))}
          </div>
          <select value={sort} onChange={(e) => navigate({ to: ".", search: (p) => ({ ...p, sort: e.target.value }) })} aria-label="Sort" className="rounded-2xl bg-secondary px-4 py-3 text-sm">
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">{list.length} {list.length === 1 ? "property" : "properties"}</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <PropertyCard key={p.id} p={p} />)}
        </div>
        {list.length === 0 && <p className="rounded-3xl bg-secondary p-12 text-center text-muted-foreground">No properties match your search.</p>}
      </section>
    </>
  );
}
