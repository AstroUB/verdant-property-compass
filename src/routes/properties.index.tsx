import type React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Search, LayoutGrid, List, Map as MapIcon, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PropertyCard } from "@/components/site/PropertyCard";
import { MapIllo } from "@/components/site/Illustrations";
import { formatPrice, properties } from "@/data/properties";

const schema = z.object({
  q: fallback(z.string(), "").default(""),
  type: fallback(z.string(), "All").default("All"),
  listing: fallback(z.string(), "all").default("all"),
  sort: fallback(z.string(), "featured").default("featured"),
  beds: fallback(z.number(), 0).default(0),
  furnishing: fallback(z.string(), "any").default("any"),
  view: fallback(z.string(), "grid").default("grid"),
  city: fallback(z.string(), "All").default("All"),
  maxPrice: fallback(z.number(), 0).default(0),
  baths: fallback(z.number(), 0).default(0),
  minArea: fallback(z.number(), 0).default(0),
  rating: fallback(z.number(), 0).default(0),
  amen: fallback(z.string(), "").default(""),
  tag: fallback(z.string(), "").default(""),
  avail: fallback(z.boolean(), false).default(false),
});

type S = { q: string; type: string; listing: string; sort: string; beds: number; furnishing: string; view: string; city: string; maxPrice: number; baths: number; minArea: number; rating: number; amen: string; tag: string; avail: boolean };

export const Route = createFileRoute("/properties/")({
  validateSearch: zodValidator(schema),
  head: () => ({
    meta: [
      { title: "Properties to rent & buy — Urban Real Estate" },
      { name: "description", content: "Browse verified apartments, PGs, buildings and villas to rent or buy across India." },
      { property: "og:title", content: "Properties to rent & buy — Urban Real Estate" },
      { property: "og:description", content: "Verified, professionally managed homes with zero brokerage." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Listings,
});

const typeOptions = ["All", "Apartment", "PG", "Building", "Villa"];
const cityOptions = ["All", ...Array.from(new Set(properties.map((p) => p.city)))];
const tagOptions = Array.from(new Set(properties.flatMap((p) => p.tags))).slice(0, 8);
const amenityOptions = ["Parking", "Gym", "Lift", "Wi-Fi", "Pool", "Security", "Power backup", "Laundry"];

function Listings() {
  const { q, type, listing, sort, beds, furnishing, view, city, maxPrice, baths, minArea, rating, amen, tag, avail } = Route.useSearch();
  const amenList = amen ? amen.split(",") : [];
  const toggleAmen = (a: string) => set({ amen: (amenList.includes(a) ? amenList.filter((x: string) => x !== a) : [...amenList, a]).join(",") });
  const navigate = Route.useNavigate();
  const [hover, setHover] = useState<string>();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const set = (patch: Partial<S>) => {
    navigate({ to: ".", search: (p) => ({ ...p, ...patch }), replace: true, resetScroll: false });
    if (Object.keys(patch).some((k) => !["q", "view", "sort"].includes(k))) toast.success("Filters applied !", { id: "filters", duration: 2000 });
  };
  const term = q.toLowerCase();
  const list = properties
    .filter((p) => (listing === "all" || p.listing === listing) && (type === "All" || p.type === type) && p.beds >= beds && (furnishing === "any" || p.furnishing === furnishing) && (city === "All" || p.city === city) && (!maxPrice || p.listing === "sale" || p.price <= maxPrice) && p.baths >= baths && p.area >= minArea && p.rating >= rating && (!avail || p.available > 0) && (!tag || p.tags.includes(tag)) && amenList.every((a: string) => p.amenities.some((x) => x.toLowerCase().includes(a.toLowerCase()))) && (!term || `${p.name} ${p.city} ${p.locality}`.toLowerCase().includes(term)))
    .sort((a, b) => sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : sort === "newest" ? b.publishedAt.localeCompare(a.publishedAt) : sort === "rating" ? b.rating - a.rating : Number(b.featured) - Number(a.featured));

  const Filters = (
    <div className="space-y-7">
      <FilterGroup title="Looking to">
        {[["all", "Any"], ["rent", "Rent"], ["sale", "Buy"]].map(([v, l]) => <Chip key={v} on={listing === v} onClick={() => set({ listing: v ?? "all" })}>{l}</Chip>)}
      </FilterGroup>
      <FilterGroup title="Property type">
        {typeOptions.map((t) => <Chip key={t} on={type === t} onClick={() => set({ type: t })}>{t}</Chip>)}
      </FilterGroup>
      <FilterGroup title="Bedrooms">
        {[0, 1, 2, 3, 4].map((b) => <Chip key={b} on={beds === b} onClick={() => set({ beds: b })}>{b === 0 ? "Any" : `${b}+`}</Chip>)}
      </FilterGroup>
      <FilterGroup title="Furnishing">
        {["any", "Furnished", "Semi-furnished", "Unfurnished"].map((f) => <Chip key={f} on={furnishing === f} onClick={() => set({ furnishing: f })}>{f === "any" ? "Any" : f}</Chip>)}
      </FilterGroup>
      <FilterGroup title="City">
        {cityOptions.map((c) => <Chip key={c} on={city === c} onClick={() => set({ city: c })}>{c}</Chip>)}
      </FilterGroup>
      <div>
        <p className="mb-3 flex justify-between text-xs font-medium uppercase tracking-widest text-muted-foreground"><span>Max rent / month</span><span className="text-foreground">{maxPrice ? `₹${maxPrice.toLocaleString("en-IN")}` : "Any"}</span></p>
        <input type="range" min={0} max={100000} step={5000} value={maxPrice} onChange={(e) => set({ maxPrice: +e.target.value })} aria-label="Max price" className="w-full accent-primary" />
      </div>
      <FilterGroup title="Bathrooms">
        {[0, 1, 2, 3].map((b) => <Chip key={b} on={baths === b} onClick={() => set({ baths: b })}>{b === 0 ? "Any" : `${b}+`}</Chip>)}
      </FilterGroup>
      <FilterGroup title="Min. area">
        {[0, 500, 1000, 1500, 2500].map((a) => <Chip key={a} on={minArea === a} onClick={() => set({ minArea: a })}>{a === 0 ? "Any" : `${a}+ ft²`}</Chip>)}
      </FilterGroup>
      <FilterGroup title="Amenities">
        {amenityOptions.map((a) => <Chip key={a} on={amenList.includes(a)} onClick={() => toggleAmen(a)}>{a}</Chip>)}
      </FilterGroup>
      <FilterGroup title="Highlights">
        {["", ...tagOptions].map((t) => <Chip key={t || "any"} on={tag === t} onClick={() => set({ tag: t })}>{t || "Any"}</Chip>)}
      </FilterGroup>
      <FilterGroup title="Rating">
        {[0, 4, 4.5].map((r) => <Chip key={r} on={rating === r} onClick={() => set({ rating: r })}>{r === 0 ? "Any" : `${r}★ & up`}</Chip>)}
      </FilterGroup>
      <label className="flex items-center justify-between rounded-2xl bg-secondary px-4 py-3 text-sm font-medium">
        Available now only
        <input type="checkbox" checked={avail} onChange={(e) => set({ avail: e.target.checked })} className="h-4 w-4 accent-primary" />
      </label>
      <Link to="/properties" className="block text-sm font-medium text-primary">Reset filters</Link>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Marketplace</p>
        <h1 className="mt-2 text-4xl font-bold md:text-5xl">Properties</h1>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-3xl bg-card p-6 ring-1 ring-border">{Filters}</div>
        </aside>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-card p-2 ring-1 ring-border">
            <button type="button" onClick={() => setFiltersOpen(true)} className="flex items-center gap-2 rounded-xl bg-secondary px-3 py-2 text-sm font-medium lg:hidden"><SlidersHorizontal className="h-4 w-4" />Filters</button>
            <label className="flex min-w-0 flex-1 basis-56 items-center gap-2 rounded-xl bg-secondary px-3">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input value={q} onChange={(e) => set({ q: e.target.value })} placeholder="City, locality or name" aria-label="Search" className="w-full bg-transparent py-2 text-sm outline-hidden" />
            </label>
            <p className="px-2 text-sm text-muted-foreground"><span className="font-semibold text-foreground">{list.length}</span> results</p>
            <select value={sort} onChange={(e) => set({ sort: e.target.value })} aria-label="Sort" className="rounded-xl bg-secondary px-3 py-2 text-sm">
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="rating">Top rated</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
            <div className="flex rounded-xl bg-secondary p-1">
              {([["grid", LayoutGrid], ["list", List], ["map", MapIcon]] as const).map(([v, I]) => (
                <button key={v} type="button" aria-label={`${v} view`} onClick={() => set({ view: v })} className={`rounded-lg p-1.5 ${view === v ? "bg-card shadow-sm" : "text-muted-foreground"}`}><I className="h-4 w-4" /></button>
              ))}
            </div>
          </div>

          {view === "map" ? (
            <div className="mt-6 grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="space-y-4">
                {list.map((p) => <div key={p.id} onMouseEnter={() => setHover(p.id)}><PropertyCard p={p} layout="row" /></div>)}
              </div>
              <div className="sticky top-28 hidden h-[calc(100vh-8rem)] overflow-hidden rounded-3xl ring-1 ring-border xl:block">
                <MapIllo className="h-full w-full" active={hover} pins={list.map((p) => ({ id: p.id, x: p.pos.x, y: p.pos.y, label: formatPrice(p).replace("/mo", "") }))} />
              </div>
            </div>
          ) : (
            <div className={`mt-6 grid gap-4 ${view === "list" ? "" : "sm:grid-cols-2"}`}>
              {list.map((p) => <PropertyCard key={p.id} p={p} layout={view === "list" ? "row" : "auto"} />)}
            </div>
          )}
          {list.length === 0 && (
            <>
              <p className="mt-6 rounded-3xl bg-secondary p-8 text-center text-muted-foreground">No properties match these filters. <Link to="/properties" className="font-medium text-primary">Reset filters</Link></p>
              <section className="mt-10">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">You might like</p>
                <h2 className="mt-1 text-2xl font-bold">Recommended properties</h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[...properties].sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating).slice(0, 4).map((p) => <PropertyCard key={p.id} p={p} />)}
                </div>
              </section>
            </>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[60] bg-ink/40 lg:hidden" onClick={() => setFiltersOpen(false)}>
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-card p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-6 flex items-center justify-between"><p className="font-display text-lg font-semibold">Filters</p><button type="button" aria-label="Close" onClick={() => setFiltersOpen(false)}><X className="h-5 w-5" /></button></div>
            {Filters}
            <button type="button" onClick={() => setFiltersOpen(false)} className="mt-6 w-full rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground">Show {list.length} results</button>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">{title}</p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" onClick={onClick} className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${on ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-accent"}`}>{children}</button>;
}
