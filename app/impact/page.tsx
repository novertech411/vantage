import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { Challenge } from '@/components/site/challenge'
import { Contact } from '@/components/site/contact'

export const metadata: Metadata = pageMetadata({
  title: "Our Impact — Preventing Avoidable Blindness",
  description:
    "Over a billion people live with preventable or unaddressed vision impairment. See why earlier glaucoma and eye disease screening matters, and how Eagle Eye helps close the gap.",
  path: "/impact",
})

export default function ImpactPage() {
  return (
    <>
      <h1 className="sr-only">Our impact: earlier eye screening to prevent avoidable blindness</h1>
      <Challenge />
      <Contact />
    </>
  )
}
