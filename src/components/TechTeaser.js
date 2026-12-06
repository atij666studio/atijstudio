import Link from "next/link";
import { Icon } from "@/components/Icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { technology } from "@/lib/site";

// How the Omni engine works, in three steps (AtiNAMatiC Omni's page);
// the full breakdown is /technology.
export default function TechTeaser() {
  return (
    <section className="border-b border-border py-24">
      <div className="shell">
        <Reveal>
          <span className="eyebrow">{technology.eyebrow}</span>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {technology.title}
          </h2>
          <p className="mt-4 max-w-2xl text-muted">{technology.summary}</p>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-8 sm:grid-cols-3">
          {technology.howItWorks.map((item) => (
            <RevealItem key={item.step}>
              <span className="font-display text-sm text-accent-2">{item.step}</span>
              <h3 className="mt-2 font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.15}>
          <Link href="/technology" className="mt-10 inline-flex items-center gap-1 text-sm text-muted hover:text-foreground">
            Read the full technical breakdown <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
