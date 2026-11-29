import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getRegionMedia, type Region } from "@/lib/region-media";

export function Vision({ region = "af" }: { region?: Region }) {
  const media = getRegionMedia(region);
  return (
    <section className="section vision" id="about">
      <div className="vision-photo">
        <img
          src={media.ourVision.src}
          srcSet={media.ourVision.srcSet}
          sizes="(max-width: 800px) 100vw, 50vw"
          alt="An Eagle Eye team member holding up the Eagle Lens app beside an Eagle Eye banner"
          width={1400}
          height={2100}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="shell vision-grid">
        <div className="vision-copy">
          <div className="eyebrow">Our vision</div>
          <h2 className="text-xl">
            Built around patients
            <br />
            <span className="accent-light">and their care teams</span>
          </h2>
          <p className="lead">
            Our team has screened more than 1,000 people and works with three
            hospitals. That experience guides what we build for community
            clinics, eye hospitals, and specialist practices.
          </p>
          <Link href="/partner" className="btn light">
            Work with us <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
