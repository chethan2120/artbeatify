# Featured Gallery Order and Viewport Fit Design

## Scope

Update the home-page “Six paintings, up close.” rail to use the six supplied artworks in the exact supplied order. Ensure each pinned desktop card shows the complete painting and its title, medium, size, and price within one laptop viewport at practical browser zoom levels.

## Selected approach

- Keep `FeaturedTrack` driven by the existing typed artwork data.
- Change only the `featured()` slug sequence for content ordering.
- Make desktop rail sizing reserve vertical space for the heading and metadata instead of sizing the artwork from viewport height alone.
- Use contained artwork rendering in the selected rail so no painting is cropped.
- Preserve the existing mobile stack, reduced-motion scroller, links, and GSAP pin/scrub behavior.

## Artwork order

1. Human Conflict I: The Apology
2. Desire to Sin
3. Acceptance
4. Beneath the Promises
5. One More Dance
6. Phoenix’s Tear

## Verification

Run the production build and inspect the home-page rail at representative laptop viewport heights. Confirm all six works use the requested order, the complete artwork is visible, and metadata through price remains inside the pinned viewport.
