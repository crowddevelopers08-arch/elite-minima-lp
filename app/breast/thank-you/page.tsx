import type { Metadata } from "next"
import Image from "next/image"

import ThankYouPanel from "@/components/elite-minima/ThankYouPanel"
import { BRAND_FULL, IMAGES, PHONES } from "@/components/elite-minima/config"
import { BREAST_BRANCH } from "@/components/elite-minima/breast/content"

export const metadata: Metadata = {
  title: "Thank you — Elite-Minima, Anna Nagar",
  description: "Your breast care consultation request has been received. Our team will call you shortly to confirm your slot.",
  robots: { index: false, follow: false },
}

/** Confirmation for the /breast form, on its own route so its conversions are
    attributable. Same shell and shared panel as the other pages'. */
export default function BreastThankYouPage() {
  return (
    <div className="elite flex min-h-screen flex-col bg-[var(--e-canvas)]">
      <header className="border-b border-[var(--e-line)] bg-white px-5 py-4 sm:px-8">
        <a
          href="/breast"
          className="mx-auto flex w-full max-w-[1180px] items-center"
          aria-label={`${BRAND_FULL} — back to the breast care page`}
        >
          <Image src={IMAGES.logoLockup} alt={BRAND_FULL} width={776} height={180} priority className="h-9 w-auto sm:h-10" />
        </a>
      </header>

      <main className="ribbon-wash relative flex flex-1 items-center justify-center overflow-hidden px-5 py-12 sm:py-16">
        <ThankYouPanel phones={PHONES} homeHref="/breast" homeLabel="Back to breast care" branch={BREAST_BRANCH} />
      </main>
    </div>
  )
}
