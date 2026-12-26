import { asset, site } from "@/lib/site";

export const metadata = {
  title: "Legal & trademarks",
  description: `Trademark notices for ${site.name} software, and how this site counts visits.`,
};

export default function LegalPage() {
  return (
    <section className="py-20">
      <div className="shell max-w-2xl">
        <span className="eyebrow">Legal</span>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight">Legal &amp; trademarks</h1>

        <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight">ASIO</h2>
        <div className="mt-4 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/brand/asio-compatible-logo.png")}
            alt="ASIO compatible"
            width={120}
            height={112}
            style={{ width: 120, height: "auto" }}
          />
          <p className="text-muted">
            ASIO is a trademark of Steinberg Media Technologies GmbH, registered in Europe and other countries.
          </p>
        </div>

        <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight">Other names</h2>
        <p className="mt-4 text-muted">
          VST is a registered trademark of Steinberg Media Technologies GmbH. Audio Units, macOS and Logic are
          trademarks of Apple Inc. Windows is a trademark of Microsoft Corporation. Other product and company names
          mentioned on this site are the property of their respective owners and are used only to describe
          compatibility.
        </p>

        <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight">Visitor statistics</h2>
        <p className="mt-4 text-muted">
          This site counts page visits and download clicks, so I can see which apps people are interested in. It uses{" "}
          <a
            href="https://www.goatcounter.com/help/privacy"
            target="_blank"
            rel="noreferrer"
            className="text-accent-2 underline underline-offset-4"
          >
            GoatCounter
          </a>
          , which sets no cookies. It records totals for things like the page, the site you came from, browser, system,
          language, screen size and country. Your IP address is used to work out the country and to avoid counting you
          twice, and GoatCounter does not save it.
        </p>
      </div>
    </section>
  );
}
