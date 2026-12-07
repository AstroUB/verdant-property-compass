import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { BedDouble, Bath, Maximize, MapPin, Star, Heart, Images, Eye } from "lucide-react";
import { formatPrice, type Property } from "@/data/properties";

/** Horizontal on phones, vertical card from sm up. */
export function PropertyCard({ p, layout = "auto" }: { p: Property; layout?: "auto" | "row" }) {
  const [saved, setSaved] = useState(false);
  const row = layout === "row";
  const occupancy = Math.round(((p.units - p.available) / p.units) * 100);
  return (
    <article className={`group relative overflow-hidden rounded-3xl bg-card ring-1 ring-border transition-all duration-500 hover:shadow-soft ${row ? "grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : "grid grid-cols-[132px_minmax(0,1fr)] sm:block"}`}>
      <Link to="/properties/$id" params={{ id: p.id }} className={`relative block overflow-hidden ${row ? "h-full min-h-56" : "h-full sm:aspect-[4/3] sm:h-auto"}`}>
        <img src={p.cover} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-x-0 top-0 hidden items-start gap-2 p-3 sm:flex">
          <span className="rounded-full bg-card/90 px-3 py-1 text-xs font-medium">{p.listing === "sale" ? "For sale" : "For rent"}</span>
          {p.featured && <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">Featured</span>}
        </div>
        <span className="absolute bottom-3 left-3 hidden items-center gap-1 rounded-full bg-ink/60 px-2.5 py-1 text-xs text-ink-foreground backdrop-blur sm:flex"><Images className="h-3 w-3" />{p.gallery.length}</span>
      </Link>
      <button type="button" aria-label={saved ? "Remove from saved" : "Save"} onClick={() => setSaved(!saved)} className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-card/90">
        <Heart className={`h-4 w-4 ${saved ? "fill-primary text-primary" : ""}`} />
      </button>
      <div className="min-w-0 space-y-3 p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-md bg-mint px-2 py-0.5 font-medium text-primary">{p.type}</span>
          <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-primary text-primary" />{p.rating} <span className="hidden sm:inline">({p.reviews})</span></span>
          <span className="ml-auto mr-8 hidden items-center gap-1 sm:flex sm:mr-0"><Eye className="h-3 w-3" />{p.views.toLocaleString("en-IN")}</span>
        </div>
        <Link to="/properties/$id" params={{ id: p.id }} className="block">
          <h3 className="truncate font-display text-base font-semibold sm:text-lg">{p.name}</h3>
          <p className="flex items-center gap-1 truncate text-xs text-muted-foreground sm:text-sm"><MapPin className="h-3.5 w-3.5 shrink-0" />{p.locality}, {p.city}</p>
        </Link>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" />{p.beds} bd</span>
          <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" />{p.baths} ba</span>
          <span className="flex items-center gap-1"><Maximize className="h-3.5 w-3.5" />{p.area} ft²</span>
        </div>
        <div className="hidden flex-wrap gap-1.5 sm:flex">
          {p.tags.slice(0, 3).map((t) => <span key={t} className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium">{t}</span>)}
        </div>
        {p.listing === "rent" && p.units > 1 && (
          <div className="hidden sm:block">
            <div className="flex justify-between text-[11px] text-muted-foreground"><span>{p.available} of {p.units} available</span><span>{occupancy}% occupied</span></div>
            <div className="mt-1 h-1.5 rounded-full bg-secondary"><div className="h-1.5 rounded-full bg-primary/70" style={{ width: `${occupancy}%` }} /></div>
          </div>
        )}
        <div className="flex items-end justify-between gap-2 border-t pt-3">
          <p className="font-display text-base font-bold text-primary sm:text-lg">{formatPrice(p)}</p>
          <span className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-blush text-[10px] font-semibold text-foreground">{p.manager.initials}</span>
            {p.manager.responds}
          </span>
        </div>
      </div>
    </article>
  );
}
