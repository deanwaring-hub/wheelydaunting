# Wheely Daunting

A static Astro site with Tailwind CSS: an adventure-led homepage, branded camouflage header/footer, responsive navigation and supporting page layouts. Original supplied branding stays in `starterFiles`; only selected assets are published.

## Develop

Use Node 22.24.0 or a compatible newer release.

```powershell
cd site
npm ci
npm run dev
```

`npm run check` checks Astro and TypeScript. `npm run build` checks and generates the static site in `site/dist`. `npm run preview` serves that build locally.

## Cloudflare Pages

Keep the existing `wheelydaunting` Pages project connected to the GitHub repository with:

- Production branch: `main`
- Automatic deployments: enabled
- Root directory: `site`
- Build command: `npm run build`
- Build output directory: `dist`
- Node version: `22.24.0` (also specified in `site/.node-version`)

No SSR adapter or Worker is required. Custom domains remain attached to this project: `wheelydaunting.org` and `www.wheelydaunting.org`. The `.com` redirect is configured separately in Cloudflare.

From the repository root, stage only intended changes, commit, then push:

```powershell
git add site README.md .gitignore
git commit -m "Update site"
git push
```

Cloudflare builds each push to `main`. Check the project's deployment status and the public site before considering an update live. Other branches may produce public preview deployments.

## Structure and accessibility

- `site/src/pages`: eight main page layouts, five adventure detail pages and four policy pages marked for review.
- `site/src/components/Header.astro`: smaller linked logo, larger rugged title and "Adaptability over Accessibility" tagline.
- `site/src/components/Navigation.astro`: shared links, current-page indication and progressively enhanced mobile disclosure.
- `site/src/data/adventures.ts`: adventure names and slugs shared by the dropdown, overview and generated detail pages.
- `site/src/data/socials.ts`: supplied Facebook, Instagram, YouTube and TikTok channel URLs.
- `site/src/components/SocialLinks.astro`: shared accessible social links, with visible platform names in the mobile menu.
- `site/src/components/Footer.astro`: shared footer with labelled social links, contact/policy links, copyright year and AbleWorks Digital credit.
- `site/src/components/LandscapeImage.astro`: responsive self-hosted photography.
- `site/src/components/AdventureCountdown.astro`: countdown shown only when an exact departure timestamp is supplied.
- `site/src/components/VideoPreview.astro`: channel preview now; click-to-load YouTube player when a video and local thumbnail are supplied.
- `site/src/data/homepage.ts`: team profiles, optional portraits/video and partner logos.
- `site/src/data/photos.ts`: photography descriptions, credits and licences.
- `site/src/content.config.ts`: validated journal content collection.
- `site/src/layouts/Layout.astro`: document metadata, skip link, main landmark and footer.
- `site/src/layouts/PageLayout.astro`: shared page heading and content panel.
- `site/src/styles/global.css`: Tailwind import, shared colour/font tokens, focus styles and decorative camouflage.
- `site/astro.config.mjs`: Tailwind's Vite plugin.
- `site/public`: selected branding, camouflage tile and self-hosted fonts with their Open Font Licenses.

## Pages and launch work

| Page | URL |
| --- | --- |
| Home | `/` |
| About Us | `/our-story` |
| Adventures | `/adventures` |
| Blog | `/journal` |
| Equipment | `/equipment` |
| Media | `/media` |
| Sponsors & Partners | `/sponsors` |
| Contact Us | `/contact` |
| Privacy | `/privacy` |
| Cookies | `/cookies` |
| Accessibility | `/accessibility` |
| Website Terms | `/terms` |

The homepage uses the supplied father-and-son story, team introductions and adventure targets. Supporting pages still need their own finished content; no published articles, expedition results, equipment recommendations or sponsors have been invented. Pages CMS and the functioning contact form are separate upcoming work; the contact page does not collect or submit information yet.

## Homepage content

The full-width homepage replaces the Home placeholder with a cinematic Knoydart hero, origin story, featured expedition, five-card roadmap, philosophy, latest journal entries, team, video/channel preview, sponsorship invitation and final follow link. It uses the supplied adventure-first voice and SEO title/description; the single H1 is Adventure Without Limits. Header/footer markup and styling are unchanged by the homepage layout.

`site/src/data/adventures.ts` supplies descriptions, locations, tentative targets, status badges and images. Keep exactly one `featured: true` and one `next: true`; changing those flags updates the homepage without changing its template. The Impossible Pint is currently featured and The First Ascent is next; their roadmap cards have stronger brass borders. The existing names/routes remain: Leap of Madness and Summit Stupid have not been renamed to the tentative alternatives. All five statuses are Planned; targets are not confirmed departure dates.

Optional `departureDate` must be a valid ISO timestamp including a time zone; only then is a countdown shown. Add `progressUpdate` with `text` and an ISO `date` when there is a real update. Confirmed distances, elevation or duration can replace the featured expedition's current `facts`. Do not infer expedition progress from a countdown.

Team portraits are explicitly missing, rather than substituted with stock people. Set each team member's `portrait` in `site/src/data/homepage.ts` when genuine photographs are available. `featuredVideo` is currently null: the video area links to the real YouTube channel and identifies the landscape as stock, not a video thumbnail. To feature a film, provide its 11-character YouTube ID, title and self-hosted thumbnail; no iframe or YouTube thumbnail request is made before the visitor chooses to load a configured video. Review privacy/cookie policies before enabling it. Add genuine partner names, links and logos to `partners`; an empty list does not display invented sponsors.

Photography is served as responsive WebP files from `site/public/images`, with the hero loaded eagerly and lower images lazily. The Knoydart, Peak District, Ben Nevis, Iceland and parachuting images are licensed stock, not photographs of our expeditions. Photographer/source/licence links and modification notices appear in the homepage Photography credits disclosure and `site/public/images/CREDITS.txt`. Ben Nevis and Iceland adaptations retain CC BY-SA 4.0. The hero and closing text sit on 94%-opaque charcoal panels for dependable contrast; photography has no embedded lettering. Atkinson remains the font for homepage headings and text.

## Expedition Journal

Add Markdown posts under `site/src/content/journal`. A draft of the supplied pint origin story is included with `draft: true`; it is not published or shown in the homepage's latest articles. Frontmatter requires `title`, `description`, `publishedDate` and `category` (Engineering, Training, Equipment, Planning or Lessons learned). Optional `image` requires a self-hosted `src` and meaningful `alt`.

`getPublishedJournal()` excludes drafts and future dates, sorts newest first and supplies the homepage's latest three entries, the `/journal` listing and generated `/journal/<id>` pages. Future-dated publication needs a new build; there is no scheduling service. Once reviewed, set a post's `draft` to false and push to publish through the existing GitHub/Cloudflare build. Browser-based Pages CMS configuration is still upcoming.

```yaml
title: "Your article title"
description: "A short summary."
publishedDate: 2026-12-23
category: Planning
draft: true
image:
  src: /images/your-own-photo.webp
  alt: "Describe what the photograph shows."
```

## Policy and footer notes

The four UK-focused policy pages are review drafts, using the supplied public contact address. Before launch, confirm the operator's legal identity, email processing, retention, international transfers and actual Cloudflare security cookies, and review the policies against the final services. The accessibility statement describes an AAA aim, not certified conformance. There is no cookie banner because the current site code does not use optional cookies, browser storage, trackers or embeds; review consent requirements before adding any.

The footer separates Follow us and Useful links into labelled groups, with a divider between them and predictable link grids that collapse to one column when text needs more room. Groups sit side by side from 768px and stack on smaller screens. Social links reuse the shared component and supplied URLs, with visible platform names and no duplicate tooltip IDs or title attributes. Copyright and "Built by AbleWorks Digital" (linking to `https://ableworks.digital`) sit in a separate solid-charcoal bottom strip. Copyright names Wheely Daunting. Its UTC year updates on page load and when the document becomes visible, so JavaScript-enabled visits show 2027 automatically without rebuilding. Without JavaScript, it shows the build year until the next deployment. Footer links have no underlines, including on hover; visible focus, hover backgrounds and at least 44px target heights are retained.

The logo/title links to Home, with the accessible name "Wheely Daunting - Home", so there is no duplicate Home menu link. The header uses responsive, lossless WebP logo images at 128, 256 and 512 pixels; the original SVG is retained. Equipment and Media remain available as pages but are not in the header menu. Adventures is a native disclosure containing only The First Ascent, The Impossible Pint, Leap of Madness, Summit Stupid, and Fire and Ice. Individual pages use `/adventures/<slug>`; the overview page remains at `/adventures` but has no dropdown entry.

Navigation is right-aligned alongside the tagline below the title, directly on the header's camouflage. A 25% black overlay darkens the shared header/footer camo; ivory text has approximately 9.6:1 contrast against its brightest patch. It wraps below the tagline when space is limited. Navigation and mobile social links have no underlines, including on hover; current pages use a dot and background highlight, with focus outlines retained. The adventure dropdown has a solid dark background for readability. It opens with click, Enter or Space, not hover alone; Escape closes it and returns focus to its summary, and clicking outside closes it.

Plan for a minimum width of 320 CSS pixels, the WCAG reflow benchmark (equivalent to a 1280px viewport at 400% zoom). On mobile, the logo is 56px and the branding gap is 12px; below 640px, the title is 32px. At 480px and below, the logo is 48px, the gap 8px and the title 28px, with Wheely and Daunting on separate lines beside the logo. The tagline stays left-aligned with the title. Enlarged text can reflow further without being clipped. Only one responsive tagline is displayed and exposed to assistive technology at a time.

The top-right hamburger button animates into an X and reports its expanded state with Open menu/Close menu accessible labels. Reduced-motion preferences disable the animation. The right-aligned menu overlays the page without changing layout, and scrolls independently when needed. Escape closes the adventure dropdown first, then the mobile menu; clicking or focusing outside closes the mobile menu. It is a non-modal disclosure, not a focus-trapping dialog.

Facebook, Instagram, YouTube and TikTok links appear as high-contrast 24px icons at the desktop header's top-right, and with platform names under Follow Wheely Daunting in the mobile menu. Only one header set is visible at each breakpoint; labelled footer links remain available at all sizes. Desktop platform-name tooltips appear on hover or keyboard focus, remain visible while the pointer is over them, and can be dismissed with Escape without moving focus. Labelled mobile and footer links do not repeat their names in tooltips. Links open in the same tab and have accessible names and at least 44px targets. Icons are self-hosted Simple Icons SVGs with their CC0 license in `site/public/icons/LICENSE.txt`; no social embeds or tracking scripts are loaded.

Without JavaScript, main links remain visible and the native adventure disclosure still works. Between 1024px and 1280px, tighter horizontal menu gaps and padding keep the normal-size menu on one row at 1054px, including with a vertical scrollbar; text stays 18px and targets remain at least 44px tall. Desktop links can still wrap with enlarged text, and resizing resets disclosures.

## Theme

Tailwind's `@theme` defines the palette as CSS variables and utilities (for example, `var(--color-ivory)`, `text-ivory`, `bg-dark-slate` and `font-sans`). Atkinson Hyperlegible remains the default font for the tagline and all other text. Only the brand title uses `font-display`: self-hosted Rubik Distressed. All three font faces are served as WOFF2 with their full original character coverage and glyph shapes; the source TTF files and licenses are retained. Rubik Distressed's separate license is in `site/public/fonts/rubik-distressed-OFL.txt`. The distressed lettering needs manual readability evaluation; colour contrast alone does not establish accessibility.

| Token | Hex | Intended usage |
| --- | --- | --- |
| `antique-brass` | `#C5A46D` | Brand accents and buttons |
| `ivory` | `#F1EDE2` | Headings and primary text |
| `deep-charcoal` | `#151C24` | Main background |
| `dark-slate` | `#202A35` | Cards and secondary backgrounds |
| `steel-grey` | `#35434F` | Decorative borders and dividers |
| `muted-silver` | `#B8C2CC` | Secondary text |
| `light-brass` | `#DEC392` | Hover states |
| `white` | `#FFFFFF` | High-contrast text and focus outlines |

The site targets WCAG AAA, not certified conformance. Ivory on charcoal is 14.67:1; secondary silver on slate is 8.05:1. The header title and tagline have approximately 9.6:1 contrast against the brightest darkened camouflage. Only the large title changes colour on hover, retaining approximately 6.6:1 (above AAA's 4.5:1 requirement for large text); the smaller tagline stays ivory. Do not use the hover colour for normal-sized text on camouflage. Brass on slate is only 6.17:1; use charcoal text on brass buttons instead. Steel grey is not sufficient for essential control boundaries on charcoal.

Keep future content, navigation and focus indicators accessible, and audit with assistive technology. Future videos need appropriate accessible alternatives.
