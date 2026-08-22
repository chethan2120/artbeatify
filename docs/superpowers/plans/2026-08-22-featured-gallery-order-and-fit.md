# Featured Gallery Order and Viewport Fit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put the six featured paintings in the supplied order and keep each complete card visible within a pinned laptop viewport.

**Architecture:** Preserve `FeaturedTrack` and its GSAP horizontal rail. Update the existing featured-data selector, then constrain the rail through its existing CSS variables so artwork height is calculated from the space left after the heading and metadata.

**Tech Stack:** Next.js 16, React 19, TypeScript, CSS, GSAP ScrollTrigger

## Global Constraints

- Preserve static export compatibility and existing route/link behavior.
- Preserve reduced-motion and mobile fallbacks.
- Do not add dependencies or redesign unrelated sections.

---

### Task 1: Featured artwork sequence

**Files:**
- Modify: `lib/artworks.ts`

**Interfaces:**
- Consumes: existing `bySlug(slug: string): Artwork | undefined`
- Produces: `featured(): Artwork[]` in the supplied six-slug order

- [ ] Replace the current featured slug list with `human-conflict-i`, `desire-to-sin`, `acceptance`, `beneath-the-promises`, `one-more-dance`, and `phoenixs-tear`.
- [ ] Confirm `FeaturedTrack` still renders six linked cards from `featured()`.

### Task 2: Viewport-safe pinned cards

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `--ratio` supplied by `FeaturedTrack` and the existing `.track-*` class contract
- Produces: a one-viewport desktop rail with uncropped artwork and visible metadata

- [ ] Constrain the pinned `.track` to the dynamic viewport height with border-box sizing.
- [ ] Size `.track-frame` from remaining viewport height while retaining the existing width cap through `--ratio`.
- [ ] Remove the desktop minimum frame height that can force overflow in short effective viewports.
- [ ] Render rail artwork with `object-fit: contain`.
- [ ] Add a compact short-height desktop adjustment for heading, gaps, and metadata spacing.

### Task 3: Change log and production verification

**Files:**
- Modify: `TASK.md`

**Interfaces:**
- Consumes: completed data and CSS changes
- Produces: verified static production output

- [ ] Add one compact change-log entry describing the ordered, viewport-safe featured rail.
- [ ] Run `npm run build` and confirm the static export completes without errors.
- [ ] Review the diff for unrelated changes and confirm only the planned files changed.
