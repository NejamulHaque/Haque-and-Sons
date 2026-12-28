"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const Enquiry = createContext<{
  scope: string;
  clear: (sent: string) => void;
  select: (value: string) => void;
} | null>(null);

export function useEnquiry() {
  return useContext(Enquiry);
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [scope, setScope] = useState("");
  function select(value: string) {
    setScope(value);
    if (value) {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      document.getElementById("name")?.focus({ preventScroll: true });
    }
  }
  function clear(sent: string) {
    setScope(current => current === sent ? "" : current);
  }
  return <Enquiry.Provider value={{ scope, select, clear }}>{children}</Enquiry.Provider>;
}

export const starterPrice = "₹3,999";

const packages = [
  ["Starter", starterPrice, "One page with your services and location.", "1 revision", "7 days", "3 days"],
  ["Business", "₹7,999", "Up to 5 pages with a photo gallery and analytics setup.", "2 revisions", "15 days", "5–7 days"],
  ["Professional", "₹14,999", "Up to 10 pages, gallery, analytics and a basic enquiry dashboard.", "3 revisions", "30 days", "10–14 days"],
] as const;

const services = [
  ["Student services", [
    ["Student portfolio", "₹999"],
    ["Premium student portfolio", "₹1,999"],
    ["GitHub profile setup", "₹299"],
    ["Résumé formatting", "₹299"],
    ["Website deployment", "₹499"],
    ["Docker setup", "₹999"],
    ["Project debugging", "₹499/hour"],
    ["Python or Linux tuition", "₹299/hour"],
  ]],
  ["Monthly website care", [
    ["Basic · 1 minor update, up to 30 minutes", "₹499/month"],
    ["Growth · 3 minor updates, up to 1 hour", "₹999/month"],
    ["Premium · 5 minor updates, up to 2 hours", "₹1,999/month"],
  ]],
] as const;

export function Packages() {
  const enquiry = useEnquiry();
  return (
    <section id="packages" className="scroll-mt-20 bg-black px-5 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-cyan-300">Introductory pricing · First 5 clients</p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Small business websites</h2>
        <p className="mt-4 max-w-3xl text-neutral-300">Every package includes mobile design, WhatsApp, Google Maps, a contact form and basic SEO.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {packages.map(([title, price, detail, revisions, support, delivery]) => (
            <article key={title} className={`flex flex-col rounded-3xl border p-6 ${title === "Business" ? "border-cyan-300/60 bg-cyan-950/30" : "border-white/15 bg-neutral-950"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-semibold">{title}</h3>
                {title === "Business" && <span className="rounded-full bg-cyan-300 px-3 py-1 text-xs font-semibold text-black">Recommended</span>}
              </div>
              <p className="mt-5 text-sm text-neutral-300">Starting from <strong className="block text-4xl tracking-tight text-white">{price}</strong></p>
              <p className="my-5 grow text-neutral-300">{detail}</p>
              <ul className="mb-6 space-y-2 border-t border-white/10 pt-4 text-sm text-neutral-300">
                <li>{revisions}</li>
                <li>{support} of bug fixes</li>
                <li>Target delivery in {delivery}</li>
              </ul>
              <button type="button" className="rounded-full bg-white px-4 py-3 font-medium text-black hover:bg-cyan-100"
                onClick={() => enquiry?.select(title + " website, starting from " + price)}>
                Ask about {title}
              </button>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-neutral-400">Domain registration, paid hosting, content writing and third-party subscriptions cost extra. We confirm scope and price before work begins.</p>
        <div className="mt-5 flex flex-wrap gap-6 text-cyan-300">
          <a href="#calculator" className="underline underline-offset-4">Estimate a custom project</a>
          <button type="button" onClick={() => enquiry?.select("Enterprise software · Request a custom quote")}>Enterprise software · Request a quote →</button>
        </div>
        <div className="mt-8 grid items-start gap-4 md:grid-cols-2">
          {services.map(([title, rows]) => (
            <details key={title} className="rounded-2xl border border-white/15 bg-neutral-950 p-5">
              <summary className="cursor-pointer font-semibold">{title}</summary>
              <p className="py-3 text-sm text-neutral-400">{title === "Student services" ? "Starting prices. Choose a service to enquire." : "All plans include uptime monitoring. Growth and Premium add monthly backups and analytics. Premium also includes priority support."}</p>
              {rows.map(([label, price]) => (
                <button type="button" key={label} className="flex w-full flex-wrap justify-between gap-2 border-t border-white/10 py-3 text-left text-sm hover:text-cyan-200"
                  onClick={() => enquiry?.select(title + " · " + label + " · " + price)}>
                  <span>{label}</span><strong className="text-cyan-200">{price} →</strong>
                </button>
              ))}
            </details>
          ))}
        </div>
      </div>
      <a href="https://wa.me/919458170239?text=Hi%20Haque%20Studio%2C%20can%20we%20discuss%20a%20website%20project%3F"
        target="_blank" rel="noopener noreferrer" aria-label="Chat with Haque Studio on WhatsApp"
        className="fixed bottom-5 right-5 z-40 rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-black shadow-lg hover:bg-emerald-300 print:hidden">
        WhatsApp
      </a>
    </section>
  );
}
