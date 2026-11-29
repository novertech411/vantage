import { applications } from '@/lib/site-data'
import { getRegionMedia, type Region } from '@/lib/region-media'

export function Applications({ region = 'af' }: { region?: Region }) {
  const media = getRegionMedia(region)
  return (
    <section className="section" id="applications">
      <div className="shell">
        <div className="section-heading">
          <div className="eyebrow">Made for the real world</div>
          <h2>Technology that meets people <span className="accent">where they are.</span></h2>
          <p className="lead">Designed with practical screening environments and greater access in mind.</p>
        </div>
        <div className="care-grid">
          {applications.map(({ tag, title, text, image, alt }) => (
            <article className="care-card" key={title}>
              <div className="care-art">
                <img
                  src={
                    image === 'community-glasses'
                      ? media.communityGlasses.src
                      : media.clinicExam.src
                  }
                  srcSet={
                    image === 'community-glasses'
                      ? media.communityGlasses.srcSet
                      : media.clinicExam.srcSet
                  }
                  sizes="(max-width: 560px) 100vw, 50vw"
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="care-copy">
                <div className="care-tag">{tag}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
