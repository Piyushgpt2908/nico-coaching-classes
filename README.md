# Nico Coaching Classes — Website

A modern, responsive, multi-page portfolio website for **Nico Coaching Classes** (fictional coaching institute based in Thane, Maharashtra, Maharashtra, India).

> **Portfolio Demonstration Notice:** Contact details, faculty profiles, student results, testimonials, and photographs are clearly labelled illustrative placeholders so the project never presents fabricated institutional claims as verified facts. All editable details are centralized under `src/data/`.

---

## Technology Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Routing:** React Router (`react-router-dom`)
- **Backend / Database:** Google Apps Script + Google Sheets
- **Hosting:** Vercel (configured via `vercel.json`)

---

## Pages Implemented

1. `/` — Home (11 structured sections from Hero to Footer)
2. `/about` — About Us (Philosophy, Mission, Vision, Methodology)
3. `/courses` — Courses Directory with category filtering
4. `/courses/:slug` — Course Detail pages:
   - `/courses/school-coaching`
   - `/courses/junior-college`
   - `/courses/competitive-exams`
   - `/courses/foundation-courses`
5. `/faculty` — Faculty Directory (illustrative demo profiles)
6. `/results` — Results & Achievements Showcase (demo slots with category filters)
7. `/gallery` — Responsive Photo Gallery with category filters & accessible lightbox
8. `/contact` — Contact Details, Thane Area Map Placeholder & Enquiry Form
9. `/admissions` — Dedicated Admission Enquiry Page
10. `*` — Custom 404 Page

---

## Project Structure

```text
├── apps-script/
│   └── Code.gs                  # Google Apps Script backend for Google Sheets
├── docs/
│   └── GOOGLE_SHEETS_SETUP.md   # Step-by-step Google Sheets integration guide
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/                  # Optimized educational photography
│   ├── components/              # Navbar, Footer, Hero, Cards, Forms, WhatsAppButton, CTA
│   ├── data/                    # Centralized editable config, courses, faculty, results, gallery
│   ├── hooks/                   # Dynamic SEO metadata & JSON-LD hook
│   ├── pages/                   # All 10 routed pages
│   ├── services/                # Client-side validation & enquiry API client
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── package.json
└── vercel.json
```

---

## Local Development

### Prerequisites
- Node.js 18+ and npm

### Installation & Commands

```bash
# 1. Install dependencies
npm install

# 2. Create local environment file (optional for UI preview; required for live integrations)
cp .env.example .env

# 3. Start development server
npm run dev

# 4. Type-check and build for production
npm run build

# 5. Preview production build locally
npm run preview
```

> **Windows PowerShell note:** If PowerShell execution policy blocks `npm`, run `npm.cmd install`, `npm.cmd run dev`, and `npm.cmd run build`.

---

## Environment Configuration

Edit `.env` (or configure Environment Variables in Vercel):

| Variable | Purpose | Example |
| :--- | :--- | :--- |
| `VITE_ENQUIRY_ENDPOINT` | Deployed Google Apps Script `/exec` URL | `https://script.google.com/macros/s/.../exec` |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number in international digits (no `+` or spaces) | `9198XXXXXXXX` |
| `VITE_SITE_URL` | Production canonical domain for SEO & OG metadata | `https://nicocoachingclasses.vercel.app` |

---

## Google Sheets Integration

Follow [`docs/GOOGLE_SHEETS_SETUP.md`](./docs/GOOGLE_SHEETS_SETUP.md) to create the `Nico Coaching Classes - Enquiries` spreadsheet, deploy [`apps-script/Code.gs`](./apps-script/Code.gs), and configure `VITE_ENQUIRY_ENDPOINT`.

Until `VITE_ENQUIRY_ENDPOINT` is configured, submitting an enquiry form safely displays a clear configuration notice and never falsely claims the enquiry was saved.

---

## WhatsApp Configuration

Set `VITE_WHATSAPP_NUMBER` in `.env` (e.g., `9198XXXXXXXX`).
- When configured, the floating WhatsApp button and course-specific WhatsApp links open `https://wa.me/...` with a prefilled enquiry message.
- When unconfigured, clicking the button opens a helpful notice directing visitors to the online Admission Enquiry form rather than failing silently or opening a broken URL.

---

## Customizing Content

All editable institute data lives in `src/data/`:
- `src/data/siteConfig.ts` — Brand name, Thane address placeholder, phone/email placeholders, Google Maps embed URL, social links.
- `src/data/courses.ts` — Course descriptions, subjects, methodology, FAQs.
- `src/data/faculty.ts` — Faculty profiles and designations.
- `src/data/results.ts` — Verified student results and exam milestones.
- `src/data/testimonials.ts` — Verified parent/student feedback.
- `src/data/gallery.ts` — Institute gallery images and captions.

---

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/).
3. Framework preset: **Vite** (`npm run build`, output directory `dist`).
4. Add `VITE_ENQUIRY_ENDPOINT`, `VITE_WHATSAPP_NUMBER`, and `VITE_SITE_URL` in Vercel **Environment Variables**.
5. Deploy. `vercel.json` handles client-side React Router fallback rewrites automatically.
