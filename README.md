# geovii.dev

Personal site of George Vekios, Member of Technical Staff at the CDAO. It's built as a "Ledger + Living Lattice": warm charcoal, hairline rules, ivory type, one amber signal, and a 216-point canvas figure that morphs between seven forms.

## Develop

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build
```

## Structure

| Path | Purpose |
| --- | --- |
| `src/app/page.tsx` | Landing page: identity, lattice, three-pillar index |
| `src/app/{experience,focus,projects,resume,contact}` | Subpages (`/about` redirects to `/experience`) |
| `src/app/projects/[slug]` | Statically generated case studies |
| `components/visual/LivingLattice.tsx` | HiDPI canvas point cloud with staggered morphing and a reduced-motion fallback |
| `components/visual/lattice-forms.ts` | The seven 216-point forms |
| `components/visual/LatticeIndex.tsx` | Ruled index that drives the lattice (hover, focus, tap, idle cycle) |
| `components/site/*` | Header, footer, shell, copy-email, print button |
| `data/*.ts` | Site, experience, and case-study content (single source for pages and résumé) |

Fonts load through `next/font/google`: Newsreader (display), Geist (body), Geist Mono (labels).
