import { stats, statsSource } from "@/lib/site-data";
import { getRegionMedia, type Region } from "@/lib/region-media";

export function Challenge({ region = "af" }: { region?: Region }) {
  const media = getRegionMedia(region);
  return (
    <section className="section challenge" id="impact">
      <div className="shell challenge-grid">
        <div>
          <div className="eyebrow">The challenge</div>
          <h2>
            Too many people miss out
            <br />
            <span className="accent">on timely eye care</span>
          </h2>
          <p className="lead">
            At least 2.2 billion people worldwide have impaired near or distance
            vision. For at least 1 billion of them, the impairment was
            preventable or has yet to be addressed. Greater access to an eye
            examination matters both to someone seeking help today and to
            someone whose sight is changing gradually.
          </p>
          <p className="challenge-note">
            We believe where someone lives should not determine their
            opportunity to access essential eye-health services.
          </p>
        </div>
        <div>
          <div className="stats">
            {stats.map(({ value, text, variant }) => (
              <div
                className={`stat${variant ? ` ${variant}` : ""}`}
                key={value}
              >
                <strong>{value}</strong>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <p className="source">{statsSource}</p>
        </div>
        <figure className="challenge-photo">
          <img
            src={media.communityWomen.src}
            srcSet={media.communityWomen.srcSet}
            sizes="(max-width: 1200px) 100vw, 1132px"
            alt="Older women from a rural community, one wearing glasses"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  );
}
