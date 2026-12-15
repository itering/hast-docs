// Copies the shared Hast design system into this repository and verifies the copy.
//
//   node scripts/sync-hast-design.ts --from ../hast-mono [--ref origin/main]
//   node scripts/sync-hast-design.ts --check
//
// The Hast monorepo is private, so Docs keeps a reviewed copy of the shared
// tokens, fonts and wordmarks instead of depending on it at build time. Sync
// reads files from a Git ref (not the working tree), records that commit and a
// hash of every file in vendor/hast-design/SOURCE.json, and --check fails when
// a copied file no longer matches, so edits go to the monorepo first.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const manifestPath = 'vendor/hast-design/SOURCE.json';
const files: Record<string, string> = {
  'vendor/hast-design/tokens.css': 'packages/design-tokens/src/tokens.css',
  'vendor/hast-design/colors.css': 'packages/design-tokens/src/colors.css',
  'public/fonts/Manrope-Variable.ttf': 'assets/fonts/Manrope-Variable.ttf',
  'public/fonts/Manrope-OFL.txt': 'assets/fonts/Manrope-OFL.txt',
  'public/fonts/JetBrainsMono-Latin-Variable.woff2': 'assets/fonts/JetBrainsMono-Latin-Variable.woff2',
  'public/fonts/JetBrainsMono-OFL.txt': 'assets/fonts/JetBrainsMono-OFL.txt',
  'public/brand/hast-text.svg': 'assets/brand/hast-text.svg',
  'public/brand/hast-text-white.svg': 'assets/brand/hast-text-white.svg',
};

type Manifest = { repository: string; commit: string; files: Record<string, { source: string; sha256: string }> };
const sha256 = (data: Buffer) => createHash('sha256').update(data).digest('hex');
const option = (name: string) => {
  const index = process.argv.indexOf(name);
  return index === -1 ? undefined : process.argv[index + 1];
};

if (process.argv.includes('--check')) {
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8')) as Manifest;
  const stale = [];
  for (const target of Object.keys(files)) {
    const expected = manifest.files[target]?.sha256;
    const actual = sha256(await readFile(target));
    if (expected !== actual) stale.push(target);
  }
  if (stale.length) {
    console.error(`Shared Hast design files differ from ${manifestPath}:\n  ${stale.join('\n  ')}\n` +
      'Change them in the Hast monorepo, then run: node scripts/sync-hast-design.ts --from <hast-mono>');
    process.exit(1);
  }
  console.log(`Shared Hast design files match itering/hast-mono@${manifest.commit.slice(0, 9)}.`);
} else {
  const from = option('--from');
  if (!from) throw new Error('Usage: node scripts/sync-hast-design.ts --from <hast-mono checkout> [--ref origin/main] | --check');
  const ref = option('--ref') ?? 'origin/main';
  const git = (...args: string[]) => execFileSync('git', ['-C', from, ...args], { maxBuffer: 64 * 1024 * 1024 });
  const commit = git('rev-parse', `${ref}^{commit}`).toString().trim();
  const manifest: Manifest = { repository: 'itering/hast-mono', commit, files: {} };
  for (const [target, source] of Object.entries(files)) {
    const data = git('show', `${commit}:${source}`);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, data);
    manifest.files[target] = { source, sha256: sha256(data) };
  }
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Copied ${Object.keys(files).length} files from itering/hast-mono@${commit.slice(0, 9)} (${ref}).`);
}
