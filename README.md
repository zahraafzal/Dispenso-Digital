# Dispenso Digital website

Marketing website for Dispenso Digital, a digital agency covering e-commerce solutions, sourcing and vendor operations, end-to-end fulfilment support, and web, brand and growth systems.

## Stack

- Vite + React 18 + TypeScript (strict)
- Tailwind CSS v3
- react-router-dom v6 (real paths, not hashes)
- lucide-react icons
- CSS animations with an IntersectionObserver-based reveal (respects `prefers-reduced-motion`)

## Getting started

```bash
npm install
npm run dev     # local development server
npm run build   # type-check and production build into dist/
npm run preview # serve the production build locally
```

## Project structure

```
public/                 static assets, sitemap.xml, robots.txt, site.webmanifest
src/
  components/           Header, Footer, ContactForm, ServiceCard, ProcessSection, Seo, ...
  pages/                Home, About, Services, Contact, NotFound
  data/content.ts       all copy and structured data (services, process, values)
  config.ts             site URL, contact details, WhatsApp and form endpoint
  hooks/useReveal.ts    scroll reveal hook
```

Update `SITE_URL`, `EMAIL`, `PHONE_TEL` and `WHATSAPP_NUMBER` in `src/config.ts` if contact details change. The same domain also appears in `index.html`, `public/sitemap.xml` and `public/robots.txt`.

## Contact form

The form posts JSON to FormSubmit (`https://formsubmit.co/ajax/Info.dispensodigital@gmail.com`). FormSubmit needs one-time activation: the first submission sends an activation email to the Gmail inbox. Open that email and confirm it, otherwise inquiries are not delivered. If a submission fails, the form offers a WhatsApp and email fallback.

## Deploy

The site is set up for Vercel. `vercel.json` rewrites all routes to `index.html` so direct links such as `/services` and `/contact` work. Import the repository in Vercel, use the default Vite settings (build command `npm run build`, output directory `dist`), and deploy. No environment variables are required.
