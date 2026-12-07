import Link from "next/link";
import { asset } from "@/lib/site";

// The old address of AtiNAMatiC MIDI Extract's page: sends links from before the
// rename to the new one (a static site can't redirect on the server).
const target = "/plugins/atinamatic-midi-extract/";

export const metadata = {
  title: "AtiNAMatiC MIDI Extract",
  robots: { index: false },
};

export default function MovedPage() {
  return (
    <section className="shell py-24">
      <meta httpEquiv="refresh" content={`0; url=${asset(target)}`} />
      <p className="text-lg">
        This page has moved to{" "}
        <Link href={target} className="underline underline-offset-4">
          AtiNAMatiC MIDI Extract
        </Link>
        .
      </p>
    </section>
  );
}
