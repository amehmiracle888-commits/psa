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
 * E. Course screenshots & preview images.
 * Add items here once available; empty slots are never rendered with fake images.
 */
export const COURSE_PREVIEW_IMAGES: CoursePreviewImage[] = [];

export interface TestimonialItem {
  id: string;
  /** Real student name (or verified initials) supplied by you */
  studentName: string;
  /** Optional country or city */
  location?: string;
  /** Optional student portrait URL */
  studentPhotoUrl?: string;
  /** Real written student feedback */
  quote?: string;
  /** Optional screenshot/evidence image URL */
  screenshotUrl?: string;
  screenshotAlt?: string;
  /** Optional MP4 URL or YouTube/Vimeo embed URL for video testimonials */
  videoUrl?: string;
}

/**
 * C & D. Student testimonials, screenshots & video testimonials.
 * Keep empty until real student content is supplied. Unused cards remain hidden.
 * Supports 1 to 6+ testimonials cleanly.
 */
export const TESTIMONIALS: TestimonialItem[] = [];
