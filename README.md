# ARTbeatify

Website for the painter **Manamita Datta**. Next.js App Router, TypeScript, GSAP.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm start       # preview the production build at http://localhost:3000
npm run package:hostinger   # artbeatify-hostinger.zip for Hostinger
```

## Hostinger (static site)

Do **not** zip the whole project folder for upload — Windows cannot extract paths with `:` in the
name and macOS adds `._` files that trigger **Error 0x80070057**.

1. On Mac or Windows, in the project folder: `npm run package:hostinger`
2. Upload **`artbeatify-hostinger.zip`** (only the built site) in hPanel → **Files** → `public_html`
3. **Extract** the zip there. You should see `index.html`, `_next/`, `art/`, and `.htaccess`.
4. Delete the zip from the server when done.

Original painting uploads for editing live in `assets/source-photos/` (not deployed). Production
images are under `public/art/`.

## Where things are

```
app/
  page.tsx                  home
  artworks/                 index + [slug] detail (36 static pages)
  collections/              index + [slug] detail (6 static pages)
  about/ commissions/ testimonials/ contact/
  api/enquiry/route.ts      one endpoint, three form kinds
  globals.css               the entire design system
components/
  Header Footer Wordmark Pulse Motion
  ArtworkCard ArtworkGrid Testimonials
  CommissionForm ContactForm Newsletter
lib/
  artworks.ts               36 works — the content source of truth
  collections.ts            6 collections
  testimonials.ts           collector stories
  useEnquiry.ts             shared form submit hook
public/art/<collection>/    painting images
public/brand/               transparent wordmark + monogram
app/icon.png                favicon (generated from the monogram)
scripts/prep-brand.mjs      keys, trims and re-exports the brand files
scripts/prep-art.mjs        re-encodes public/art to WebP (98 MB → 8.8 MB)
assets/                     original generated assets + ASSET-MANIFEST.md
```

Read [PRODUCT.md](PRODUCT.md) for scope and content truths, [DESIGN.md](DESIGN.md) for the visual
system, [MOTION.md](MOTION.md) for the animation spec.

## Editing content

Everything the artist changes lives in `lib/`. Adding a painting is one entry in `lib/artworks.ts`
plus a PNG in `public/art/<collection>/`. No CMS, on purpose — see PRODUCT.md.

## Before launch

1. **Replace the imagery.** Everything in `public/art/` and `assets/` is AI-generated concept
   placeholder work. Swap in photographs of real paintings, run `node scripts/prep-art.mjs`, and
   update `lib/artworks.ts`. Nothing on the site says this — the note lives here on purpose.
2. **Wire up enquiries.** `app/api/enquiry/route.ts` validates and logs. Point the marked line at
   Resend, a Google Sheet webhook, or whatever the artist reads.
3. **Real contact details** — email, WhatsApp number, Instagram handle (Footer, Contact page).
4. **Set the domain** in `app/layout.tsx` (`metadataBase`) and `app/sitemap.ts`.
5. **Vector logo.** The shipping wordmark and favicon are raster. Redraw the chosen concept as
   vector, drop it in `assets/brand/`, and run `node scripts/prep-brand.mjs`.
