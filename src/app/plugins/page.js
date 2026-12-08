import Link from "next/link";
import { ProductGrid } from "@/components/ProductGrid";
import { HeroGroup, HeroItem, Reveal } from "@/components/motion/Reveal";
import { products, series, site } from "@/lib/site";

export const metadata = {
  title: "All apps",
  description: "Every app and plug-in from ATIJ STUDIO, in every category.",
};

export default function PluginsPage() {
  return (
    <>
      <section className="border-b border-border py-20">
        <HeroGroup className="shell">
          <HeroItem>
            <span className="eyebrow">All apps</span>
          </HeroItem>
          <HeroItem>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Everything we&apos;re building.
            </h1>
          </HeroItem>
          <HeroItem>
            <p className="mt-4 max-w-xl text-lg text-muted">
              Finished plugins, all free — no account, no sign-up.
            </p>
            <p className="mt-3 text-sm font-medium text-accent-2">{site.distribution}</p>
          </HeroItem>
          <HeroItem>
            <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-3">
              {series
                .filter((group) => products.some((p) => p.series === group.key))
                .map((group) => (
                  <a key={group.key} href={`#${group.key}`} className="tag transition-colors hover:text-foreground">
                    {group.title}
                    <span className="ml-2 text-muted">{products.filter((p) => p.series === group.key).length}</span>
                  </a>
                ))}
            </nav>
          </HeroItem>
        </HeroGroup>
      </section>

      {series.map((group) => {
        if (!products.some((p) => p.series === group.key)) return null;
        return (
          <section key={group.key} id={group.key} className="scroll-mt-20 border-b border-border py-20">
            <div className="shell">
              <Reveal>
                <h2 className="font-display text-3xl font-semibold tracking-tight">
                  <Link href={group.href} className="hover:text-accent-2">
                    {group.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-xl text-muted">{group.description}</p>
              </Reveal>
              <ProductGrid seriesKey={group.key} />
            </div>
          </section>
        );
      })}
    </>
  );
}
