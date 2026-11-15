import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Vision() {
  return (
    <section className="section vision" id="about">
      <div className="vision-photo">
        <img
          src="/img/our-vision-1400.webp"
          srcSet="/img/our-vision-720.webp 720w, /img/our-vision-1400.webp 1400w"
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
            Advanced eye care
            <br />
            <span className="accent-light"> within reach, worldwide.</span>
          </h2>
          <p className="lead">
            We envision a future where people everywhere can access early eye
            screening and get the specialist care they need. At Eagle Eye, we’re
            building affordable imaging devices, intelligent analysis, and
            connected clinical tools that help care teams assess eye health
            earlier and coordinate follow-up across care settings.
          </p>
          <Link href="/partner" className="btn light">
            Work with us <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
