import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { Vision } from '@/components/site/vision'
import { Contact } from '@/components/site/contact'

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Eagle Eye is a Nigerian health-technology company building portable retinal imaging and AI-assisted screening to make early eye care accessible to every community.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <>
      <h1 className="sr-only">About Eagle Eye — eye care technology built in Nigeria</h1>
      <Vision />
      <Contact />
    </>
  )
}
