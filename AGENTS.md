# Eagle Eye website

Eagle Eye is a Nigerian health technology company. This repository contains its public website for Eagle Lens, portable retinal imaging, AI-assisted screening, and partnerships. The site explains the screening workflow and directs visitors to the dashboard or a partnership email.

## Development

- The production site uses the Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, and Lucide icons. The `@/` import alias resolves to the repository root.
- Use the pnpm version pinned in `package.json`. Install with `pnpm install --frozen-lockfile`, run `pnpm dev`, and open `http://localhost:3000`. Use `pnpm build` and then `pnpm start` to check a production build locally.
- A build can pass with TypeScript errors because `next.config.mjs` sets `typescript.ignoreBuildErrors`. For TypeScript changes, also run `pnpm exec tsc --noEmit`. There are no dedicated lint or test scripts in `package.json`.
- `eagle-eye-ui/index.html` is the original standalone HTML prototype. It opens directly in a browser. Use the implementation in `app/`, `components/site/`, and `public/` as the source of truth for the current site.

## Routes and shared layout

`app/layout.tsx` supplies Manrope, global CSS, the sticky header, the main landmark, and the shared footer. It also renders structured data and enables Vercel Analytics when `NODE_ENV` is production.

| Route | Page file | Content in display order |
| --- | --- | --- |
| `/` | `app/page.tsx` | Hero → Trust Strip → Challenge → Eagle Lens → Workflow → Applications → Vision → Contact |
| `/eagle-lens` | `app/eagle-lens/page.tsx` | Eagle Lens → Applications → Contact |
| `/how-it-works` | `app/how-it-works/page.tsx` | Workflow → Contact |
| `/impact` | `app/impact/page.tsx` | Challenge → Contact |
| `/about` | `app/about/page.tsx` | Vision → Contact |
| `/partner` | `app/partner/page.tsx` | Contact |

Pages compose sections from `components/site/`. A section edit can affect several routes, so use the table to identify pages to check. The homepage has a visible hero H1. Interior pages use a visually hidden page H1 and reuse the sections' visible H2 headings.

- `header.tsx` is a client component. On the homepage, the header is transparent over the hero and becomes solid after 24 px of scroll or when the mobile menu opens. Interior routes start with a solid header. The mobile menu closes on Escape and after navigation.
- `brand.tsx` renders the home link and eagle mark for both header and footer. `footer.tsx` renders secondary navigation and the screening disclaimer.
- `lib/site-data.ts` owns navigation, footer links, partnership and login destinations, trust points, statistics, lens features, workflow steps, and application card data. Section-specific prose lives in the section components.
- The header partnership button links to `/partner`. The Contact button opens an email with a prefilled subject via `partnerMailto` in `lib/site-data.ts`. The inbox `hello@eagleeye.health` has an existing verification TODO.
- Login uses plain anchors to `/login`. `vercel.json` rewrites `/login` and its subpaths to the separately deployed dashboard. Check login on Vercel when touching this integration.

## Design and page composition

`app/globals.css` holds the visual system and section styles. Reuse `.shell`, `.section`, `.eyebrow`, `.lead`, and `.btn` where they fit. The site uses semantic CSS classes alongside Tailwind utilities. `components/ui/button.tsx` is a separate shadcn primitive. Marketing calls to action use the global `.btn` styles.

- **Palette and type.** Deep purple `#520090`, bright violet `#8100d4`, ink `#1d172b`, lilac `#eee7f8`, and off-white `#faf9fd`. Manrope uses weights 400–800. Large, tightly tracked headings, violet accents, and small uppercase section labels set the hierarchy.
- **Spacing and surfaces.** The shell is capped at 1200 px, with 34 px desktop side padding that drops to 24 px and then 20 px. Standard sections use 112 px vertical padding on desktop, 82 px at 800 px and below, and 72 px at 560 px and below. Split-photo sections have their own edge spacing. Cards and panels use rounded corners, light borders, and restrained shadows.
- **Hero and trust strip.** A full-viewport outreach photo sits under the sticky header. Dark gradients protect legibility for the lower-left headline and the two calls to action. A slim white trust strip follows.
- **Challenge.** A light section pairs the problem statement with a two-column stat grid and visible source. A wide community photo spans both columns beneath the copy and stats.
- **Eagle Lens.** The product section pairs left-aligned copy and icon feature rows with a full-bleed device photo on the right. A gradient blends the photo into the dark purple background.
- **Workflow and applications.** Capture, Analyze, Connect, and Care appear in numbered cards on a lavender background. The following white section uses two photo-led cards for community outreach and clinical workflows.
- **Vision, contact, and footer.** Vision mirrors the product section with a photo on the left and mission copy on the right. Contact uses a rounded lavender-to-white panel. The white footer has the brand, secondary links, and screening disclaimer.
- **Responsive behavior.** At 1050 px, desktop gaps tighten. At 800 px, the header switches to a mobile menu, the challenge and photo splits stack, workflow becomes two columns, and contact stacks. The product photo follows its copy, while the vision photo comes first. At 560 px, workflow and applications become single-column, the contact button spans its panel, and footer links stack vertically.
- **Accessibility and motion.** Preserve the heading hierarchy, descriptive image alt text, focus-visible styles, navigation labels and states, and the reduced-motion media query. Check contrast over photo crops and test the mobile menu with the keyboard when changing navigation.

## Images and assets

- `public/img/` holds the runtime WebP variants. Live sections use native responsive images with explicit `srcSet` and `sizes`, high fetch priority for the home hero, and lazy loading for section photos below it. Next image optimization is disabled in `next.config.mjs`.
- The main image sets are `hero-outreach` for the hero, `community-women` for Challenge, `eagle-lens` for the product, `community-glasses` and `clinic-workflow` for Applications, and `our-vision` for Vision. When replacing a photo, update its variants, alt text, and any declared dimensions, and verify the object position on wide and narrow screens.
- `design-assets/originals/` holds source photography. `public/eagle-mark.webp` is the header and footer mark. `public/logo.png` is referenced by structured data. Favicons, Apple icon, and social preview images live under `app/`. Manifest icons live under `public/`.

## SEO, content, and verification

- `lib/seo.ts` defines the canonical origin (`https://www.eagleeyetech.org`), default metadata, structured data, and the `pageMetadata` helper for interior routes. Keep route canonicals and `app/sitemap.ts` aligned when changing public URLs.
- `app/robots.ts` blocks crawling on Vercel preview deployments. Indexable deployments exclude `/login` and `/api/` in robots rules. `GOOGLE_SITE_VERIFICATION` optionally adds the Search Console verification tag. `app/manifest.ts` defines the install metadata and icons.
- Verify figures against their primary source when updating impact copy. The displayed source in `lib/site-data.ts` names the WHO fact sheet, while the preceding code comment names a Nigerian survey. Reconcile both when verifying the statistics. Keep screening claims consistent with the distinction between clinician support and professional diagnosis stated in the footer.
- For layout edits, check the affected routes on desktop and phone widths, including around the 800 px and 560 px breakpoints. Verify navigation, calls to action, and image crops when those areas change.
