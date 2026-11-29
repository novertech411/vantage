import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { pageMetadata } from '@/lib/seo'
import { Contact } from '@/components/site/contact'
import { getServerRegion } from '@/lib/get-server-region'
import { getRegionMedia } from '@/lib/region-media'

export const metadata: Metadata = pageMetadata({
  title: 'About Us',
  description:
    'Meet Eagle Eye, a Nigerian health technology company building tools for earlier eye screening and better-connected follow-up care.',
  path: '/about',
})

const exploreLinks = [
  {
    title: 'Eagle Lens',
    href: '/eagle-lens',
    description:
      'Explore the portable eye assessment technology we’re building.',
  },
  {
    title: 'How it works',
    href: '/how-it-works',
    description:
      'See how the first examination, specialist review, and follow-up fit together.',
  },
  {
    title: 'Our impact',
    href: '/impact',
    description: 'Learn about access to eye care and our clinical priorities.',
  },
]

export default async function AboutPage() {
  const region = await getServerRegion()
  const media = getRegionMedia(region)

  return (
    <>
      <section className="abt-hero">
        <div className="shell abt-hero-grid">
          <div>
            <div className="eyebrow">About Eagle Eye</div>
            <h1>Advanced eye care within reach, worldwide.</h1>
            <p className="lead">
              Eagle Eye is a Nigerian health technology company building tools
              to make earlier eye screening more accessible.
            </p>
          </div>

          <figure className="abt-hero-media">
            <img
              src={media.ourVision.src}
              srcSet={media.ourVision.srcSet}
              sizes="(max-width: 800px) 100vw, 40vw"
              alt="An Eagle Eye team member holds up a smartphone beside an Eagle Eye banner."
              width={1400}
              height={1750}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="section abt-mission">
        <div className="shell">
          <div className="abt-mission-inner">
            <h2>Our mission</h2>
            <p className="lead">
              We envision a future where people everywhere can access early eye
              screening and get the specialist care they need. At Eagle Eye,
              we’re building affordable imaging devices, intelligent analysis,
              and connected clinical tools that help care teams assess eye
              health earlier and coordinate follow-up across care settings.
            </p>
          </div>
        </div>
      </section>

      <section className="section abt-explore">
        <div className="shell">
          <h2>Explore our work</h2>
          <div className="abt-links">
            {exploreLinks.map(({ title, href, description }) => (
              <Link className="abt-link-card" href={href} key={href}>
                <div>
                  <div className="abt-link-title">
                    <span>{title}</span>
                    <ArrowRight size={17} />
                  </div>
                  <p>{description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  )
}
