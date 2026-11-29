import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { pageMetadata } from '@/lib/seo'
import { Contact } from '@/components/site/contact'
import { getServerRegion } from '@/lib/get-server-region'
import { getRegionMedia } from '@/lib/region-media'

export const metadata: Metadata = pageMetadata({
  title: 'How It Works',
  description:
    'A walkthrough of Eagle Eye from the first eye examination and specialist review to follow-up care.',
  path: '/how-it-works',
})

export default async function HowItWorksPage() {
  const region = await getServerRegion()
  const media = getRegionMedia(region)

  return (
    <>
      <section className="hiw-hero">
        <div className="shell hiw-hero-grid">
          <div>
            <div className="eyebrow">How it works</div>
            <h1>Advanced eye care at the point of need</h1>
            <p className="lead">
              A first eye examination can take place in a primary care practice,
              a community clinic, or a specialist hospital. Our platform is built
              around the decisions that connect those settings.
            </p>
            <div className="hiw-hero-actions">
              <a className="btn" href="#care-journey">
                See the care journey <ArrowDown size={16} />
              </a>
            </div>
          </div>

          <figure className="hiw-hero-media">
            <img
              src={media.clinicExam.src}
              srcSet={media.clinicExam.srcSet}
              sizes="(max-width: 800px) 100vw, 50vw"
              alt="A clinician examines a patient’s eye with a handheld light."
              width={1200}
              height={800}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="section hiw-journey" id="care-journey">
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">Care journey</div>
            <h2>From the first visit to follow-up.</h2>
          </div>

          <ol className="hiw-timeline">
            <li className="hiw-step">
              <div className="hiw-marker" aria-hidden="true">
                01
              </div>
              <div className="hiw-step-body">
                <h3>At the first visit</h3>
                <p>
                  A patient may arrive with pain, report a gradual change in
                  vision, or feel well during a routine screening. The care team
                  needs to decide whether the examination is sufficient, whether
                  it should be repeated, and whether a specialist should see the
                  patient urgently. Eagle Lens brings portable eye assessment to
                  that first conversation.
                </p>
              </div>
            </li>

            <li className="hiw-step">
              <div className="hiw-marker" aria-hidden="true">
                02
              </div>
              <div className="hiw-step-body hiw-step-split">
                <div>
                  <h3>At the specialist visit</h3>
                  <p>
                    A referral is more useful when it explains what prompted it.
                    The original eye findings, symptoms, and reason for concern
                    give the receiving clinician a starting point. Our focus is
                    continuity between the professional who first saw the
                    patient and the specialist responsible for the next
                    decision.
                  </p>
                </div>
                <figure className="hiw-step-media">
                  <img
                    src={media.clinicWorkflow.src}
                    srcSet={media.clinicWorkflow.srcSet}
                    sizes="(max-width: 800px) 100vw, 45vw"
                    alt="A gloved clinician works at a laptop beside an Eagle Eye banner."
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
            </li>

            <li className="hiw-step">
              <div className="hiw-marker" aria-hidden="true">
                03
              </div>
              <div className="hiw-step-body hiw-followup-panel">
                <h3>At follow-up</h3>
                <p>
                  For someone living with a long-term eye condition, one
                  examination tells only part of the story. An earlier reading
                  gives the clinician a reference for discussing what has
                  changed, what deserves attention, and when the patient should
                  return.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section hiw-practice">
        <div className="shell hiw-practice-grid">
          <div>
            <div className="eyebrow">Evaluation</div>
            <h2>What counts in practice</h2>
            <p className="lead">
              With clinical partners, we want to evaluate three practical
              outcomes: how often an examination is usable, whether the
              specialist can interpret the finding that prompted referral, and
              whether the patient reaches follow-up care.
            </p>
            <div className="hiw-practice-actions">
              <Link className="btn" href="/impact#clinical-applications">
                Explore clinical applications <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <figure className="hiw-practice-media">
            <img
              src={media.communityGlasses.src}
              srcSet={media.communityGlasses.srcSet}
              sizes="(max-width: 800px) 100vw, 50vw"
              alt="A man is fitted with glasses at a community eye outreach event."
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <Contact />
    </>
  )
}
