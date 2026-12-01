# Paid Survey Academy (PSA) — Deployment, Placeholders & Meta Pixel Setup Guide

## 1. Central Content & Link Configuration (`src/config/siteConfig.ts`)

All placeholders live in one file (`src/config/siteConfig.ts`) so you never need to edit multiple components:

| Placeholder Key | Purpose |
| --- | --- |
| `NESTUGE_CHECKOUT_URL` | Official Nestuge product checkout URL (also reads `VITE_NESTUGE_CHECKOUT_URL`). While empty (`""`), CTAs disable checkout gracefully and never send visitors to a broken link. |
| `META_PIXEL_ID` | Reads `VITE_META_PIXEL_ID` from `.env` / Vercel Environment Variables. |
| `INSTRUCTOR_MEDIA.heroImageUrl` | Path (e.g. `"/images/surplus-hero.jpg"`) or URL for Surplus Obem's hero photo. |
| `INSTRUCTOR_MEDIA.profileImageUrl` | Path or URL for Section 9 Instructor Profile photo. |
| `INSTRUCTOR_MEDIA.introVideoUrl` | Optional MP4 video URL or YouTube/Vimeo embed link. |
| `COURSE_PREVIEW_IMAGES` | Optional course screenshots shown inside Section 7 when provided. |
| `TESTIMONIALS` | Array of real student reviews, optional student avatars, and screenshot evidence. Hidden automatically when empty. |

---

## 2. Meta Pixel Configuration (`VITE_META_PIXEL_ID`)

### Step A — Set Environment Variable
1. Copy `.env.example` to `.env` locally (or add in Vercel Project Settings → Environment Variables):
   ```env
   VITE_META_PIXEL_ID=YOUR_NUMERIC_PIXEL_ID
   VITE_NESTUGE_CHECKOUT_URL=https://your-nestuge-checkout-url
   ```
2. Leave `VITE_META_PIXEL_ID` blank in development if you don't want test traffic polluting your ad pixel.

### Step B — Events Implemented (`src/lib/metaPixel.ts`)
- **`PageView`**: Fires once when the landing page loads (deduplicated against React StrictMode double mounts).
- **`ViewContent`**: Fires once when the sales landing page mounts (`content_name: "Paid Survey Academy"`).
- **`InitiateCheckout`**: Fires ONLY when a visitor clicks a CTA button and a valid `NESTUGE_CHECKOUT_URL` is configured.
- **`Lead`**: Helper `trackLead()` is available if a lead form is added later (never fired artificially).
- **`Purchase`**: **NOT fired on CTA clicks.**

### Important Limitation on `Purchase` Tracking (External Nestuge Checkout)
Because Nestuge hosts the checkout externally on Nestuge's own domain, this standalone landing page **cannot verify completed payments on its own**.
- Never trigger `Purchase` when someone merely clicks a CTA button.
- Once Nestuge checkout is connected, track real purchases via one of:
  1. Adding your Meta Pixel ID directly inside **Nestuge's product tracking settings** (so Nestuge fires `Purchase` on its confirmed order receipt page), and/or
  2. Configuring a **Nestuge Thank-You Redirect** back to a confirmed URL with a server-verified transaction reference or **Meta Conversions API (CAPI)** webhook calling `trackVerifiedPurchase()` with `verifiedByServer: true` + unique `transactionRef` (for browser + CAPI deduplication via `eventID`).

### Step C — Testing Meta Pixel Events
1. Open **Meta Events Manager** → select your Pixel → **Test Events**.
2. Enter your deployed subdomain URL (e.g. `https://psa.ipcore.com.ng/?utm_source=facebook&utm_medium=paid_social&utm_campaign=test`).
3. Confirm **`PageView`** and **`ViewContent`** each appear **exactly once** on load.
4. Click any orange CTA button (once `NESTUGE_CHECKOUT_URL` is set) and confirm **`InitiateCheckout`** fires cleanly and preserves `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, and `fbclid` into the Nestuge URL.
5. Test inside both the **Facebook Mobile In-App Browser** and **Instagram Mobile In-App Browser** (Android & iOS) to verify attribution preservation and sticky mobile CTA behavior.

---

## 3. Standalone Subdomain Deployment (Vercel)

This folder (`paid-survey-academy/`) is completely independent of the parent project (`surplus`):
1. Deploy as its own Vercel project (Root Directory = `paid-survey-academy`, Framework Preset = `Vite`, Output Directory = `dist`).
2. Add your custom subdomain in Vercel (e.g., `academy.ipcore.com.ng` or `psa.ipcore.com.ng`) and point a `CNAME` DNS record to `cname.vercel-dns.com`.
3. Set `VITE_META_PIXEL_ID` and `VITE_NESTUGE_CHECKOUT_URL` in the Vercel project's environment variables and redeploy.
