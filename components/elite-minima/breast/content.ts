// Copy for the breast care landing page at /breast.
//
// Transcribed from the approved content deck; components hold layout only, so a
// wording change never means touching a component. `titleEm` is the run a
// heading sets in italics: joined, the two parts read exactly as the deck does.

import { IMAGES } from "../config"

/** Branch tag so leads from this page are separable in TeleCRM / the sheet. */
export const BREAST_BRANCH = "Elite Minima Clinic — Breast Care"

export const NAV = [
  { label: "Breast Care", href: "#care" },
  { label: "Diagnosis & Treatment", href: "#treatments" },
  { label: "Your Journey", href: "#journey" },
  { label: "Why Elite Minima", href: "#why" },
  { label: "FAQs", href: "#faq" },
] as const

export const BOOK_CTA = "Book Your Consultation"

/* ── Section 1 · Hero ────────────────────────────────────────────────────── */

export const HERO = {
  eyebrow: "Breast Surgeon, Chennai",
  title: "Consult",
  /** Kept on one line at every width. */
  titleName: "Dr G. Vijayalakshmi",
  titleEm: "Now",
  lead: "Specialist treatment for breast lumps, breast cancer, chronic breast pain and nipple discharge.",
  photo: IMAGES.drVijayalakshmi,
  /** The same portrait with its studio backdrop removed, for the hero's purple panel. */
  cutout: "/breast/dr-vijayalakshmi.webp",
  photoAlt: "Dr G. Vijayalakshmi, breast surgeon in Chennai, smiling, in a white coat with a stethoscope",
} as const

export const HERO_TRUST = ["Breast Lump Treatment", "Breast Cancer Care", "Breast Pain"] as const

export const USPS = [
  { label: "Surgeries Performed*", value: "4,000+" },
  { label: "Years of Experience*", value: "12+" },
  { label: "Specialist", value: "Surgical Care" },
] as const

/* ── Section 2 · Form ────────────────────────────────────────────────────── */

/* The deck's list stops at "Lump / can…". These are the four conditions the
   page itself covers. */
export const FORM_DISEASES = ["Breast Lump", "Breast Cancer", "Breast Pain", "Nipple Discharge"] as const

/* ── Section 3 · Conditions ──────────────────────────────────────────────── */

export const CARE = {
  eyebrow: "Noticed a change? Start here.",
  title: "Comprehensive Care for",
  titleEm: "Breast Health",
  lead: "From initial evaluation to treatment and recovery, we focus on care tailored to individual clinical requirements.",
  cta: "Explore Your Treatment Options",
} as const

/* Card photographs live in /public/breast; sources are listed in
   public/breast/CREDITS.md. They illustrate the card title beside them, so
   they carry an empty alt rather than repeating it. */
export const CONDITIONS = [
  {
    title: "Breast Cancer Care",
    // The deck's sentence is cut off after "treatment planning for".
    desc: "Specialist evaluation, diagnostic guidance and individualised treatment planning.",
    img: "/breast/cancer-care.webp",
  },
  {
    title: "Breast Lump Treatment",
    desc: "Evaluation of breast lumps, with monitoring or surgical removal considered according to the diagnosis and clinical findings.",
    img: "/breast/lump.webp",
  },
  {
    title: "Breast Pain",
    desc: "Detailed assessment of persistent breast pain, tenderness and fibrocystic breast changes to identify suitable management options.",
    img: "/breast/pain.webp",
  },
  {
    title: "Nipple Discharge Treatment",
    desc: "Clinical evaluation and appropriate investigations to understand the underlying cause of abnormal nipple discharge.",
    img: "/breast/discharge.webp",
  },
] as const

/* ── Section 4 · Diagnostic & treatment approach ─────────────────────────── */

export const APPROACH = {
  eyebrow: "Diagnostic & Treatment Options",
  title: "Accurate Diagnosis.",
  titleEm: "Appropriate Treatment.",
  lead: "Every treatment plan begins with understanding the condition.",
  cta: "Schedule Your Visit",
} as const

export const TREATMENTS = [
  {
    title: "Clinical Breast Examination",
    desc: "Detailed evaluation of breast symptoms and medical history.",
    img: "/breast/examination.webp",
  },
  {
    title: "Breast Imaging",
    desc: "Ultrasound or mammography recommendations, where required.",
    img: "/breast/imaging.webp",
  },
  {
    title: "Breast Biopsy",
    desc: "Further investigation of suspicious breast changes, where indicated.",
    img: "/breast/biopsy.webp",
  },
  {
    title: "Non-Surgical Management",
    desc: "Monitoring, medication and supportive care for suitable conditions.",
    img: "/breast/non-surgical.webp",
  },
  {
    title: "Breast Lump Removal",
    desc: "Surgical removal when clinically recommended.",
    img: "/breast/removal.webp",
  },
  {
    title: "Breast Cancer Treatment Planning",
    desc: "Individualised surgical evaluation and multidisciplinary referral where required.",
    img: "/breast/planning.webp",
  },
] as const

/* ── Section 5 · Patient journey ─────────────────────────────────────────── */

export const JOURNEY = {
  eyebrow: "Patient Journey",
  title: "Your Journey Towards",
  titleEm: "Better Breast Health",
  cta: "Take the First Step Today",
} as const

export const STEPS = [
  { title: "Private Consultation", desc: "Discuss breast concerns and medical history in a confidential environment." },
  { title: "Clinical Evaluation", desc: "Understand the condition through examination and recommended investigations." },
  { title: "Diagnosis & Treatment Planning", desc: "Receive clear guidance on the diagnosis and available treatment options." },
  { title: "Personalised Treatment", desc: "Proceed with the clinically appropriate non-surgical or surgical treatment." },
  { title: "Recovery & Follow-Up", desc: "Receive guidance and follow-up support based on individual recovery requirements." },
] as const

/* ── Section 7 · Why Elite Minima (the deck has no section 6) ────────────── */

export const WHY = {
  eyebrow: "Why Choose Elite Minima?",
  title: "Breast Care Built",
  titleEm: "Around You",
  points: [
    "Experienced Surgical Team",
    "Personalised Treatment Planning",
    "Minimally Invasive Surgical Options, Where Appropriate",
    "Confidential Consultations",
    "Patient-Focused Recovery Support",
    "Convenient Location in Anna Nagar",
  ],
} as const

/* ── Section 8 · Testimonials ────────────────────────────────────────────── */

export const STORIES_COPY = {
  eyebrow: "Patient Testimonials",
  title: "Real Experiences.",
  titleEm: "Personalised Care.",
  lead: "Discover experiences shared by patients who have received care at Elite Minima.",
} as const

export interface Story {
  name: string
  /** Where it came from, e.g. "Google review". */
  source: string
  /** The patient's own words. Leave out for a video. */
  quote?: string
  /** A consented patient video: its page, and a still to show in the slide. */
  videoUrl?: string
  poster?: string
}

/**
 * Empty on purpose. The deck asks for verified Google reviews and consented
 * patient videos about breast care only, and none have been supplied. Add them
 * here and the carousel appears; until then the section links to the clinic's
 * Google listing. Do not fill this with invented quotes or with reviews of
 * other procedures.
 */
export const STORIES: Story[] = []

/* ── Section 9 · FAQ ─────────────────────────────────────────────────────── */

export const FAQS = [
  {
    q: "Are all breast lumps cancerous?",
    a: "No. Breast lumps may develop due to benign conditions such as fibroadenomas or cysts. A clinical evaluation is important to determine the cause.",
  },
  {
    q: "Can chronic breast pain be treated without surgery?",
    a: "Yes, depending on the underlying cause. Suitable cases may be managed with medication, supportive measures and regular monitoring.",
  },
  {
    q: "Is nipple discharge always a serious condition?",
    a: "Not necessarily. However, persistent, spontaneous or blood-stained discharge should be medically evaluated.",
  },
  {
    q: "What investigations are required for a breast lump?",
    a: "Depending on clinical findings, the doctor may recommend ultrasound, mammography or a biopsy.",
  },
  {
    q: "How much does breast lump removal surgery cost in Chennai?",
    a: "The cost depends on the diagnosis, investigations and surgical procedure required. An evaluation is necessary to provide an individualised estimate.",
  },
  {
    q: "Is a private breast consultation available?",
    a: "Contact our team to arrange a confidential consultation at Elite Minima.",
  },
] as const

/* ── Section 10 · Final conversion ───────────────────────────────────────── */

export const FINAL = {
  title: "Take the First Step Towards",
  titleEm: "Better Breast Health.",
  lead: "Get professional guidance, understand your condition and explore suitable treatment options at Elite Minima.",
  cta: "Schedule Your Consultation",
  address:
    "Ground Floor, New No. 47/1, Old No. Z-165, MIG Flat 64A, Block 64, 5th Avenue, Anna Nagar, Chennai – 600040.",
} as const
