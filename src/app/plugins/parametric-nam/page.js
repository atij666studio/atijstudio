import Link from "next/link";
import { asset } from "@/lib/site";

// The old address of AtiNAMatiC Omni's page: sends links from before the
// rename to the new one (a static site can't redirect on the server).
const target = "/plugins/atinamatic-omni/";

export const metadata = {
  title: "AtiNAMatiC Omni",
  robots: { index: false },
};

export default function MovedPage() {
  return (
    <section className="shell py-24">
      <meta httpEquiv="refresh" content={`0; url=${asset(target)}`} />
      <p className="text-lg">
        This page has moved to{" "}
        <Link href={target} className="underline underline-offset-4">
          AtiNAMatiC Omni
        </Link>
        .
      </p>
    </section>
  );
}
