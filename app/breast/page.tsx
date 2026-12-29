import type { Metadata } from "next"

import BreastPage from "@/components/elite-minima/breast/BreastPage"

const TITLE = "Breast Surgeon in Chennai | Dr G. Vijayalakshmi — Elite-Minima, Anna Nagar"
const DESCRIPTION =
  "Consult Dr G. Vijayalakshmi, breast surgeon in Anna Nagar, Chennai. Specialist treatment for breast lumps, breast cancer, chronic breast pain and nipple discharge."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Elite Minima — The Surgical Speciality Clinic",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return <BreastPage />
}
