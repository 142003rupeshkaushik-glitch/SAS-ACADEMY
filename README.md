# SAS Academy — Website

Single-page website for SAS Academy, Najafgarh, New Delhi.
Built with React 19, Vite, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. Vercel detects Vite (see `vercel.json`).
3. Add the environment variable `SITE_URL` with the final domain, e.g. `https://www.your-domain.in`.
   It is used for the canonical tag, Open Graph tags, JSON-LD, `sitemap.xml` and `robots.txt`.
4. Deploy. Then add the custom domain under **Settings → Domains**.

## Where to edit content

| What | File |
|---|---|
| Phone, WhatsApp, address, hours, Google rating, map/review links, WhatsApp messages | `src/data/site.ts` |
| Courses (text, learning areas, images, enquiry messages) | `src/data/courses.ts` |
| Testimonials, student achievements, faculty profile | `src/data/testimonials.ts` |
| FAQ | `src/data/faq.ts` |
| Photos | `src/assets/images/` + `src/data/images.ts` |
| SEO meta and structured data | `index.html` |

Search the code for `TODO(SAS Academy)` to find every item that still needs confirmation.

## Still needed from SAS Academy

- The exact Google Business Profile link (currently a Google Maps search for the name and address), and a re-check of the 5.0 rating and 190 reviews.
- Official logo (a temporary typographic logo is used).
- Authentic photos of the academy, classrooms and faculty. Current photos are representative Unsplash images.
- Faculty: the full name and designation for "Bharatt Sir", plus permission to publish a photo. Then set `FACULTY.verified = true`.
- Google reviews to quote word-for-word. The carousel appears automatically once `TESTIMONIALS` has entries.
- Verified student achievements, with permission.
- Course details: fees, durations, batch timings, which exams are covered, and certifications. None are shown until confirmed.
- Official social media profiles, if any. None are shown.
- The final domain name, for `SITE_URL`.
