import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { asset, availableFirst, products } from "@/lib/site";

/** One product's card (screenshot, badge, name, tagline, tags), linking to its page. */
export function ProductCard({ product }) {
  const available = product.status === "available";
  const card = (
    <div className="card h-full transition-all duration-300 hover:-translate-y-1 hover:-rotate-1">
      {product.image && (
        <div className="-mx-1 -mt-1 mb-5 aspect-[16/10] overflow-hidden rounded-lg border border-border bg-surface-2">
          <Image
            src={asset(product.image.src)}
            alt={product.image.alt}
            width={product.image.width}
            height={product.image.height}
            className="h-full w-full object-cover object-top"
          />
        </div>
      )}
      <div className="flex items-center justify-between gap-3">
        {available ? <span className="tag-live">Available now</span> : <span className="tag">Coming soon</span>}
        {available && product.version && <span className="text-xs text-muted">{product.version}</span>}
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold">{product.name}</h3>
      <p className="mt-2 text-sm text-muted">{product.tagline}</p>
      {product.price && <p className="mt-1 text-sm text-accent-2">{product.price}</p>}
      <p className="mt-3 text-sm text-muted">{product.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {product.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      {product.slug && (
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent-2">
          Learn more <Icon name="arrow-right" className="h-4 w-4" />
        </span>
      )}
    </div>
  );
  return product.slug ? <Link href={`/plugins/${product.slug}`}>{card}</Link> : card;
}

/** The cards of one category, available products first. */
export function ProductGrid({ seriesKey }) {
  const items = availableFirst(products.filter((p) => p.series === seriesKey));
  return (
    <RevealGroup className="mt-10 grid gap-6 md:grid-cols-2">
      {items.map((product) => (
        <RevealItem key={product.name}>
          <ProductCard product={product} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
