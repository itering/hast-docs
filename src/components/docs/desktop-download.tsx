"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import styles from "./desktop-download.module.css";

const releaseOrigin = "https://hast-desktop.fra1.digitaloceanspaces.com";

type Installer = { url: string; version: string; bytes: number };

export function DesktopDownload({ label, loading, unavailable }: {
  label: string;
  loading: string;
  unavailable: string;
}) {
  const [installer, setInstaller] = useState<Installer | null>();

  useEffect(() => {
    const request = new AbortController();

    async function loadInstaller() {
      try {
        const response = await fetch(`${releaseOrigin}/releases.json`, { signal: request.signal });
        if (!response.ok) throw new Error("Could not load the Desktop release index.");

        // The public index orders stable releases from newest to oldest.
        const { releases } = await response.json();
        const release = releases?.[0];
        if (
          release?.prerelease === false &&
          release.platform === "darwin-universal" &&
          typeof release.version === "string" && /^\d+\.\d+\.\d+$/.test(release.version) &&
          release.url === `${releaseOrigin}/desktop-v${release.version}/hast-desktop-v${release.version}-darwin-universal.dmg` &&
          Number.isSafeInteger(release.bytes) && release.bytes > 0
        ) {
          setInstaller({ url: release.url, version: release.version, bytes: release.bytes });
        } else {
          setInstaller(null);
        }
      } catch {
        if (!request.signal.aborted) setInstaller(null);
      }
    }

    void loadInstaller();
    return () => request.abort();
  }, []);

  return (
    <div className={styles.panel}>
      {installer ? (
        <a className={styles.link} href={installer.url}>
          <Download aria-hidden="true" size={18} />
          {label}
        </a>
      ) : null}
      <span className={styles.details} role="status">
        {installer ? `v${installer.version} · ${Math.round(installer.bytes / 1_000_000)} MB · .dmg`
          : installer === null ? unavailable : loading}
      </span>
    </div>
  );
}
