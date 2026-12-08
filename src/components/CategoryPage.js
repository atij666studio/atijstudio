import Link from "next/link";
import { Icon } from "@/components/Icons";
import { ProductGrid } from "@/components/ProductGrid";
import { HeroGroup, HeroItem } from "@/components/motion/Reveal";
import { products, series, site } from "@/lib/site";

/** Page metadata for one category (its navbar tab). */
export function categoryMetadata(key) {
  const group = series.find((g) => g.key === key);
  return { title: group.title, description: group.description };
}

/** A category's own page: its title and description, then every product in it. */
export default function CategoryPage({ seriesKey }) {
  const group = series.find((g) => g.key === seriesKey);
  const count = products.filter((p) => p.series === seriesKey).length;
  return (
    <>
      <section className="border-b border-border py-20">
        <HeroGroup className="shell">
          <HeroItem>
            <span className="eyebrow">{group.title}</span>
          </HeroItem>
          <HeroItem>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {group.description}
            </h1>
          </HeroItem>
          <HeroItem>
            <p className="mt-4 max-w-xl text-lg text-muted">
              {count === 1 ? "1 app" : `${count} apps`}, all free: no account, no sign-up.
            </p>
            <p className="mt-3 text-sm font-medium text-accent-2">{site.distribution}</p>
          </HeroItem>
        </HeroGroup>
      </section>

      <section className="border-b border-border py-20">
        <div className="shell">
          <ProductGrid seriesKey={seriesKey} />
          <Link
            href="/plugins"
            className="mt-12 inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
          >
            See every app in every category <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
