import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-12 pt-36">
      <Reveal className="grid gap-6 md:grid-cols-12">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary md:col-span-12">{eyebrow}</p>
        <h1 className="text-5xl font-bold leading-[0.95] md:col-span-8 md:text-7xl">{title}</h1>
        <p className="self-end text-muted-foreground md:col-span-4">{text}</p>
      </Reveal>
    </section>
  );
}
