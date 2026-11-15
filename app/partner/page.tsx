import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { Contact } from '@/components/site/contact'

export const metadata: Metadata = pageMetadata({
  title: "Partner With Us",
  description:
    "Partner with Eagle Eye on research, clinical deployment, technology and community outreach to bring AI-assisted eye screening to more people.",
  path: "/partner",
})

export default function PartnerPage() {
  return (
    <>
      <h1 className="sr-only">Partner with Eagle Eye</h1>
      <Contact />
    </>
  )
}
