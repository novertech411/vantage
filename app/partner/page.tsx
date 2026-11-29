import type { Metadata } from 'next'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { pageMetadata } from '@/lib/seo'
import { partnerMailto } from '@/lib/site-data'
import { getServerRegion } from '@/lib/get-server-region'
import { getRegionMedia } from '@/lib/region-media'

export const metadata: Metadata = pageMetadata({
  title: 'Partner With Us',
  description:
    'Partner with Eagle Eye on clinical evaluation, research, and community outreach to make earlier eye assessment more accessible.',
  path: '/partner',
})

export default async function PartnerPage() {
  const region = await getServerRegion()
  const media = getRegionMedia(region)

  return (
    <>
      <section className="ptn-hero">
        <div className="shell ptn-hero-grid">
          <div>
            <div className="eyebrow">Partnerships</div>
            <h1>Bring advanced eye care to more people</h1>
            <p className="lead">
              We welcome eye hospitals, specialist practices, academic groups,
              and community care networks that share our ambition for earlier,
              more accessible eye assessment.
            </p>
            <div className="ptn-hero-actions">
              <a className="btn" href="#partner">
                Become a partner <ArrowDown size={16} />
              </a>
              <a className="btn secondary" href="#partnership-opportunities">
                Explore partnership opportunities
              </a>
            </div>
          </div>

          <figure className="ptn-hero-media">
            <img
              src={media.clinicWorkflow.src}
              srcSet={media.clinicWorkflow.srcSet}
              sizes="(max-width: 800px) 100vw, 50vw"
              alt="A gloved clinician works at a laptop beside an Eagle Eye banner."
              width={1200}
              height={800}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="section ptn-experience">
        <div className="shell">
          <div className="eyebrow">Experience to date</div>
          <h2>Experience from screenings and hospital collaborations</h2>

          <div className="ptn-exp-grid">
            <div className="ptn-exp-stats">
              <div className="ptn-exp-stat">
                <strong>1,000+</strong>
                <span>people screened</span>
              </div>
              <div className="ptn-exp-stat">
                <strong>3</strong>
                <span>hospital collaborations</span>
              </div>
            </div>

            <div className="ptn-exp-copy">
              <p className="ptn-exp-lead">
                More than 1,000 people screened. Three hospital collaborations.
              </p>
              <p>
                Working in screening settings and alongside hospital teams gives
                us two perspectives on the same visit. The first clinician needs
                a usable examination. The specialist needs to understand the
                finding that brought the patient through the door. Both
                perspectives guide the development of Eagle Lens.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section ptn-opps" id="partnership-opportunities">
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">Collaboration</div>
            <h2>Where we can work together.</h2>
          </div>

          <div className="ptn-rows">
            <div className="ptn-row">
              <h3>Eye hospitals and specialist practices</h3>
              <div className="ptn-row-body">
                <p>
                  A cornea service can help compare tissue measurements with the
                  injury or recovery observed over successive visits. Retina and
                  glaucoma services can help assess whether a frontline
                  examination provides enough detail to prioritize a referral.
                </p>
              </div>
            </div>

            <div className="ptn-row">
              <h3>Academic and clinical research groups</h3>
              <div className="ptn-row-body">
                <p>
                  We welcome partners in ophthalmology, visual science,
                  biomedical engineering, and brain health. One important
                  question is repeatability: how much must a reading change
                  before a clinician can distinguish a meaningful difference
                  from ordinary measurement variation?
                </p>
              </div>
            </div>

            <div className="ptn-row">
              <h3>Primary care and community networks</h3>
              <div className="ptn-row-body">
                <p>
                  Follow-up is an outcome that matters to patients. We want to
                  work with teams that can evaluate the journey from an initial
                  screening to specialist review and identify where a patient
                  needs more support.
                </p>
                <figure className="ptn-row-media">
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
            </div>
          </div>
        </div>
      </section>

      <section className="section ptn-closing" id="partner">
        <div className="shell">
          <div className="ptn-closing-panel">
            <div>
              <h2>Become a partner</h2>
              <p>
                Tell us which patients you serve, which clinical decision you
                want to improve, and what evidence would make a difference in
                your practice.
              </p>
            </div>
            <a href={partnerMailto} className="btn light">
              Email the Eagle Eye team <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
