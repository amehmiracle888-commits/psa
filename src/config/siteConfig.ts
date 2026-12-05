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
 * E. Featured platform payout & workflow screenshots (links/domains blurred).
 * Ordered with the £20.44 GBP PayPal transfer first.
 */
export const COURSE_PREVIEW_IMAGES: CoursePreviewImage[] = [
  {
    id: "featured-paypal-gbp",
    title: "£20.44 GBP PayPal Transfer",
    caption: "Real international survey payout claimed directly to PayPal.",
    imageUrl: "/images/proofs/payout-paypal-gbp.jpg",
  },
  {
    id: "featured-balance-gbp",
    title: "£6.01 GBP Ready for Payout",
    caption: "Verified survey balance qualified and ready to redeem.",
    imageUrl: "/images/proofs/payout-balance-gbp.jpg",
  },
  {
    id: "featured-cashout-options",
    title: "Flexible Global Cashout Options",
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
 * C & D. Student WhatsApp written reviews & verified payout proof screenshots (links/domains blurred).
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "wa-review-gbp20",
    studentName: "First £20 PayPal Payout — Student Review",
    location: "WhatsApp Review • Paid Survey Academy",
    screenshotUrl: "/images/proofs/wa-review-gbp20.jpg",
    screenshotAlt: "WhatsApp student testimonial celebrating their first £20 PayPal survey payout",
  },
  {
    id: "wa-review-usd50",
    studentName: "$50.00 USD Payout — Student Review",
    location: "WhatsApp Review • Coach Surplus Mentorship",
    screenshotUrl: "/images/proofs/wa-review-usd50.jpg",
    screenshotAlt: "WhatsApp student testimonial celebrating a $50.00 USD payout after joining Coach Surplus",
  },
  {
    id: "wa-review-gbp6",
    studentName: "From Skeptical to £6.01 GBP Payout",
    location: "WhatsApp Review • Paid Survey Academy",
    screenshotUrl: "/images/proofs/wa-review-gbp6.jpg",
    screenshotAlt: "WhatsApp student review sharing their £6.01 GBP balance and mentorship experience",
  },
  {
    id: "wa-review-surplus",
    studentName: "Consistent Online Survey Wins",
    location: "WhatsApp Review • Coach Surplus Mentorship",
    screenshotUrl: "/images/proofs/wa-review-surplus.jpg",
    screenshotAlt: "WhatsApp student testimonial thanking Coach Surplus for mentorship and survey payouts",
  },
  {
    id: "wa-review-day1",
    studentName: "First-Day Progress — Student Review",
    location: "WhatsApp Review • Paid Survey Academy",
    screenshotUrl: "/images/proofs/wa-review-day1.jpg",
    screenshotAlt: "WhatsApp student review sharing first-day survey earnings progress",
  },
  {
    id: "proof-rewards-usd",
    studentName: "$5.17 USD Verified Balance",
    location: "Account Verified • Ready to Cash Out",
    screenshotUrl: "/images/proofs/rewards-usd-verified.jpg",
    screenshotAlt: "Verified survey rewards dashboard showing $5.17 USD ready to redeem",
  },
];
