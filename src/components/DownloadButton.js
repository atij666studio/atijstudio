"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icons";

// The download button used everywhere a product can be downloaded.
//
//  - product.releaseRepo ("owner/repo"): clicking opens a window listing every
//    file in that repo's latest GitHub Release, grouped by platform. Each link
//    downloads the file directly; visitors never see the GitHub page. A new
//    release shows up automatically, no website change needed.
//  - product.downloadUrl: a plain direct link.
//  - neither, or not "available": a disabled "coming soon" button.

const PLATFORMS = [
  { key: "Windows", title: "Windows (64-bit)", match: /windows|win64|win-?x64|\.exe$|\.msi$/i },
  { key: "macOS", title: "macOS (Apple Silicon + Intel)", match: /mac|osx|darwin|\.dmg$|\.pkg$/i },
  // any Linux file that isn't ARM (e.g. "App-1.0-Linux.zip"), and Debian packages ("app_1.0_amd64.deb")
  { key: "Linux x86_64", title: "Linux x86_64", match: /^(?:(?=.*linux)(?!.*(?:arm64|aarch64)).*|.*_amd64\.deb|(?!.*(?:arm64|aarch64)).*\.appimage)$/i },
  { key: "Linux ARM64", title: "Linux ARM64 (e.g. Raspberry Pi 5)", match: /^(?=.*linux)(?=.*(arm64|aarch64)).*/i },
  { key: "User manual", title: "User manual", match: /\.pdf$/i, docs: true },
];

// All-in-one installers (e.g. the ONE KNOB Series Setup.exe / .pkg / Linux
// archive with install.sh) are shown first; when a group has many single
// files (one per plug-in) they're folded under "Individual plug-ins".
// Auto-updater files (electron-builder): not for people to download.
const isUpdaterFile = (name) => /\.(blockmap|yml)$|-mac\.zip$/i.test(name);

const isBundle = (name) => /setup\.exe$|installer\.pkg$|\.pkg$|\.tar\.gz$|\.deb$/i.test(name);
const FOLD_AFTER = 6;

// "NeuralStage-v0.3.0-Linux-ARM64-AppImage.zip"  -> "AppImage"
// "AtiNAMatiC-Boost-v1.0.0-Windows-x64.zip"       -> "Boost"
function describe(name, platform) {
  if (/\.pdf$/i.test(name)) return "User manual (PDF)";
  if (/\.(exe|pkg)$/i.test(name) && isBundle(name)) return "Installer: tick what you want to install";
  if (/\.tar\.gz$/i.test(name)) return "Everything + install script (asks what to install)";
  if (/\.deb$/i.test(name)) return "Debian / Ubuntu package (.deb)";
  platform = platform.split(" ")[0];
  const parts = name.replace(/\.(zip|exe|dmg|pkg|msi|appimage|tar\.gz|deb|rpm)$/i, "").split("-");
  const words = parts.filter((p) => !/^v?\d+(\.\d+)+$/i.test(p) && p.toLowerCase() !== platform.toLowerCase());
  const nice = { setup: "Installer", manual: "Manual install", standalone: "Standalone app", appimage: "AppImage" };
  const arch = /^(x64|x86_64|amd64|arm64|aarch64|universal)$/i;
  // drop the product prefix (first word) and the architecture, map the rest to friendly labels
  const label = words
    .slice(1)
    .filter((w) => !arch.test(w))
    .map((w) => nice[w.toLowerCase()] ?? w)
    .join(" · ");
  // "App-1.0-Windows.zip": a portable copy of everything
  return label || (/\.zip$/i.test(name) ? "Portable zip: everything, no installer" : "");
}

function FileList({ files, highlight = false, nested = false }) {
  return (
    <ul
      className={`divide-y divide-border ${nested ? "border-t border-border" : "mt-2 rounded-xl border"} ${
        highlight ? "border-accent/50 bg-accent/5" : "border-border"
      }`}
    >
      {files.map((f) => (
        <li key={f.name}>
          <a
            href={f.url}
            className="flex items-center justify-between gap-4 px-4 py-3 text-sm transition-colors hover:bg-surface-2"
          >
            <span>
              <span className="font-medium text-foreground">{f.label || f.name}</span>
              <span className="block text-xs text-muted">{f.name}</span>
            </span>
            <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
              {formatSize(f.size)} <Icon name="download" className="h-4 w-4 text-accent-2" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function formatSize(bytes) {
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function guessPlatform() {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/Windows/i.test(ua)) return "Windows";
  if (/Mac/i.test(ua)) return "macOS";
  if (/Linux/i.test(ua)) return "Linux";
  return null;
}

export default function DownloadButton({ product, className = "btn-primary" }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState({ status: "idle" }); // idle | loading | ready | error
  const available = product.status === "available";
  const label = `Download ${product.name} — Free`;

  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  async function openPicker() {
    setOpen(true);
    if (state.status === "ready" || state.status === "loading") return;
    setState({ status: "loading" });
    try {
      const res = await fetch(`https://api.github.com/repos/${product.releaseRepo}/releases/latest`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
      const release = await res.json();
      // A product can rename a group (product.downloadTitles: { macOS: "..." }) or
      // label its files (product.downloadLabels: [["text in the name", "label"], ...]).
      const labelFor = (name, platform) =>
        product.downloadLabels?.find(([part]) => name.toLowerCase().includes(part.toLowerCase()))?.[1] ??
        describe(name, platform);
      const groups = PLATFORMS.map((p) => ({
        platform: p.key,
        title: product.downloadTitles?.[p.key] ?? p.title,
        files: (release.assets ?? [])
          .filter((a) => !isUpdaterFile(a.name) && p.match.test(a.name))
          .map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size, label: labelFor(a.name, p.key) })),
      })).filter((g) => g.files.length);
      setState({ status: "ready", version: release.tag_name, date: release.published_at, groups });
    } catch {
      setState({ status: "error" });
    }
  }

  if (!available || (!product.releaseRepo && !product.downloadUrl)) {
    return (
      <span className={`${className} cursor-not-allowed opacity-50`} aria-disabled="true">
        {available ? "Download — coming soon" : "Coming soon"} <Icon name="download" className="h-4 w-4" />
      </span>
    );
  }

  if (!product.releaseRepo) {
    return (
      <a href={product.downloadUrl} className={className}>
        {label} <Icon name="download" className="h-4 w-4" />
      </a>
    );
  }

  const mine = guessPlatform();
  const isMine = (key) => Boolean(mine) && key.startsWith(mine);
  const groups =
    state.status === "ready"
      ? [...state.groups].sort((a, b) => isMine(b.platform) - isMine(a.platform))
      : [];

  return (
    <>
      <button type="button" onClick={openPicker} className={className}>
        {label} <Icon name="download" className="h-4 w-4" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Download ${product.name}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="text-foreground max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-surface p-6 text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold">Download {product.name}</h2>
                {state.status === "ready" && (
                  <p className="mt-1 text-sm text-muted">
                    {state.version} · released{" "}
                    {new Date(state.date).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}{" "}
                    · free, no sign-up
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full bg-surface-2 p-2 text-foreground hover:text-accent-2"
                aria-label="Close"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>

            {state.status === "loading" && <p className="mt-6 text-sm text-muted">Fetching the latest builds…</p>}

            {state.status === "error" && (
              <p className="mt-6 text-sm text-muted">
                Couldn&apos;t load the list of builds right now.{" "}
                <a
                  href={`https://github.com/${product.releaseRepo}/releases/latest`}
                  className="text-accent-2 underline underline-offset-4"
                >
                  Open the downloads page instead
                </a>
                .
              </p>
            )}

            {state.status === "ready" && groups.length === 0 && (
              <p className="mt-6 text-sm text-muted">No builds have been published yet. Check back soon.</p>
            )}

            {groups.map((g) => {
              const bundles = g.files.filter((f) => isBundle(f.name));
              const singles = g.files.filter((f) => !isBundle(f.name));
              const fold = singles.length > FOLD_AFTER;
              return (
                <div key={g.platform} className="mt-6">
                  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted">
                    {g.title}
                    {isMine(g.platform) && <span className="tag-live normal-case tracking-normal">Your system</span>}
                  </h3>
                  {bundles.length > 0 && <FileList files={bundles} highlight />}
                  {singles.length > 0 &&
                    (fold ? (
                      <details className="mt-2 rounded-xl border border-border">
                        <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-foreground hover:bg-surface-2">
                          Individual plug-ins ({singles.length})
                          <span className="ml-2 text-xs font-normal text-muted">one zip each, every format + manual</span>
                        </summary>
                        <FileList files={singles} nested />
                      </details>
                    ) : (
                      <FileList files={singles} />
                    ))}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
