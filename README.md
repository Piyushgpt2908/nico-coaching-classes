# Nico Coaching Classes — Website

A modern, responsive multi-page coaching website built with React, TypeScript, Vite, and Tailwind CSS v4 for **Nico Coaching Classes** in **Thane, Maharashtra**.

**Live Demo:** https://piyushgpt2908.github.io/nico-coaching-classes/  
**Repository:** https://github.com/Piyushgpt2908/nico-coaching-classes

> **Portfolio Demonstration Notice:** Contact numbers, email, exact street address, faculty credentials, student marks, and classroom gallery images use clearly marked `[PLACEHOLDER]` or illustrative demo entries under `src/data/` so nothing fabricated is presented as verified fact.

---

## Live Demo & Walkthrough Video

Explore the deployed demo directly on GitHub Pages: **https://piyushgpt2908.github.io/nico-coaching-classes/**

![Nico Coaching Classes Walkthrough](docs/demo/nico-coaching-demo.gif)

- [Watch / Download Full HD MP4 Walkthrough (`nico-coaching-demo.mp4`)](docs/demo/nico-coaching-demo.mp4)

---

## Screenshots

| Home Hero & Quick Enquiry | Courses & Batches (`/courses`) |
| :---: | :---: |
| ![Home Hero and Quick Enquiry Form](docs/screenshots/desktop-home-hero.png) | ![Courses Directory Grid](docs/screenshots/desktop-courses.png) |

| Interactive Results Marks Overlay (`/results/ssc`) | Resources & Segmented Filters (`/resources`) |
| :---: | :---: |
| ![SSC Results with Subject Marks Overlay](docs/screenshots/desktop-results-marks.png) | ![Resources Page with Segmented Type and Category Filters](docs/screenshots/desktop-resources-filters.png) |

| Classroom Gallery (`/resources?tab=gallery`) | Mobile Home & Action Bar (`390x844`) |
| :---: | :---: |
| ![Classroom Gallery Tab](docs/screenshots/desktop-gallery.png) | ![Mobile Home View and Sticky Action Bar](docs/screenshots/mobile-home.png) |

---

## Architecture Diagram

```mermaid
flowchart TB
  Visitor["Visitor Browser (Desktop & Mobile)"] --> Host["GitHub Pages / Vercel Static Host\n(index.html + 404.html SPA Fallback)"]

  Host --> AppShell["App Shell & Router (src/App.tsx)\nBrowserRouter + AnimatedRoutes + Layout"]

  AppShell --> SEO["SEO & Structured Data Layer\nusePageMetadata.ts + seoMetadata.ts\nMeta Tags, Canonical, JSON-LD"]
  AppShell --> Pages["UI Pages & Components\nHome, Courses, CourseDetails, Faculty,\nResults, CategoryResults, Resources,\nAdmissions, Contact, About"]

  Pages --> DataLayer["Static Data & Config (src/data/*.ts)\nsiteConfig, courses, faculty, results,\nresources, gallery, testimonials"]
  Pages --> LeadGuard["Enquiry Validation & Guardrails\nEnquiryForm.tsx -> enquiryService.ts\nMobile Check, Honeypot, Duplicate Window"]

  LeadGuard -->|"HTTPS POST (when VITE_ENQUIRY_ENDPOINT set)"| AppsScript["Google Apps Script\n(apps-script/Code.gs)"]
  AppsScript --> Sheets["Google Sheets Register\n(Enquiries Tab + NCC IDs)"]

  Pages -->|"buildWhatsAppUrl()"| WhatsApp["WhatsApp Desk Link (wa.me)"]
  Pages -->|"Embedded Map Pin"| Maps["Google Maps Embed"]
```

---

## Technology Stack

- **Frontend:** React 19, TypeScript, Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), Poppins headings + Montserrat body
- **Icons:** Lucide React
- **Routing:** React Router v7 (`react-router-dom`) with base-path support (`import.meta.env.BASE_URL`) and smooth CSS page transitions
- **Lead Backend:** Google Apps Script (`apps-script/Code.gs`) + Google Sheets
- **Deployment:** GitHub Actions + GitHub Pages (`.github/workflows/deploy-pages.yml`) & Vercel (`vercel.json`)

---

## Routes Implemented

1. `/` — Home (Hero + track pre-fill enquiry form, compact courses strip, interactive 2×2 batch routine, faculty preview, result category shortcuts, CTA, map & centre desk)
2. `/about` — Centre overview and daily classroom practices
3. `/courses` — Full course directory (`1-9`, `SSC`, `HSC`, `MHT-CET`, `NEET`, `JEE`, `BCOM`, `CA`, `Foundation`)
4. `/courses/:slug` — Individual course syllabus overview, teaching methodology, FAQs, and pre-filled enquiry CTAs
5. `/faculty` — Filterable teacher directory with live category counts
6. `/results` & `/results/:category` — Result category blocks and year-filterable student cards (`75%–100%`) with click-to-reveal blurred Subject Marks overlays
7. `/resources` — Tabbed Academic Hub with Study Material (`Textbooks`, `Notes`, `Question Papers` segmented track, search, and category pills) and Classroom Gallery (`?tab=gallery`) with lightbox modal
8. `/contact` — Thane centre info, map embed, WhatsApp integration, and enquiry form
9. `/admissions` — Dedicated admission enquiry page with optional `?course=` pre-selection
10. `*` — Custom `404` page (`noindex, follow`)

---

## Project Structure

```text
├── .github/workflows/
│   └── deploy-pages.yml             # GitHub Actions build & deploy to GitHub Pages
├── apps-script/
│   └── Code.gs                      # Google Apps Script backend for Google Sheets
├── docs/
│   ├── demo/                        # Generated walkthrough video (MP4 & inline GIF)
│   ├── screenshots/                 # Desktop & mobile UI screenshots
│   ├── GOOGLE_SHEETS_SETUP.md       # Step-by-step Google Sheets integration guide
│   ├── LOCAL_SEO_AND_GBP_SETUP.md   # Google Search Console & Business Profile guide
│   └── SEO_IMPLEMENTATION_REPORT.md # Technical & local SEO implementation summary
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/                      # Course & gallery photography
│   ├── components/                  # Navbar, Footer, Hero, Cards, Forms, WhatsAppButton, CTA
│   ├── data/                        # Centralized config, courses, faculty, results, resources, gallery
│   ├── hooks/                       # Dynamic SEO metadata & JSON-LD hook
│   ├── pages/                       # Routed pages
│   ├── services/                    # Client-side validation & enquiry API client
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── package.json
├── vercel.json
└── vite.config.ts
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Optional: create local .env from template for WhatsApp & Google Sheets
cp .env.example .env

# 3. Start local dev server
npm run dev

# 4. Type-check & build production bundle
npm run lint
npm run build
```

> **Windows PowerShell note:** Use `npm.cmd` and `npx.cmd` if script execution policy restricts `.ps1` wrappers.

---

## Environment Configuration

Configure in `.env` (locally) or in deployment environment variables:

| Variable | Purpose | Example |
| :--- | :--- | :--- |
| `VITE_ENQUIRY_ENDPOINT` | Deployed Google Apps Script `/exec` URL | `https://script.google.com/macros/s/.../exec` |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number in international digits (no `+` or spaces) | `9198XXXXXXXX` |
| `VITE_SITE_URL` | Production canonical base URL for SEO & Open Graph | `https://piyushgpt2908.github.io/nico-coaching-classes` |
| `VITE_GSC_VERIFICATION` | Optional Google Search Console verification token | `your-token-here` |
