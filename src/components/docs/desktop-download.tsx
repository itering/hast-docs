"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import styles from "./desktop-download.module.css";

const releaseOrigin = "https://hast-desktop.fra1.digitaloceanspaces.com";

type Installer = {
  url: string;
  version: string;
  bytes: number;
  platform: "darwin-arm64" | "darwin-universal";
};

function selectInstallers(releases: unknown): Installer[] {
  if (!Array.isArray(releases)) return [];

  // The index orders stable releases from newest to oldest.
  const stable: Installer[] = releases.filter((release) =>
    release?.prerelease === false &&
    (release.platform === "darwin-arm64" || release.platform === "darwin-universal") &&
    typeof release.version === "string" && /^\d+\.\d+\.\d+$/.test(release.version) &&
    typeof release.url === "string" &&
    release.url.startsWith(`${releaseOrigin}/`) && release.url.endsWith(".dmg") &&
    Number.isSafeInteger(release.bytes) && release.bytes > 0
  );
  const latest = stable[0];
  if (!latest) return [];
  if (latest.platform === "darwin-universal") return [latest];

  const intel = stable.find((release) => release.platform === "darwin-universal");
  return intel ? [latest, intel] : [latest];
}

export function DesktopDownload({ label, appleSiliconLabel, intelLabel, loading, unavailable }: {
  label: string;
  appleSiliconLabel: string;
  intelLabel: string;
  loading: string;
  unavailable: string;
}) {
  const [installers, setInstallers] = useState<Installer[]>();

  useEffect(() => {
    const request = new AbortController();

    async function loadInstaller() {
      try {
        const response = await fetch(`${releaseOrigin}/releases.json`, { signal: request.signal });
        if (!response.ok) throw new Error("Could not load the Desktop release index.");

        const { releases } = await response.json();
        setInstallers(selectInstallers(releases));
      } catch {
        if (!request.signal.aborted) setInstallers([]);
      }
    }

    void loadInstaller();
    return () => request.abort();
  }, []);

  const platformLabels = {
    "darwin-arm64": appleSiliconLabel,
    "darwin-universal": installers?.length === 1 ? label : intelLabel,
  };

  return (
    <div className={styles.panel}>
      {installers?.length ? installers.map((installer) => (
        <div className={styles.installer} key={installer.url}>
          <a className={styles.link} href={installer.url}>
            <Download aria-hidden="true" size={18} />
            {platformLabels[installer.platform]}
          </a>
          <span className={styles.details}>
            v{installer.version} · {Math.round(installer.bytes / 1_000_000)} MB · .dmg
          </span>
        </div>
      )) : <span className={styles.details} role="status">{installers ? unavailable : loading}</span>}
    </div>
  );
}
