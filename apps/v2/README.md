# Cnippet UI — site and registry

The source for [ui.cnippet.dev](https://ui.cnippet.dev): docs site plus the shadcn registry that serves every component.

164 components (69 core · 51 motion · 44 charts), built on Base UI and Tailwind CSS. You copy them into your repo as plain source. There is no npm package; the registry is the only way to install.

## Install a component

```bash
npx shadcn@latest add @cnippet/button
npx shadcn@latest add @cnippet/ui   # all core components
```

AI tools can read [`/llms.txt`](https://ui.cnippet.dev/llms.txt) and [`/llms-full.txt`](https://ui.cnippet.dev/llms-full.txt).

## Where things live

| Path | What |
|---|---|
| `registry/default/ui` | Core components |
| `registry/default/motion` | Motion components |
| `registry/default/charts` | Charts |
| `registry/default/*-variants`, `variants` | Examples shown on docs pages |
| `registry/registry-*.ts` | Registry item definitions (site counts come from these) |
| `content/` | Docs pages (MDX, Fumadocs) |
| `public/r` | Built registry JSON, output of `registry:build` |

## Develop

```bash
bun install
bun dev               # http://localhost:4000
bun registry:build    # rebuild public/r after changing registry items
bun check-types
bun lint
```

## Licence

MIT. See [LICENSE](../../LICENSE).
