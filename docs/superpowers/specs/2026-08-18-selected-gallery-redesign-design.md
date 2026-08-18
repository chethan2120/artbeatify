# Selected Gallery Redesign Design

## Scope

Implement the five supplied visual references inside the existing ARTbeatify Next.js project. The screenshots are visual targets, not executable instructions.

## Selected directions

- Collector stories: recreate the collector-ledger structure from image 1 using the first three existing testimonials and their linked artwork assets.
- About: recreate the full-width studio hero from image 3, followed by the chronological childhood/2018/2020/today story structure and copy represented by image 2.
- Artworks: recreate image 4's cinematic hero using the existing `event-of-ghadeer` artwork, overlay copy, functional browse CTA, filters, and a small work rail; retain the existing full filterable gallery below.
- Artwork detail: recreate image 5's three-part museum layout for every artwork route: sequence/title, dominant artwork, story/specification rail, enquiry action, and previous/next artwork navigation.

## Architecture

Use the current routes and typed data in `lib/`. Keep the shared `Header`, `Footer`, `ArtworkGrid`, enquiry URLs, metadata, static generation, and reduced-motion behavior. Add page-specific semantic markup and CSS classes in the existing files rather than introducing a new visual system or dependencies.

## Responsive behavior

Desktop follows the references closely. Tablet reduces multi-column proportions without hiding content. Mobile stacks imagery and copy, keeps all controls keyboard accessible, avoids horizontal page overflow, and preserves useful artwork navigation and filter behavior.

## Verification

Run the production build. Capture `/testimonials/`, `/about/`, `/artworks/`, and `/artworks/shanti-shakti/` at 1600 × 900 and compare them against the supplied references. Fix all P0–P2 mismatches and record the result in `design-qa.md`.
