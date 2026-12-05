# Sitarahub Exports — Next.js site

Merchant exporter and sourcing lead-gen site: homepage, 16 industry pages with a preselected quote form, privacy and terms.
Next.js 16 (App Router), React 19, TypeScript. No UI library; one global stylesheet.

## Run it

Needs Node.js 20 or newer.

```
npm install
npm run dev        # http://localhost:3000
```

## Build and deploy

```
npm run build      # static site written to ./out
npm start          # preview ./out locally
```

`./out` is plain HTML, CSS, JS and media. Upload it to any static host (Vercel, Netlify, Cloudflare Pages, S3, cPanel).
On Vercel you can also import the repo directly; it detects Next.js.

## Connect the quote form

Without an endpoint the form runs in preview mode: it validates, shows an RFQ reference and says nothing was sent.
To receive enquiries, create `.env.local`:

```
NEXT_PUBLIC_RFQ_ENDPOINT=https://your-api.example.com/rfq
```

The form POSTs `multipart/form-data` with an `Idempotency-Key` header. Fields: category, product_family, description,
quantity, destination_country, name, company, email, company_country, phone, specifications, target_price, currency,
delivery_date, port, incoterm, attachments (up to 5 files, 10 MB each), privacy_ack, marketing_consent, landing_route,
referrer, utm (first and latest campaign touch). Reply with `{ "rfq_id": "..." }`, or `{ "errors": { field: message } }` on a 4xx.
`company_website` is a honeypot: drop submissions where it is filled.

## SEO

Titles, descriptions, keywords, share cards and structured data (schema.org JSON-LD) live in `lib/seo.ts` and are built
from `lib/data.ts`. The build also writes `robots.txt`, `sitemap.xml` and `manifest.webmanifest` into `./out`.

To verify the site in Google Search Console and Bing Webmaster Tools (HTML tag method), add the codes to `.env.local` and rebuild:

```
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=xxxxxxxx
NEXT_PUBLIC_BING_SITE_VERIFICATION=xxxxxxxx
```

Then submit `https://sitarahubexports.com/sitemap.xml` in both consoles.

## Where things live

| Path | What |
| --- | --- |
| `lib/data.ts` | Site details and all 16 industries: names, families, buyers, services, brief, compliance notes |
| `app/page.tsx` | Homepage sections |
| `app/industries/[slug]/page.tsx` | Industry page template, statically generated for each industry |
| `components/RfqForm.tsx` | Three-step quote form with validation, attachments and success state |
| `components/Directory.tsx` | Searchable, filterable industry index |
| `components/ScrollFill.tsx` | Scroll colour fill: media starts greyscale and fills with colour as you scroll |
| `components/Footer.tsx` + `lib/art.ts` | Footer with the dusk horizon, water and sailing ships |
| `app/globals.css` | Design tokens and all styles |
| `public/assets/media` | Self-hosted photos and videos |

## Before launch

- Replace `contact@sitarahubexports.com` and the domain in `lib/data.ts` with verified values.
- Have counsel replace the draft privacy and terms text.
- Media credits: photos from Unsplash (Unsplash License), video from Pexels (Pexels License).
