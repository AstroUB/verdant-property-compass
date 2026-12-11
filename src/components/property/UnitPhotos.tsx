import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Plus } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { images as pool, type Property } from "@/data/properties";

type Unit = { id: string; name: string; meta: string; photos: string[] };
type Group = { id: string; name: string; units: Unit[] };

const all = [pool.p1, pool.p4, pool.p2, pool.p3, pool.hero];
const pick = (seed: number, n: number) => Array.from({ length: n }, (_, k) => all[(seed + k) % all.length]!);

/** Sample per-flat (buildings) or per-seater (PGs) photo sets. */
export function unitPhotoGroups(p: Property): Group[] {
  if (p.type === "PG") {
    return p.unitTypes.map((u, gi) => ({
      id: `seater-${gi}`,
      name: u.name,
      units: Array.from({ length: 3 }, (_, r) => ({
        id: `${gi}-${r}`,
        name: `Room ${gi + 1}0${r + 1}`,
        meta: `${u.area} ft² · ₹${u.price.toLocaleString("en-IN")}/bed`,
        photos: pick(gi * 2 + r, 3 + ((gi + r) % 3)),
      })),
    }));
  }
  const floors = Math.min(5, Math.max(3, Math.ceil(p.units / 12)));
  return Array.from({ length: floors }, (_, f) => ({
    id: `floor-${f + 1}`,
    name: `Floor ${f + 1}`,
    units: p.unitTypes.map((u, k) => ({
      id: `${f}-${k}`,
      name: `Flat ${f + 1}0${k + 1}`,
      meta: `${u.name} · ${u.area} ft²`,
      photos: pick(f + k * 2, 3 + ((f + k) % 3)),
    })),
  }));
}

export function UnitPhotos({ p }: { p: Property }) {
  const groups = useMemo(() => unitPhotoGroups(p), [p]);
  const tiles = useMemo(() => groups.flatMap((g, gi) => g.units.map((u, ui) => ({ g, u, gi, ui }))), [groups]);
  const gridRef = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState(4);
  const [open, setOpen] = useState<{ g: number; u: number } | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setCols(Math.max(2, Math.floor((e!.contentRect.width + 12) / 172))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const shown = tiles.slice(0, cols);
  const rest = tiles.length - shown.length;
  const pg = p.type === "PG";

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold">{pg ? "Room photos" : "Flat photos"}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {pg ? `See every room type — ${groups.length} seater categories` : `Photos of each flat across ${groups.length} floors`} · {tiles.length} {pg ? "rooms" : "flats"}
          </p>
        </div>
      </div>
      <div ref={gridRef} className="mt-4 grid gap-3" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {shown.map((t, k) => {
          const last = k === shown.length - 1 && rest > 0;
          return (
            <button key={t.u.id} type="button" data-testid="unit-tile" onClick={() => setOpen({ g: t.gi, u: t.ui })}
              className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-secondary text-left">
              <img src={t.u.photos[0]} alt={`${t.u.name} photo`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent transition-colors group-hover:bg-foreground/20" />
              <span className="absolute left-2 top-2 rounded-full bg-card/90 px-2 py-0.5 text-[11px] font-medium">{t.g.name}</span>
              <span className="absolute bottom-2 left-3 right-3 text-primary-foreground">
                <span className="block truncate text-sm font-semibold">{t.u.name}</span>
                <span className="block truncate text-[11px] opacity-85">{t.u.photos.length} photos</span>
              </span>
              {last && (
                <span className="absolute inset-0 grid place-items-center bg-foreground/0 opacity-0 transition-all duration-300 group-hover:bg-foreground/55 group-hover:opacity-100 group-focus-visible:bg-foreground/55 group-focus-visible:opacity-100">
                  <span className="flex items-center gap-1.5 rounded-full bg-card px-4 py-2 text-sm font-semibold text-foreground"><Plus className="h-4 w-4" />See more · {rest}</span>
                </span>
              )}
            </button>
          );
        })}
      </div>
      <UnitViewer groups={groups} pg={pg} name={p.name} open={open} onOpen={setOpen} />
    </div>
  );
}

function UnitViewer({ groups, pg, name, open, onOpen }: { groups: Group[]; pg: boolean; name: string; open: { g: number; u: number } | null; onOpen: (v: { g: number; u: number } | null) => void }) {
  const [i, setI] = useState(0);
  const g = groups[open?.g ?? 0]!;
  const u = g.units[open?.u ?? 0]!;
  const n = u.photos.length;
  const stripRef = useRef<HTMLDivElement>(null);
  useEffect(() => setI(0), [open?.g, open?.u]);
  useEffect(() => {
    (stripRef.current?.children[i] as HTMLElement | undefined)?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [i]);
  const go = (d: number) => setI((x) => (x + d + n) % n);
  const pill = (on: boolean) => `shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-all active:scale-95 ${on ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-mint"}`;

  return (
    <Dialog open={open !== null} onOpenChange={(o) => !o && onOpen(null)}>
      <DialogContent
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="flex h-[min(calc(100dvh-2rem),760px)] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl flex-col gap-3 overflow-hidden rounded-3xl p-4 sm:p-6 [&>button:last-child]:hidden"
      >
        <div className="flex shrink-0 items-center justify-between gap-3">
          <DialogHeader className="min-w-0 text-left">
            <DialogTitle>Images</DialogTitle>
            <DialogDescription className="truncate">{name} · {g.name} · {u.name} · {i + 1} of {n}</DialogDescription>
          </DialogHeader>
          <button type="button" aria-label="Close images" onClick={() => onOpen(null)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary transition-colors hover:bg-mint"><X className="h-5 w-5" /></button>
        </div>
        <div role="tablist" aria-label={pg ? "Seater categories" : "Floors"} className="flex shrink-0 gap-2 overflow-x-auto pb-1">
          {groups.map((x, k) => (
            <button key={x.id} role="tab" type="button" aria-selected={k === open?.g} onClick={() => onOpen({ g: k, u: 0 })} className={pill(k === open?.g)}>{x.name}</button>
          ))}
        </div>
        <div role="tablist" aria-label={pg ? "Rooms" : "Flats"} className="flex shrink-0 gap-2 overflow-x-auto border-t pt-3 pb-1">
          {g.units.map((x, k) => (
            <button key={x.id} role="tab" type="button" aria-selected={k === open?.u} onClick={() => onOpen({ g: open?.g ?? 0, u: k })}
              className={`shrink-0 cursor-pointer rounded-2xl px-3 py-1.5 text-left text-xs ring-1 transition-all active:scale-95 ${k === open?.u ? "bg-mint ring-primary" : "ring-border hover:bg-secondary"}`}>
              <span className="block font-semibold">{x.name}</span><span className="text-muted-foreground">{x.meta}</span>
            </button>
          ))}
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-secondary">
          <div key={u.id} className="absolute inset-0 flex transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
            {u.photos.map((src, k) => <img key={k} src={src} alt={`${u.name} photo ${k + 1}`} className="h-full w-full shrink-0 object-cover" />)}
          </div>
          <button type="button" aria-label="Previous image" onClick={() => go(-1)} className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow-soft transition-transform hover:scale-105"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" aria-label="Next image" onClick={() => go(1)} className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-card/90 shadow-soft transition-transform hover:scale-105"><ChevronRight className="h-5 w-5" /></button>
        </div>
        <div ref={stripRef} className="flex shrink-0 gap-2 overflow-x-auto pb-1">
          {u.photos.map((src, k) => (
            <button key={k} type="button" aria-label={`Show photo ${k + 1}`} onClick={() => setI(k)} className={`group relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl ring-2 transition-all ${k === i ? "ring-primary" : "opacity-70 ring-transparent hover:opacity-100"}`}>
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
