/**
 * CENTRAL CONFIGURATION & CONTENT PLACEHOLDERS
 * ---------------------------------------------------------------------------
 * Update this single file whenever you receive final assets:
 *   F. NESTUGE_CHECKOUT_URL (Nestuge product checkout URL)
 *   G. META_PIXEL_ID (read from VITE_META_PIXEL_ID environment variable)
 *   A. INSTRUCTOR_MEDIA.heroImageUrl & profileImageUrl (Surplus Obem's photos)
 *   B. INSTRUCTOR_MEDIA.introVideoUrl (Optional introduction video URL/embed)
 *   C & D. TESTIMONIALS (Text reviews, screenshots, and video testimonials)
 *   E. COURSE_PREVIEW_IMAGES (Course curriculum screenshots / previews)
 */

export const NESTUGE_CHECKOUT_URL: string =
  (typeof import.meta !== "undefined" &&
    import.meta.env?.VITE_NESTUGE_CHECKOUT_URL?.trim()) ||
  "";

export const META_PIXEL_ID: string =
  (typeof import.meta !== "undefined" &&
    import.meta.env?.VITE_META_PIXEL_ID?.trim()) ||
  "";

export interface InstructorMediaConfig {
  /** Path in public/ (e.g. "/images/surplus-hero.jpg") or full HTTPS URL */
  heroImageUrl: string;
  /** Path in public/ or full HTTPS URL for the instructor profile section */
  profileImageUrl: string;
  /** Optional MP4 URL or YouTube/Vimeo embed URL */
  introVideoUrl: string;
  /** Alt text for accessibility */
  photoAlt: string;
}

export const INSTRUCTOR_MEDIA: InstructorMediaConfig = {
  heroImageUrl: "/images/surplus-obem.jpg",
  profileImageUrl: "/images/surplus-obem.jpg",
  introVideoUrl: "",
  photoAlt: "Surplus Obem — Founder and Instructor of Paid Survey Academy",
};

export interface CoursePreviewImage {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
}

/**
 * E. Platform workflow preview screenshots (links/domains blurred to protect training platforms).
 */
export const COURSE_PREVIEW_IMAGES: CoursePreviewImage[] = [
  {
    id: "step-qualify",
    title: "1. Qualify for Available Surveys",
    caption: "Match with legitimate international market research questionnaires from your phone.",
    imageUrl: "/images/proofs/survey-qualified.jpg",
  },
  {
    id: "step-complete",
    title: "2. Complete & Earn Rewards",
    caption: "Completed surveys credit rewards directly to your platform balance (GBP / USD).",
    imageUrl: "/images/proofs/survey-completed-gbp.jpg",
  },
  {
    id: "step-cashout",
    title: "3. Redeem Through Flexible Options",
    caption: "Redeem eligible balances via PayPal, Virtual Visa cards, or gift cards.",
    imageUrl: "/images/proofs/cashout-options-usd.jpg",
  },
];

export interface TestimonialItem {
  id: string;
  /** Label or student name */
  studentName: string;
  /** Optional platform / reward detail */
  location?: string;
  /** Optional student portrait URL */
  studentPhotoUrl?: string;
  /** Optional written student feedback */
  quote?: string;
  /** Optional screenshot/evidence image URL */
  screenshotUrl?: string;
  screenshotAlt?: string;
  /** Optional MP4 URL or YouTube/Vimeo embed URL for video testimonials */
  videoUrl?: string;
}

/**
 * C & D. Verified payout & reward proof screenshots (URLs/domains blurred).
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "proof-paypal-gbp",
    studentName: "£20.44 GBP PayPal Transfer",
    location: "Claimed International Survey Payout",
    screenshotUrl: "/images/proofs/payout-paypal-gbp.jpg",
    screenshotAlt: "PayPal transfer confirmation showing £20.44 GBP payout claimed from an international survey platform",
  },
  {
    id: "proof-balance-gbp",
    studentName: "£6.01 GBP Ready for Payout",
    location: "823 Points • Qualified to Redeem",
    screenshotUrl: "/images/proofs/payout-balance-gbp.jpg",
    screenshotAlt: "Survey account payout dashboard showing £6.01 GBP cash balance qualified for payout",
  },
  {
    id: "proof-rewards-usd",
    studentName: "$5.17 USD Verified Balance",
    location: "Account Verified • Ready to Cash Out",
    screenshotUrl: "/images/proofs/rewards-usd-verified.jpg",
    screenshotAlt: "Verified survey rewards dashboard showing $5.17 USD ready to redeem",
  },
  {
    id: "proof-earning-usd",
    studentName: "$5.20 USD Balance Built Step by Step",
    location: "Real Survey Credit (+45¢ Added)",
    screenshotUrl: "/images/proofs/survey-earning-usd.jpg",
    screenshotAlt: "Survey completion screen showing $5.20 USD balance after earning 45 cents on a survey",
  },
  {
    id: "proof-email-usd",
    studentName: "$5.00 USD PayPal Payout Received",
    location: "Confirmed Reward Transfer Email",
    screenshotUrl: "/images/proofs/payout-email-usd.jpg",
    screenshotAlt: "PayPal email confirmation showing $5.00 USD reward payout received",
  },
  {
    id: "proof-visa-points",
    studentName: "1,286 Points Ready to Redeem",
    location: "Instant Visa Gift Card Payout Eligible",
    screenshotUrl: "/images/proofs/rewards-visa-points.jpg",
    screenshotAlt: "Rewards screen showing 1,286 points ready to redeem for instant Visa gift card payout",
  },
];
