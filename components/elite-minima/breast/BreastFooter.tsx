"use client"

import Image from "next/image"
import { CalendarDays, Phone } from "lucide-react"
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa"
import { BRAND, BRAND_FULL, FACEBOOK_URL, IMAGES, INSTAGRAM_URL, PHONES, PHONE_TEL, WHATSAPP_URL } from "../config"
import { track } from "../track"
import { BREAST_BRANCH, FINAL, NAV } from "./content"

const call = (section: string) => () => track("call_click", { branch: BREAST_BRANCH, section })
const whatsapp = (section: string) => () => track("whatsapp_click", { branch: BREAST_BRANCH, section })

/** Footer, plus the action bar fixed to the bottom of the screen on phones. */
export default function BreastFooter() {
  return (
    <>
      <footer className="b-ft">
        <div className="b-wrap">
          <div className="b-ft-grid">
            <div>
              <Image src={IMAGES.logoLockup} alt={BRAND_FULL} width={776} height={180} />
              <address>{FINAL.address}</address>
            </div>
            <nav aria-label="Footer">
              <p className="b-ft-h">Breast Health</p>
              <ul>
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href}>{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="b-ft-h">Call</p>
              <ul>
                {PHONES.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} onClick={call("footer")}>
                      {p.display}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="b-ft-base">
            <span>
              © {new Date().getFullYear()} {BRAND} · <a href="/privacy-policy">Privacy Policy</a>
            </span>
            <div className="b-social">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram size={18} aria-hidden />
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebookF size={16} aria-hidden />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" onClick={whatsapp("footer")}>
                <FaWhatsapp size={18} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <nav className="b-mbar" aria-label="Quick contact">
        <a href={`tel:${PHONE_TEL}`} onClick={call("sticky-bar")}>
          <Phone size={17} aria-hidden />
          Call
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={whatsapp("sticky-bar")}>
          <FaWhatsapp size={18} aria-hidden />
          WhatsApp
        </a>
        <a href="#book">
          <CalendarDays size={17} aria-hidden />
          Book
        </a>
      </nav>
    </>
  )
}
