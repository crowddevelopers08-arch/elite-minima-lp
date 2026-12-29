"use client"

import { useState } from "react"
import Image from "next/image"
import { MapPin, Menu, X } from "lucide-react"
import { ADDRESS_SHORT, BRAND_FULL, IMAGES } from "../config"
import BreastPhones from "./BreastPhones"
import { BOOK_CTA, NAV } from "./content"

/** Contact strip, logo and in-page navigation. Collapses to a menu below 1140px. */
export default function BreastHeader() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="b-top">
        <div className="b-top-in">
          <span className="b-top-loc">
            <MapPin size={14} aria-hidden />
            {ADDRESS_SHORT}
          </span>
          <span className="b-top-links">
            <BreastPhones section="top-bar" />
          </span>
        </div>
      </div>

      <header className="b-hd" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
        <div className="b-hd-in">
          <a href="#top" className="b-logo" aria-label={`${BRAND_FULL}, back to top`}>
            <Image src={IMAGES.logoLockup} alt={BRAND_FULL} width={776} height={180} priority />
          </a>
          <nav className="b-nav" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#book" className="b-btn b-hd-book">
            {BOOK_CTA}
          </a>
          <button
            type="button"
            className="b-menu-btn"
            aria-expanded={open}
            aria-controls="breast-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
        {open && (
          <nav id="breast-menu" className="b-menu" aria-label="Mobile" onClick={() => setOpen(false)}>
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
            <a href="#book" className="b-btn">
              {BOOK_CTA}
            </a>
          </nav>
        )}
      </header>
    </>
  )
}
