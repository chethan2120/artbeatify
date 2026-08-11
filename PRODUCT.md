# ARTbeatify — product context

## What it is

The personal website of **Manamita Datta**, a painter working in Kolkata. It shows her paintings,
explains who she is, takes commission enquiries, carries collector stories, and collects newsletter
signups.

## Who it is for

1. **Browsers** — people who arrived from Instagram and want to look. They must never hit friction.
2. **Buyers** — people considering an original. They need size, medium, status and a way to ask.
3. **Commission clients** — people with a memory they want painted. They need one short form and a
   promise of a personal reply.

## The single job of the homepage

Get a stranger from "nice painting on Instagram" to "I understand this artist, and I know how to
ask her for one."

## Deliberate non-goals

- **No prices, no cart, no checkout.** Every enquiry is a conversation. Decided by the artist.
- **No rate card or price calculator on commissions.** Same reason.
- **No accounts, no login, no CMS.** Content lives in typed files under `lib/`; the artist's
  developer edits them. A CMS is added when the artist starts adding work weekly, not before.
- **No blog.** The newsletter is the studio's writing channel.

## Content status — read this before launch

The 36 paintings and 2 brand marks in `assets/` are **AI-generated concept placeholders**, made to
design and test the site. They must not be presented as Manamita's work. Before launch, replace the
files in `public/art/` with photographs of real paintings and update `lib/artworks.ts`
(title, year, medium, size, status, note), then run `node scripts/prep-art.mjs`.

The site itself says none of this — no placeholder or "coming soon" copy anywhere in the UI. The
record lives in this file.

## Truths the copy relies on

- Studio: Kolkata, India. Media: oil, acrylic, mixed media on canvas.
- Method: painted from memory rather than photographs, in layers, several canvases at once.
- Replies: two to three days, written by the artist personally.
- Shipping: worldwide, unframed, rolled or stretched by size, quoted per destination.

Everything above is placeholder-true and should be confirmed with the artist. Contact details
(`hello@artbeatify.com`, the WhatsApp number, the Instagram link) are placeholders and must be
replaced.
