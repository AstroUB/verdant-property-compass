import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Urban Real Estate" },
      { name: "description", content: "Get in touch to rent a home or list your property with Urban Real Estate." },
      { property: "og:title", content: "Contact — Urban Real Estate" },
      { property: "og:description", content: "Talk to our team about renting or listing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const field = "w-full rounded-2xl border bg-background px-4 py-3 text-sm outline-hidden focus:ring-2 focus:ring-ring";

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk." text="Renting, listing a property or partnering with us — we're here." />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-12">
        <div className="space-y-4 md:col-span-4">
          {[[Mail, "hello@urbanrealestate.in"], [Phone, "+91 80 4000 1234"], [MapPin, "12 Residency Road, Bengaluru"]].map(([Icon, t]) => {
            const I = Icon as typeof Mail;
            return <div key={t as string} className="flex items-center gap-4 rounded-3xl bg-secondary p-5"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary text-primary-foreground"><I className="h-4 w-4" /></span><span className="text-sm">{t as string}</span></div>;
          })}
        </div>
        <div className="rounded-[2rem] bg-cream p-8 md:col-span-8">
          {sent ? (
            <div className="py-16 text-center"><CheckCircle2 className="mx-auto h-12 w-12 text-primary" /><h2 className="mt-4 text-3xl font-bold">Thanks — we'll be in touch.</h2></div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium">Name<input required className={field} /></label>
              <label className="space-y-2 text-sm font-medium">Email<input required type="email" className={field} /></label>
              <label className="space-y-2 text-sm font-medium sm:col-span-2">I'm interested in
                <select className={field}><option>Renting a home</option><option>Listing my property</option><option>Partnership</option></select>
              </label>
              <label className="space-y-2 text-sm font-medium sm:col-span-2">Message<textarea required rows={5} className={field} /></label>
              <button className="rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground sm:col-span-2">Send message</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
