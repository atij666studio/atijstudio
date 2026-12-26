"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { asset, site } from "@/lib/site";

// Visitor numbers, via GoatCounter (no cookies). Dashboard:
// https://<site.goatcounter>.goatcounter.com
//
//  - public/count.js is GoatCounter's own script (ISC licence), hosted here so
//    counting does not depend on their server for it.
//  - count.js counts the first page by itself; moving between pages doesn't
//    reload the site, so later pages are counted here.
//  - A click on a release file is counted as the event "download/<repo>/<file>".
//  - To leave your own browser out, open the site once with #toggle-goatcounter
//    at the end of the address. Local test servers are never counted.

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function currentPath() {
  const path = window.location.pathname;
  return (path.startsWith(basePath) ? path.slice(basePath.length) : path) || "/";
}

// Has to be set before count.js loads.
if (typeof window !== "undefined") {
  window.goatcounter = { ...window.goatcounter, path: currentPath };
}

function countDownload(event) {
  // 0 = normal click, 1 = middle click (new tab)
  if (event.button > 1) return;
  const link = event.target.closest?.("a[href]");
  const file = link?.href.match(/^https:\/\/github\.com\/atij666studio\/([^/]+)\/releases\/download\/[^/]+\/([^/?#]+)/);
  if (!file) return;
  const path = `download/${file[1]}/${decodeURIComponent(file[2])}`;
  window.goatcounter?.count?.({ path, title: path, event: true });
}

export default function VisitorCount() {
  const pathname = usePathname();
  const lastPath = useRef(pathname);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    // Short wait so the new page's title is in place.
    const path = currentPath();
    setTimeout(() => window.goatcounter?.count?.({ path }), 300);
  }, [pathname]);

  useEffect(() => {
    document.addEventListener("click", countDownload, true);
    document.addEventListener("auxclick", countDownload, true);
    return () => {
      document.removeEventListener("click", countDownload, true);
      document.removeEventListener("auxclick", countDownload, true);
    };
  }, []);

  return (
    <Script
      src={asset("/count.js")}
      data-goatcounter={`https://${site.goatcounter}.goatcounter.com/count`}
      strategy="afterInteractive"
    />
  );
}
