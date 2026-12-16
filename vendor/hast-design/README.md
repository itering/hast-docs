# Shared Hast design system

These files are copied from the private Hast monorepo (`itering/hast-mono`) so
Docs uses the same tokens, colors, fonts and wordmarks as the Hast site and
products without a build-time dependency on that repository.

| Docs file | Source |
| --- | --- |
| `vendor/hast-design/tokens.css` | `packages/design-tokens/src/tokens.css` — type, spacing, radius, control, icon, motion scale |
| `vendor/hast-design/colors.css` | `packages/design-tokens/src/colors.css` — palettes and `--hast-color-*` aliases |
| `public/fonts/*` | `assets/fonts` — Manrope and JetBrains Mono with their OFL licenses |
| `public/brand/hast-text*.svg` | `assets/brand` — wordmarks for light and dark |

`SOURCE.json` records the source commit and a hash of every copied file.
`pnpm check` fails when a copy changes, so make design changes in the monorepo
and copy them here:

```sh
node scripts/sync-hast-design.ts --from ../hast-mono            # origin/main
node scripts/sync-hast-design.ts --from ../hast-mono --ref <ref>
```

`src/styles.css` maps the Docs roles (`--docs-*`) to these shared values. Do not
edit the copied files or add another palette in Docs.
