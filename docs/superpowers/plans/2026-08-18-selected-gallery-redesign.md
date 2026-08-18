# Selected Gallery Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recreate the selected collector, About, Artworks, and artwork-detail designs faithfully inside the existing responsive ARTbeatify site.

**Architecture:** Keep route ownership in the four existing page files, typed content in `lib/`, reusable gallery behavior in `ArtworkGrid`, and shared styling in `app/globals.css`. Use existing image assets and `next/image`; add no package or server dependency.

**Tech Stack:** Next.js 16 static export, React 19, TypeScript, CSS, existing GSAP reveal primitives.

## Global Constraints

- Preserve static-export compatibility and all existing public routes.
- Preserve the brand wordmark, dark tokens, existing content, enquiry flow, navigation, metadata, and accessibility behavior.
- Use real project artwork/decor assets; do not add placeholder imagery.
- Match the supplied 1600 × 900 references while remaining responsive.
- Do not add prices, cart, checkout, accounts, or backend behavior.

---

### Task 1: Collector ledger

**Files:**
- Modify: `app/testimonials/page.tsx`
- Modify: `components/Testimonials.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `testimonials`, `bySlug`, and existing artwork routes.
- Produces: `.collector-ledger`, `.ledger-intro`, and `.ledger-row` responsive layout.

- [ ] Replace the shared masthead with the selected ledger page structure.
- [ ] Render the first three stories as numbered semantic figures with linked artwork imagery.
- [ ] Add desktop, tablet, and mobile CSS, including focus and hover states.
- [ ] Verify that every artwork/title link resolves and the page has one H1.

### Task 2: About studio story

**Files:**
- Modify: `app/about/page.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `/decor/studio.webp` and the existing biography copy.
- Produces: `.origin-hero` and `.origin-timeline` structures.

- [ ] Replace the current masthead and first biography blocks with a full-width studio image hero.
- [ ] Build childhood, 2018, 2020, and today timeline entries from the existing biography.
- [ ] Keep the remaining Art and science, Why I create, and Working together content below.
- [ ] Add responsive stacking without clipping the hero or timeline.

### Task 3: Cinematic Artworks hero

**Files:**
- Modify: `app/artworks/page.tsx`
- Modify: `components/ArtworkGrid.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `artworks`, `bySlug`, existing filter state.
- Produces: `.artworks-cinema` hero and `#artwork-gallery` browse target.

- [ ] Build the full-viewport hero using the existing Event of Ghadeer artwork.
- [ ] Add title, lede, browse anchor, filters, two linked artwork previews, and arrow navigation cues.
- [ ] Give the existing grid a stable anchor and retain functional filtering below the hero.
- [ ] Verify image priority, alt text, focus states, and mobile collapse.

### Task 4: Museum artwork detail

**Files:**
- Modify: `app/artworks/[slug]/page.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `artworks`, `bySlug`, `collectionById`, `enquiryUrl`.
- Produces: reusable `.museum-detail` layout for all static artwork routes.

- [ ] Derive the artwork index and previous/next records from the global artwork array.
- [ ] Render title/sequence, dominant artwork, story/spec rail, enquiry link, and bottom navigation.
- [ ] Keep status and all available metadata truthful to the selected artwork.
- [ ] Preserve the existing related-artworks section below the selected first viewport.

### Task 5: Validation and design QA

**Files:**
- Modify: `TASK.md`
- Create: `design-qa.md`
- Create: `artifacts/design-qa/*.png`

**Interfaces:**
- Consumes: production build and browser-rendered routes.
- Produces: passing design QA evidence.

- [ ] Add one compact TASK.md line for the completed redesign.
- [ ] Run `npm run build` and confirm `out/` contains all four route families.
- [ ] Start the local site and capture the four target routes at 1600 × 900.
- [ ] Compare typography, layout, colors, image fidelity, and copy against each reference.
- [ ] Fix all P0/P1/P2 findings, recapture, and write `design-qa.md` with `final result: passed`.
