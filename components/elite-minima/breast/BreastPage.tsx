import { Fraunces, Manrope } from "next/font/google"
import SmoothScroll from "../SmoothScroll"
import BreastHeader from "./BreastHeader"
import BreastHero from "./BreastHero"
import BreastForm from "./BreastForm"
import BreastConditions from "./BreastConditions"
import BreastTreatments from "./BreastTreatments"
import BreastJourney from "./BreastJourney"
import BreastWhy from "./BreastWhy"
import BreastTestimonials from "./BreastTestimonials"
import BreastVideos from "./BreastVideos"
import BreastFaq from "./BreastFaq"
import BreastFinalCta from "./BreastFinalCta"
import BreastFooter from "./BreastFooter"
import "./breast.css"

// This page's own pair, not the site-wide Lato: a serif for headings and a
// grotesque for text, matching the reference design.
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-fraunces", display: "swap" })
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" })

/** The breast care landing page, sections in the order of the content deck. */
export default function BreastPage() {
  return (
    <div id="top" className={`breast ${fraunces.variable} ${manrope.variable}`}>
      <SmoothScroll />
      <BreastHeader />
      <main>
        <BreastHero />
        <BreastForm />
        <BreastConditions />
        <BreastTreatments />
        <BreastVideos />
        <BreastJourney />
        <BreastWhy />
        <BreastTestimonials />
        <BreastFaq />
        <BreastFinalCta />
      </main>
      <BreastFooter />
    </div>
  )
}
