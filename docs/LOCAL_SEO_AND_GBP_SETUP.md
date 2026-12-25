# Local SEO, Google Search Console & Google Business Profile Setup Guide

This guide covers verifying **Nico Coaching Classes** in Google Search Console and setting up an accurate Google Business Profile for Thane, Maharashtra.

> **Accuracy Rule:** Never add fake street addresses, virtual offices, or unverified reviews/ratings to your website schema or Google Business Profile.

---

## 1. Google Search Console (GSC) Verification

### Option A: HTML Meta Tag (Already Wired in Frontend)
1. Open [Google Search Console](https://search.google.com/search-console/).
2. Click **Add property** → **URL prefix** and enter your live domain (e.g., `https://nicocoachingclasses.vercel.app` or your custom domain).
3. Choose **HTML tag** verification and copy only the `content` token value (not the full `<meta>` tag).
4. Add the token to `.env` (locally) and in **Vercel → Project Settings → Environment Variables**:
   ```env
   VITE_GSC_VERIFICATION=your-verification-token-here
   VITE_SITE_URL=https://your-production-domain.example
   ```
5. Redeploy the site so `usePageMetadata.ts` renders `<meta name="google-site-verification" content="..." />`.
6. Click **Verify** in Google Search Console.

### Option B: DNS TXT Record (Recommended for Custom Domains)
1. In Google Search Console, choose **Domain** property type.
2. Copy the `google-site-verification=...` TXT record.
3. Add the TXT record in your domain registrar's DNS settings and click **Verify**.

### Submitting Your Sitemap
1. After verification, open **Indexing → Sitemaps** in Google Search Console.
2. Submit: `sitemap.xml` (full URL: `https://your-production-domain.example/sitemap.xml`).
3. Confirm `robots.txt` is reachable at `https://your-production-domain.example/robots.txt`.
4. Note: Update the `<loc>` domain inside `public/sitemap.xml` and `public/robots.txt` if you move from `nicocoachingclasses.vercel.app` to a custom domain.

---

## 2. Google Business Profile (GBP) Setup Checklist (Thane, Maharashtra)

Complete this checklist once you have a verified physical coaching centre address and phone line in Thane:

### Business Core Info (NAP Consistency)
- [ ] **Business Name:** `Nico Coaching Classes` (exact match across website, signboard, and GBP — do not stuff keywords into the business name).
- [ ] **Primary Category:** `Coaching Center`
- [ ] **Secondary Categories:** `Tutoring Service`, `Educational Institution` (only select categories that match your actual batches).
- [ ] **Address:** Enter the exact verified shop/floor number, building name, Thane (East or West), Mumbai, Maharashtra, PIN code — and copy the exact same string into `src/data/siteConfig.ts`.
- [ ] **Phone Number:** Add your active admission desk phone number (avoid unverified placeholders).
- [ ] **Website URL:** Add your live canonical domain (`VITE_SITE_URL`).
- [ ] **Opening Hours:** Set accurate Mon–Sat (and Sunday test hours if applicable) matching `siteConfig.ts`.

### Services & Attributes
- [ ] Add verified services matching your pages:
  - School Coaching (Classes 1–9 & SSC)
  - Junior College Coaching (11th–12th HSC Science & Commerce)
  - MHT-CET Coaching
  - JEE Coaching
  - NEET Coaching
  - B.Com Coaching & CA Foundation / Inter
  - Foundation Courses

### Photos & Verification
- [ ] Upload **real** photos of your exterior signboard, classroom desks, whiteboard, and study material desk (do not upload stock or AI images to GBP).
- [ ] Complete Google's postcard / video / phone verification for the Thane address.
- [ ] Update `googleMapsEmbedUrl` and `googleMapsLinkUrl` in `src/data/siteConfig.ts` to point to your verified GBP map pin.

### Reviews & Q&A Policy
- [ ] Collect genuine reviews only from actual parents and students after classes begin.
- [ ] Never buy, incentivize, or fabricate reviews.
- [ ] Answer common parent questions accurately in the GBP Q&A section (batch timings, boards supported, admission process).
