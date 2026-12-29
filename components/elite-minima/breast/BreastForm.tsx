"use client"

import { useState } from "react"
import { Phone } from "lucide-react"
import { BREAST_LEADS_FORM } from "@/lib/forms"
import { PHONES } from "../config"
import { track } from "../track"
import BreastPhones from "./BreastPhones"
import { BOOK_CTA, BREAST_BRANCH, FORM_DISEASES, HERO } from "./content"

/** Section 2: the booking panel. Posts to the same lead API as every other page. */
export default function BreastForm() {
  const [submitting, setSubmitting] = useState(false)
  const [failed, setFailed] = useState(false)

  // Fires only once the browser's own validation has passed.
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const raw = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>
    const q = new URLSearchParams(window.location.search)
    setSubmitting(true)
    setFailed(false)

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: raw.name,
          phone: raw.phone,
          email: raw.email,
          area: raw.disease, // the lead API's generic "concern" column
          branch: BREAST_BRANCH,
          formName: BREAST_LEADS_FORM,
          source: q.get("utm_source") || "direct",
          medium: q.get("utm_medium") || "",
          campaign: q.get("utm_campaign") || "",
          pageUrl: window.location.href,
        }),
      })
      if (!res.ok) throw new Error(`Request failed with ${res.status}`)
      // The disease picked is health information, so it is not sent to analytics.
      track("lead_submit", { branch: BREAST_BRANCH })
      window.location.href = "/breast/thank-you"
    } catch {
      setSubmitting(false)
      setFailed(true)
    }
  }

  return (
    <section id="book" className="b-wrap b-book b-anchor" aria-labelledby="breast-book-title">
      <div className="b-book-card">
        <div className="b-book-side">
          <div aria-hidden className="b-blob" />
          <h2 id="breast-book-title">
            Book Your <em>Consultation</em>
          </h2>
          <p>{HERO.lead}</p>
          <div className="b-book-tel">
            <BreastPhones section="booking" icon={<Phone size={18} aria-hidden />} />
          </div>
        </div>

        <form className="b-form" onSubmit={onSubmit}>
          <label className="b-field">
            Name
            <input name="name" type="text" required autoComplete="name" />
          </label>
          <label className="b-field">
            Phone
            <input
              name="phone"
              type="tel"
              required
              inputMode="numeric"
              pattern="[6-9][0-9]{9}"
              title="A 10-digit Indian mobile number, starting 6–9"
              autoComplete="tel-national"
            />
          </label>
          <label className="b-field">
            Mail
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label className="b-field">
            Disease
            <select name="disease" required defaultValue="">
              <option value="" disabled>
                Select
              </option>
              {FORM_DISEASES.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          {failed && (
            <p className="b-error" role="alert">
              That did not go through. Please call {PHONES.map((p) => p.display).join(" or ")}.
            </p>
          )}
          <div className="b-form-foot">
            <button type="submit" className="b-btn" disabled={submitting}>
              {submitting ? "Sending…" : BOOK_CTA}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
