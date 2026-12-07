import { Link } from "@tanstack/react-router";
import { BedDouble, Bath, Maximize, MapPin, Eye } from "lucide-react";
import { formatPrice, type Property } from "@/data/properties";

export function PropertyCard({ p }: { p: Property }) {
  return (
    <Link
      to="/properties/$id"
      params={{ id: p.id }}
      className="group block overflow-hidden rounded-3xl bg-card shadow-soft transition-transform duration-500 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={p.cover} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground">{p.listing === "sale" ? "For sale" : "For rent"} · {p.type}</span>
        {p.featured && <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">Featured</span>}
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold">{p.name}</h3>
            <p className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5 shrink-0" />{p.locality}, {p.city}</p>
          </div>
          <p className="shrink-0 font-display text-base font-semibold text-primary">{formatPrice(p)}</p>
        </div>
        <div className="flex flex-wrap gap-4 border-t pt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" />{p.beds} bed</span>
          <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" />{p.baths} bath</span>
          <span className="flex items-center gap-1"><Maximize className="h-3.5 w-3.5" />{p.area} sq ft</span>
          <span className="ml-auto flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{p.views.toLocaleString("en-IN")}</span>
        </div>
      </div>
    </Link>
  );
}
