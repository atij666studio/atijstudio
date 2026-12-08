import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AppTitle, { hasAppTitle } from "@/components/AppTitle";
import BuiltOnNam from "@/components/BuiltOnNam";
import SoundPreview from "@/components/SoundPreview";
import TechTeaser from "@/components/TechTeaser";
import DownloadButton from "@/components/DownloadButton";
import { Icon } from "@/components/Icons";
import { HeroGroup, HeroItem, Reveal } from "@/components/motion/Reveal";
import { Changelog, Credits, GallerySection, Highlights, Install, Overview, Specs } from "@/components/ProductSections";
import { productDetails } from "@/lib/productDetails";
import { asset, feedbackUrl, products, seriesOf, site } from "@/lib/site";

// One page per product at /plugins/<slug>/. SoulCrusher has its own
// hand-made page (src/app/plugins/soulcrusher), so it's left out here.
const CUSTOM_PAGES = ["soulcrusher"];

export const dynamicParams = false;

export function generateStaticParams() {
  return products.filter((p) => p.slug && !CUSTOM_PAGES.includes(p.slug)).map((p) => ({ slug: p.slug }));
}

function find(slug) {
  return products.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = find(slug);
  if (!product) return {};
  return { title: product.name, description: `${product.tagline}. ${product.description}` };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = find(slug);
  if (!product) notFound();

  const details = productDetails[slug] ?? {};
  const available = product.status === "available";
  const hero = product.image;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="grid-glow absolute inset-0 opacity-60" aria-hidden="true" />
        <HeroGroup className="shell relative flex flex-col items-center gap-5 pb-16 pt-20 text-center">
          <HeroItem>
            {available ? (
              <span className="tag-live">Available now{product.version ? ` — ${product.version}` : ""}</span>
            ) : (
              <span className="tag">Coming soon</span>
            )}
          </HeroItem>
          <HeroItem>
            {hasAppTitle(slug) ? (
              <AppTitle slug={slug} name={product.name} />
            ) : (
              <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">{product.name}</h1>
            )}
          </HeroItem>
          <HeroItem>
            <p className="max-w-2xl text-lg text-muted sm:text-xl">{product.tagline}</p>
          </HeroItem>
          {product.keyFeatures?.length > 0 && (
            <HeroItem>
              <ul className="flex max-w-3xl flex-wrap justify-center gap-2" aria-label="Key features">
                {product.keyFeatures.map((f) => (
                  <li
                    key={f}
                    className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-foreground sm:text-sm"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </HeroItem>
          )}
          <HeroItem>
            <p className="text-sm font-medium text-accent-2">
              Free · no account or sign-up required{product.sourceUrl ? " · open source" : ""}
            </p>
          </HeroItem>
          <HeroItem className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <DownloadButton product={product} />
            {product.sourceUrl && (
              <a href={product.sourceUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                <Icon name="github" className="h-4 w-4" /> Source code
              </a>
            )}
            {available && feedbackUrl(product) && (
              <a href={feedbackUrl(product)} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <Icon name="chat" className="h-4 w-4" /> Feedback &amp; bugs
              </a>
            )}
            <Link href={seriesOf(product)?.href ?? "/plugins"} className="btn-secondary">
              More {seriesOf(product)?.title ?? "apps"}
            </Link>
          </HeroItem>
          {product.statusNote && !available && (
            <HeroItem>
              <p className="max-w-xl text-sm text-muted">{product.statusNote}</p>
            </HeroItem>
          )}
        </HeroGroup>

        {hero && (
          <Reveal y={40} className="shell relative pb-20">
            <div className="frame">
              <Image
                src={asset(hero.src)}
                alt={hero.alt}
                width={hero.width}
                height={hero.height}
                priority
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        )}
      </section>

      <SoundPreview slug={slug} name={product.name} />
      <Overview details={details} />
      <Highlights details={details} />
      {slug === "atinamatic-omni" && <TechTeaser />}
      {/* Gallery: skip the screenshot already shown at the top of the page */}
      <GallerySection
        details={{ ...details, gallery: (details.gallery ?? []).filter((g) => g.src !== hero?.src) }}
        name={product.name}
      />
      <Specs details={details} />
      <Install details={details} />
      <Changelog details={details} />
      <Credits details={details} />
      {product.builtOnNam && <BuiltOnNam name={product.name} />}

      {/* Closing call to action */}
      <section className="grid-glow">
        <Reveal className="shell flex flex-col items-start gap-6 py-24" as="div">
          <h2 className="max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {available ? `Get ${product.name}.` : `${product.name} is coming soon.`}
          </h2>
          <p className="max-w-lg text-muted">
            {available
              ? site.distribution
              : "It's free when it lands. Bookmark this page and check back: the download appears here as soon as it's ready."}
          </p>
          <div className="flex flex-wrap gap-3">
            {available ? (
              <>
                <DownloadButton product={product} />
                {product.sourceUrl && (
                  <a href={product.sourceUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                    <Icon name="github" className="h-4 w-4" /> Source code
                  </a>
                )}
                {feedbackUrl(product) && (
                  <a href={feedbackUrl(product)} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <Icon name="chat" className="h-4 w-4" /> Feedback &amp; bugs
                  </a>
                )}
              </>
            ) : null}
            <Link href={seriesOf(product)?.href ?? "/plugins"} className="btn-secondary">
              More {seriesOf(product)?.title ?? "apps"}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
