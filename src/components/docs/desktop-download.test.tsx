// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DesktopDownload } from "./desktop-download";

const origin = "https://hast-desktop.fra1.digitaloceanspaces.com";
const arm = {
  version: "1.4.17", prerelease: false, platform: "darwin-arm64",
  url: `${origin}/desktop-v1.4.17/Hast.dmg`, bytes: 124761906,
};
const universal = {
  version: "1.4.10", prerelease: false, platform: "darwin-universal",
  url: `${origin}/desktop-v1.4.10/hast-desktop-v1.4.10-darwin-universal.dmg`, bytes: 395415364,
};

function showDownload(releases: unknown[]) {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ releases })));
  render(<DesktopDownload label="Download for macOS" appleSiliconLabel="Download for Apple silicon"
    intelLabel="Download for Intel" loading="Loading" unavailable="Unavailable" />);
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("uses the Apple silicon URL from the index and keeps the Intel-compatible download", async () => {
  showDownload([arm, universal]);

  expect((await screen.findByRole("link", { name: "Download for Apple silicon" })).getAttribute("href")).toBe(arm.url);
  expect(screen.getByRole("link", { name: "Download for Intel" }).getAttribute("href")).toBe(universal.url);
});

it("shows one download when the newest stable release supports both chips", async () => {
  showDownload([{ ...universal, prerelease: true }, universal]);

  expect((await screen.findByRole("link", { name: "Download for macOS" })).getAttribute("href")).toBe(universal.url);
  expect(screen.getAllByRole("link")).toHaveLength(1);
});
