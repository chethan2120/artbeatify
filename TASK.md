# Task / Change Log

- Enabled Next.js static export (`output: "export"`, trailing slashes, `out/`).
- Removed the `/api/enquiry` route; enquiries now post to a configurable Supabase Edge Function endpoint.
- Moved enquiry validation client-side and added a honeypot field to all three forms.
- Name inputs strip digits; WhatsApp input is digits-only, max 10.
- Added Hostinger `.htaccess` routing, 404 and security headers.
- Added `vercel.json` routing and security headers.
- Added `robots.txt` route referencing the sitemap.
- Added canonical URLs to every page and WebSite/Person structured data.
- Added `.env.example` for `NEXT_PUBLIC_ENQUIRY_ENDPOINT`.
