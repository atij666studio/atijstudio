import Link from "next/link";
import { products } from "@/lib/site";

// "From string to master": where each app sits in a guitar-to-record chain.
const STEPS = [
  { stage: "Pedals", slug: "one-knob-series", art: <><rect x="16" y="6" width="32" height="52" rx="5" fill="#8ed1d6" /><circle cx="32" cy="20" r="7" fill="#fffaf0" /><circle cx="32" cy="44" r="7" fill="#e4432f" /></> },
  { stage: "Amp", slug: "atinamatic-tone", art: <><rect x="6" y="12" width="52" height="42" rx="5" fill="#e4432f" /><rect x="12" y="28" width="40" height="20" fill="#3a2d28" /><path d="M16 20h4M28 20h4M40 20h4" /></> },
  { stage: "Live rig", slug: "neural-stage", art: <><path d="M6 44h52l-6-24H12Z" fill="#ffcf3f" /><circle cx="21" cy="34" r="5" fill="#fffaf0" /><circle cx="43" cy="34" r="5" fill="#fffaf0" /></> },
  { stage: "Mix & master", slug: "nmm-console", art: <><rect x="8" y="8" width="48" height="48" rx="5" fill="#fffaf0" /><path d="M20 16v32M32 16v32M44 16v32" /><path d="M15 36h10M27 22h10M39 30h10" strokeWidth="7" /></> },
  { stage: "Record", slug: "tonematic", art: <><rect x="6" y="14" width="52" height="36" rx="5" fill="#8ed1d6" /><circle cx="22" cy="30" r="8" fill="#fffaf0" /><circle cx="42" cy="30" r="8" fill="#fffaf0" /><path d="M20 50l4-8h16l4 8" /></> },
];

export default function SignalChain() {
  return (
    <section className="border-b-2 border-border bg-surface-2 py-14" aria-labelledby="chain-title">
      <div className="shell">
        <h2 id="chain-title" className="text-center font-display text-4xl">From first riff to final master</h2>
        <p className="mt-2 text-center text-muted">Guitar plugins, mixing and mastering tools. Pick your spot in the chain.</p>
        <ol className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-5">
          {STEPS.map(({ stage, slug, art }) => {
            const product = products.find((p) => p.slug === slug);
            return (
              <li key={slug}>
                <Link href={`/plugins/${slug}`} className="card flex h-full flex-col items-center !p-4 text-center transition-transform hover:-translate-y-1 hover:-rotate-1">
                  <svg viewBox="0 0 64 64" className="h-16 w-16" stroke="#231b17" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">{art}</svg>
                  <span className="mt-2 font-hand text-xl">{stage}</span>
                  <span className="text-xs font-bold">{product.name.replace("AtiNAMatiC — ", "")}</span>
                  {product.status !== "available" && <span className="mt-1 text-xs text-muted">Coming soon</span>}
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
