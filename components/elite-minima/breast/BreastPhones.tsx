"use client"

import { track } from "../track"
import { PHONES } from "../config"
import { BREAST_BRANCH } from "./content"

/** Both clinic lines as tel: links, each reporting the click-to-call conversion. */
export default function BreastPhones({ section, icon }: { section: string; icon?: React.ReactNode }) {
  return (
    <>
      {PHONES.map((p) => (
        <a key={p.tel} href={`tel:${p.tel}`} onClick={() => track("call_click", { branch: BREAST_BRANCH, section })}>
          {icon}
          {p.display}
        </a>
      ))}
    </>
  )
}
