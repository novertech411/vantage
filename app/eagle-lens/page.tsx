import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { EagleLens } from '@/components/site/eagle-lens'
import { Applications } from '@/components/site/applications'
import { Contact } from '@/components/site/contact'

export const metadata: Metadata = pageMetadata({
  title: "Eagle Lens — Portable Retinal Imaging",
  description:
    "Eagle Lens pairs a compact optical attachment with a smartphone to capture retinal images, with AI analysis that helps clinicians spot early signs of glaucoma.",
  path: "/eagle-lens",
})

export default function EagleLensPage() {
  return (
    <>
      <h1 className="sr-only">Eagle Lens: portable smartphone retinal imaging with AI support</h1>
      <EagleLens />
      <Applications />
      <Contact />
    </>
  )
}
