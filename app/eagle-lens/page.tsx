import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { pageMetadata } from '@/lib/seo'
import { Contact } from '@/components/site/contact'
import { getServerRegion } from '@/lib/get-server-region'
import { getRegionMedia } from '@/lib/region-media'

export const metadata: Metadata = pageMetadata({
  title: 'Eagle Lens — Portable Eye Assessment',
  description:
    'Explore how Eagle Lens brings retinal imaging and quantitative tissue assessment into one portable platform for clinician-led eye assessment.',
  path: '/eagle-lens',
})

export default async function EagleLensPage() {
  const region = await getServerRegion()
  const media = getRegionMedia(region)

  return (
    <>
      <section className="el-hero">
        <div className="shell el-hero-grid">
          <div>
            <div className="eyebrow">Eagle Lens</div>
            <h1>One platform for a more complete eye assessment</h1>
            <p className="lead">
              Eagle Lens is our portable screening and diagnostics technology.
              It pairs a clinical view of the eye with a quantitative
              measurement of ocular tissue during the same examination.
            </p>
            <div className="el-hero-actions">
              <Link className="btn light" href="/how-it-works">
                Explore the platform <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <figure className="el-hero-media">
            <img
              src={media.eagleLens.src}
              srcSet={media.eagleLens.srcSet}
              sizes="(max-width: 800px) 100vw, 50vw"
              alt="A screener holds a smartphone with the orange Eagle Lens attachment up to a patient’s eye."
              width={1600}
              height={1067}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="section el-closer">
        <div className="shell el-closer-grid">
          <figure className="el-closer-media">
            <div className="el-closer-frame">
              <img
                src="/img/retina-fundus.webp"
                alt="Retinal photograph showing the optic disc and branching blood vessels."
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="el-caption">
              Illustrative retinal image.
            </figcaption>
          </figure>

          <div className="el-closer-copy">
            <div className="eyebrow">Retinal &amp; tissue view</div>
            <h2>A closer view of the eye</h2>
            <p className="lead">
              Retinal imaging lets a specialist examine the optic disc and
              retinal vessels. A tissue reading adds a different kind of
              information: a value that can be reviewed alongside the clinical
              examination and compared with the same patient’s reading at a
              later visit.
            </p>
          </div>
        </div>
      </section>

      <section className="section el-baseline">
        <div className="shell">
          <div className="eyebrow">Longitudinal context</div>
          <h2>A baseline that belongs to the patient</h2>
          <p className="lead">
            Consider a patient returning after a corneal injury. The clinician
            wants to know whether the surface is healing and whether the patient
            needs closer follow-up. The first visit provides a reference point.
            The clinical question is how closely a change in the tissue reading
            corresponds to the healing the specialist sees.
          </p>

          <div className="el-visits">
            <div className="el-visit-card">
              <div className="el-visit-label">First visit</div>
              <p>Establish a reference point.</p>
            </div>
            <div className="el-visit-connector" aria-hidden="true">
              →
            </div>
            <div className="el-visit-card">
              <div className="el-visit-label">Return visit</div>
              <p>
                Compare the new reading with the earlier one and review it
                alongside the clinical examination.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section el-intel">
        <div className="shell el-intel-grid">
          <div>
            <div className="eyebrow">Research direction</div>
            <h2>Intelligence grounded in the examination</h2>
            <p className="lead">
              We’re developing AI to help clinicians interpret paired findings.
              Our benchmark is the specialist assessment. The aim is to
              establish when a quantitative reading adds useful information to an
              image and which findings deserve closer attention.
            </p>
          </div>

          <div className="el-findings-box">
            <div className="el-findings-title">
              Findings reviewed alongside specialist assessment.
            </div>
            <div className="el-findings-pills">
              <span className="el-finding-pill">Retinal image</span>
              <span className="el-finding-pill">Tissue reading</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section el-portability">
        <div className="shell el-portability-grid">
          <figure className="el-portability-media">
            <img
              src={media.communityGathering.src}
              srcSet={media.communityGathering.srcSet}
              sizes="(max-width: 800px) 100vw, 50vw"
              alt="People gathered outdoors at a community event."
              width={1920}
              height={1280}
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div>
            <div className="eyebrow">Built for access</div>
            <h2>Portability with a clinical purpose</h2>
            <p className="lead">
              We designed Eagle Lens for settings as different as a community
              screening visit and a specialist practice. In both, the priority
              is the same: give the clinician information they can interpret in
              the context of the person they are examining.
            </p>
            <div className="el-portability-actions">
              <Link className="btn" href="/how-it-works">
                Explore the platform <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </>
  )
}
