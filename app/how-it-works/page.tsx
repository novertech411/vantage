import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { Workflow } from '@/components/site/workflow'
import { Contact } from '@/components/site/contact'

export const metadata: Metadata = pageMetadata({
  title: "How It Works — AI Eye Screening Workflow",
  description:
    "Capture, analyze, connect and care: how Eagle Eye turns a portable retinal image into an AI-assisted screening result and a faster referral to an eye specialist.",
  path: "/how-it-works",
})

export default function HowItWorksPage() {
  return (
    <>
      <h1 className="sr-only">How Eagle Eye AI eye screening works</h1>
      <Workflow />
      <Contact />
    </>
  )
}
