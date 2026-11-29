import type { Metadata } from 'next'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { pageMetadata } from '@/lib/seo'
import { Contact } from '@/components/site/contact'
import { getServerRegion } from '@/lib/get-server-region'
import { getRegionMedia } from '@/lib/region-media'

export const metadata: Metadata = pageMetadata({
  title: 'Our Impact — Eye Care Access and Clinical Applications',
  description:
    'Over a billion people live with preventable or unaddressed vision impairment. Explore Eagle Eye’s focus on access to care and clinical applications across corneal health, retinal disease, and brain health.',
  path: '/impact',
})

const whoFactSheetUrl =
  'https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment'
const muchaUrl = 'https://pubmed.ncbi.nlm.nih.gov/25106780/'

export default async function ImpactPage() {
  const region = await getServerRegion()
  const media = getRegionMedia(region)

  return (
    <>
      <section className="imp-hero">
        <div className="shell imp-hero-grid">
          <div>
            <div className="eyebrow">Our impact</div>
            <h1>Too many people miss out on timely eye care</h1>
            <p className="lead">
              Some eye conditions progress before people notice changes in their
              vision. Where screening is unavailable or unaffordable, patients
              can miss the opportunity for early assessment and specialist
              referral.
            </p>
            <div className="imp-hero-actions">
              <a className="btn" href="#clinical-applications">
                Explore clinical applications <ArrowDown size={16} />
              </a>
            </div>
          </div>

          <figure className="imp-hero-media">
            <img
              src={media.communityWomen.src}
              srcSet={media.communityWomen.srcSet}
              sizes="(max-width: 800px) 100vw, 50vw"
              alt="Older women from a rural community, one wearing glasses."
              width={1400}
              height={933}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="imp-access" aria-label="Global vision impairment figures">
        <div className="shell imp-access-grid">
          <div className="imp-access-stat">
            <strong>2.2 billion</strong>
            <p>
              At least 2.2 billion people worldwide live with near or distance
              vision impairment.
            </p>
          </div>
          <div className="imp-access-stat">
            <strong>1 billion+</strong>
            <p>
              For at least 1 billion of those people, the impairment could have
              been prevented or has yet to be addressed.
            </p>
          </div>
          <div>
            <a
              className="imp-source-link"
              href={whoFactSheetUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              World Health Organization <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="section imp-clinical" id="clinical-applications">
        <div className="shell">
          <div className="section-heading">
            <div className="eyebrow">Clinical applications</div>
            <h2>Eye disease and brain health</h2>
            <p className="lead">
              Our clinical priorities span the cornea, retina, and optic nerve.
              In each area, the value of a measurement depends on whether it
              helps answer a question about the patient.
            </p>
          </div>

          <div className="imp-clinical-blocks">
            <article className="imp-block imp-block-split">
              <div>
                <h3>Corneal health and infectious keratitis</h3>
                <p className="lead">
                  When a patient has a painful red eye, a clinician may need to
                  assess the cornea urgently. During follow-up for keratitis,
                  the question changes: is the injured surface healing? Our
                  corneal work connects tissue assessment with what a specialist
                  sees during a slit-lamp examination.
                </p>
              </div>
              <figure className="imp-block-media">
                <img
                  src={media.clinicExam.src}
                  srcSet={media.clinicExam.srcSet}
                  sizes="(max-width: 800px) 100vw, 50vw"
                  alt="A clinician examines a patient’s eye with a handheld light."
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </article>

            <article className="imp-block imp-block-split-reverse">
              <figure className="imp-retina-media">
                <div className="imp-retina-frame">
                  <img
                    src="/img/retina-fundus.webp"
                    alt="Retinal photograph showing the optic disc and branching blood vessels."
                    width={640}
                    height={640}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="imp-caption">
                  Illustrative retinal image
                </figcaption>
              </figure>

              <div>
                <h3>Glaucoma and diabetic retinopathy</h3>
                <p className="lead">
                  Glaucoma affects the optic nerve. Diabetic retinopathy affects
                  the blood vessels of the retina. Both can progress before the
                  patient notices a change in vision. Our focus is on the
                  findings that warrant specialist assessment and those that can
                  be compared over time.
                </p>

                <div className="imp-burden">
                  <h4>The global burden of retinal and optic nerve disease</h4>
                  <p>
                    Among people worldwide with preventable or unaddressed
                    vision impairment, WHO attributes distance vision impairment
                    or blindness to glaucoma in <strong>7.7 million</strong>{' '}
                    people and to diabetic retinopathy in{' '}
                    <strong>3.9 million</strong>. These figures describe people
                    with impaired sight, rather than everyone living with either
                    disease.
                  </p>
                  <a
                    className="imp-source-link"
                    href={whoFactSheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    World Health Organization · Global prevalence by cause{' '}
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </article>

            <article className="imp-block imp-brain">
              <div className="eyebrow">Research direction</div>
              <h3>Brain health and eye movement</h3>
              <p>
                How the eyes shift between two targets or follow a moving object
                can form part of an assessment after head injury. We’re
                extending our technology toward these measures of eye function,
                with a longer-term interest in changes associated with
                degenerative disease.
              </p>
              <a
                className="imp-source-link"
                href={muchaUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Mucha et al. · Vestibular and ocular motor screening after
                concussion <ArrowUpRight size={14} />
              </a>
            </article>
          </div>
        </div>
      </section>

      <Contact />
    </>
  )
}
