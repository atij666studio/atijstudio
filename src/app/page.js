import Image from "next/image";
import Link from "next/link";
import SignalChain from "@/components/SignalChain";
import StudioScene from "@/components/StudioScene";
import DownloadButton from "@/components/DownloadButton";
import { Icon } from "@/components/Icons";
import { HeroGroup, HeroItem, Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import ScrollCue from "@/components/motion/ScrollCue";
import SupportButton from "@/components/SupportButton";
import { asset, availableFirst, feedbackUrl, products, site, technology } from "@/lib/site";

const flagship = products.find((p) => p.featured);
const otherProducts = availableFirst(products.filter((p) => !p.featured));
const released = availableFirst(products.filter((p) => p.status === "available" && feedbackUrl(p)));

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="grid-glow relative border-b border-border">
        <div className="shell grid items-center gap-10 py-20 md:py-28 lg:grid-cols-[1.15fr_0.85fr]">
        <HeroGroup className="flex flex-col items-start gap-6">
          <HeroItem>
            <span className="eyebrow">Free guitar, mixing &amp; mastering plugins</span>
          </HeroItem>
          <HeroItem>
            <h1 className="max-w-3xl font-display text-5xl leading-tight text-balance sm:text-6xl md:text-7xl">
              Amp models that <span className="text-gradient">turn like a real amp</span> — not a preset switcher.
            </h1>
          </HeroItem>
          <HeroItem>
            <p className="max-w-xl text-lg text-muted">{site.description}</p>
          </HeroItem>
          <HeroItem className="mt-2 flex flex-wrap gap-3">
            <Link href="/technology" className="btn-primary">
              See how it works <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
            <Link href="/plugins" className="btn-secondary">
              Explore plugins
            </Link>
          </HeroItem>
        </HeroGroup>
          <StudioScene say="Plug in. It's free!" />
        </div>
        <ScrollCue className="absolute bottom-8 left-0 right-0 hidden sm:flex" />
      </section>

      <SignalChain />

      {/* Acknowledgement: NAM and TONE3000 */}
      <section id="built-on" className="scroll-mt-20 border-b border-border bg-surface/40 py-24">
        <div className="shell">
          <Reveal className="max-w-3xl">
            <span className="eyebrow">Built on the work of others</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              None of this exists without <span className="text-gradient">NAM</span> and{" "}
              <span className="text-gradient">TONE3000</span>.
            </h2>
            <p className="mt-4 text-lg text-muted">
              Almost everything on this site stands on two things we didn&apos;t make: an open-source amp modeling project, and
              the community that fills it with tone. Parametric NAM is our own addition, but it was only possible
              because they came first.
            </p>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-5 md:grid-cols-2">
            <RevealItem>
              <div className="card flex h-full flex-col">
                <span className="text-sm text-accent-2">by Steven Atkinson</span>
                <h3 className="mt-2 font-display text-xl font-semibold">Neural Amp Modeler (NAM)</h3>
                <p className="mt-3 flex-1 text-sm text-muted">
                  The open-source project that made neural amp capture something anyone can do: record an amp, train a
                  model, play it anywhere. Our apps play NAM captures with Steven&apos;s NeuralAmpModelerCore, and Parametric NAM is built on top of NAM&apos;s ideas and tools.
                </p>
                <a
                  href="https://github.com/sdatkinson/neural-amp-modeler"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-accent-2"
                >
                  NAM on GitHub <Icon name="external" className="h-4 w-4" />
                </a>
              </div>
            </RevealItem>
            <RevealItem>
              <div className="card flex h-full flex-col">
                <span className="text-sm text-accent-2">and its community</span>
                <h3 className="mt-2 font-display text-xl font-semibold">TONE3000</h3>
                <p className="mt-3 flex-1 text-sm text-muted">
                  Thousands of captures of amps, pedals and outboard gear, shared freely by players and tone-makers
                  around the world. Several of our apps let you browse and load them from inside the app, and the
                  sounds you hear from them are largely the work of the people who made those captures.
                </p>
                <a
                  href="https://www.tone3000.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-accent-2"
                >
                  Visit TONE3000 <Icon name="external" className="h-4 w-4" />
                </a>
              </div>
            </RevealItem>
          </RevealGroup>

          <Reveal delay={0.1} className="mt-10 max-w-3xl">
            <p className="flex gap-3 text-muted">
              <Icon name="heart" className="mt-0.5 h-5 w-5 shrink-0 text-accent-2" />
              <span>
                Our apps are free because theirs are. If these tools help you, please support the projects underneath
                them too: star NAM on GitHub, share your captures on TONE3000, and credit the capture makers whose
                tones you use.
              </span>
            </p>
            <p className="mt-6 text-xs text-muted/80">
              ATIJ STUDIO is an independent developer and isn&apos;t affiliated with or endorsed by the Neural Amp
              Modeler project or TONE3000.{" "}
              <Link href="/about#thanks" className="underline underline-offset-2 hover:text-foreground">
                Everything else we build on
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why it's free */}
      <section id="why-free" className="scroll-mt-20 border-b border-border py-24">
        <div className="shell">
          <Reveal className="max-w-3xl">
            <span className="eyebrow">Why it&apos;s free</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Free, with no catch.</h2>
            <div className="mt-6 flex flex-col gap-5 text-lg text-muted">
              <p>
                I&apos;m one person building these in my spare time, alongside a full-time job. This isn&apos;t how I
                make a living, and I don&apos;t want to sell tools back to the community that made them possible.
              </p>
              <p>
                Neural Amp Modeler is free. Thousands of the captures on TONE3000 are free. I learned from all of it and
                built on top of it, so giving my apps away is the honest way to give something back.
              </p>
              <p>
                <span className="text-foreground">Free means free:</span> no trial, no time limit, no locked features,
                no account and no email sign-up. Download it and play.
              </p>
              <p>
                <span className="text-foreground">Free doesn&apos;t mean rushed.</span> None of these apps were
                knocked together in a few days or weeks. Most took months to build, and some took a couple of years,
                with a long stretch of testing on my own rigs before I called them ready.
              </p>
              <p>
                Some of the apps are new, and on my own I can&apos;t test every computer, DAW and audio interface out
                there. If something breaks or could be better, a bug report or an idea through the feedback forms is
                the most useful thing you can give back.
              </p>
              <p>
                If you&apos;d like to chip in, tips through{" "}
                <span className="text-foreground">Show your support</span> are welcome and go into building more.
                They&apos;re never required and don&apos;t unlock anything.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
            <a href="#feedback" className="btn-primary">
              Send feedback <Icon name="arrow-right" className="h-4 w-4" />
            </a>
            <SupportButton align="left" className="btn-secondary" />
          </Reveal>
        </div>
      </section>

      {/* Technology teaser */}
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
            <Link
              href="/technology"
              className="mt-10 inline-flex items-center gap-1 text-sm text-muted hover:text-foreground"
            >
              Read the full technical breakdown <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Flagship product */}
      {flagship && (
        <section id="featured" className="scroll-mt-20 border-b border-border py-24">
          <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <Reveal>
              {flagship.status === "available" ? (
                <span className="tag-live">Available now</span>
              ) : (
                <span className="tag">Coming soon</span>
              )}
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                {flagship.name}{" "}
                {flagship.status === "available" && flagship.version && (
                  <span className="text-muted font-normal">{flagship.version}</span>
                )}
              </h2>
              <p className="mt-3 text-lg text-muted">{flagship.tagline}</p>
              {flagship.price && <p className="mt-2 text-sm font-medium text-accent-2">{flagship.price}</p>}
              <p className="mt-4 max-w-lg text-sm text-muted">{flagship.description}</p>
              {flagship.status !== "available" && flagship.statusNote && (
                <p className="mt-3 max-w-lg text-sm text-accent-2">{flagship.statusNote}</p>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                {flagship.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <DownloadButton product={flagship} />
                {flagship.slug && (
                  <Link href={`/plugins/${flagship.slug}`} className="btn-secondary">
                    Learn more <Icon name="arrow-right" className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </Reveal>

            {flagship.image && (
              <Reveal delay={0.1} y={32} className="frame rotate-1">
                <Image
                  src={asset(flagship.image.src)}
                  alt={flagship.image.alt}
                  width={flagship.image.width}
                  height={flagship.image.height}
                  className="h-auto w-full"
                />
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* More from the studio */}
      <section className="border-b border-border py-24">
        <div className="shell">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Plugins</span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight">More from the studio.</h2>
            </div>
            <Link
              href="/plugins"
              className="hidden text-sm text-muted hover:text-foreground sm:inline-flex sm:items-center sm:gap-1"
            >
              See all plugins <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-3">
            {otherProducts.map((product) => (
              <RevealItem key={product.name}>
                <Link
                  href={`/plugins/${product.slug}`}
                  className="card block h-full transition-all duration-300 hover:-translate-y-1 hover:-rotate-1"
                >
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
                {product.status === "available" ? (
                  <span className="tag-live">Available now</span>
                ) : (
                  <span className="tag">Coming soon</span>
                )}
                <h3 className="mt-4 font-display text-lg font-semibold">{product.name}</h3>
                <p className="mt-2 text-sm text-muted">{product.tagline}</p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Feedback */}
      <section id="feedback" className="scroll-mt-20 border-b border-border py-24">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Feedback</span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight">Found a bug? Have an idea?</h2>
            <p className="mt-4 text-muted">
              Tell us. Each app has a short form for bug reports and one for feedback and feature ideas. Posts are
              public, so other players can add to them and see when something&apos;s fixed. You&apos;ll need a free
              GitHub account to post.
            </p>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {released.map((product) => (
              <RevealItem key={product.slug}>
                <a
                  href={feedbackUrl(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card flex h-full items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-1 hover:-rotate-1"
                >
                  <span>
                    <span className="block font-display font-semibold">{product.name}</span>
                    <span className="mt-1 block text-xs text-muted">Report a bug or share feedback</span>
                  </span>
                  <Icon name="external" className="h-4 w-4 shrink-0 text-muted" />
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Stay in the loop */}
      <section className="grid-glow">
        <Reveal className="shell flex flex-col items-start gap-6 py-24 text-left" as="div">
          <h2 className="max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Still tinkering. More soon.
          </h2>
          <p className="max-w-lg text-muted">
            New apps and updates land on this site first. Bookmark it (Ctrl+D, or Cmd+D on a Mac) and check back now
            and then. No mailing list, no sign-up.
          </p>
          <Link href="/plugins" className="btn-primary">
            Browse all plugins <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
