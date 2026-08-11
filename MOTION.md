# ARTbeatify — motion specification

GSAP + ScrollTrigger. All of it lives in one file: `components/Motion.tsx`, mounted once in the root
layout. Components opt in with a `data-reveal` attribute — there are no animation wrappers to nest.

## Principle

A gallery is not a theatre. Motion here does two jobs: it tells you the page has settled, and it
tells you a new section has begun. Nothing animates twice, nothing loops, nothing blocks reading.

## The four behaviours

| Attribute | What happens | Where it is used |
|---|---|---|
| `data-reveal` | Rise 26px + fade, 1.2s, `power3.out`, at 88% viewport | Headings, paragraphs, figures |
| `data-reveal="stagger"` | Children rise 34px + fade, 0.09s apart | Artwork grids, collection grids, testimonials |
| `data-reveal="image"` | Scale 1.04 → 1, fade | Single large images and detail views |
| `data-reveal="pulse"` | `strokeDashoffset` draws the heartbeat, 1.6s `power2.inOut` | The signature stroke |
| `data-parallax` | ±4% vertical drift, scrubbed | Reserved for hero-scale imagery |

## Hero sequence (homepage only)

One timeline, 2.2s total:

1. Painting settles from `scale: 1.12` over 1.8s — the only slow move on the site.
2. At 0.35s, each headline line rises out of its own overflow mask, staggered 0.12s.
3. At 1.0s, the artwork caption fades in.

The headline is split by hand in JSX (two masked lines), not by a plugin. Two lines do not justify
SplitText.

## Smooth scrolling

`ScrollSmoother` wraps the page (`#smooth-wrapper` → `#smooth-content` in the root layout) at
`smooth: 1.1`, with `normalizeScroll` on and `smoothTouch: 0` — phones keep their native momentum,
which already feels better than anything we would fake.

Two structural consequences, both deliberate:

- The header lives **outside** the wrapper and is `position: fixed`. A fixed or sticky child of a
  transformed element stops tracking the scroll.
- Nothing inside the page uses `position: sticky` any more. The artwork detail column is static.

The smoother is created inside the `no-preference` branch only, and killed explicitly on route
change before the `gsap.context()` reverts.

## Reduced motion

`gsap.matchMedia()` runs a `reduced` branch that sets every `.reveal` element to its final state and
registers no ScrollTriggers at all. CSS backs this up: `.reveal { opacity: 1 !important }` under
`prefers-reduced-motion: reduce`, so nothing depends on JavaScript arriving.

## Route changes

`Motion` re-runs on `pathname` change inside a `gsap.context()`, which reverts every tween and
ScrollTrigger from the previous page on cleanup. No leaked triggers.

## Deliberately not here

Smooth-scroll hijacking, page transitions, cursor followers, magnetic buttons, counters, marquees.
Each was considered and cut: they make browsing a gallery slower without making it better.
