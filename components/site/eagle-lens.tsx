import { lensFeatures } from "@/lib/site-data";

export function EagleLens() {
  return (
    <section className="section product-section" id="eagle-lens">
      <div className="shell product-layout">
        <div>
          <div className="eyebrow">Introducing Eagle Lens</div>
          <h2 className=" text-l">
            From the cornea
            <br />
            <span className="accent-light">to the retina</span>
          </h2>
          <p className="lead">
            A painful corneal infection can put sight at risk quickly. Glaucoma
            and diabetic retinopathy can progress before someone notices a
            change. These different timelines shape our technology. We want
            clinicians to have better information when they first see a patient
            and a useful baseline when that patient returns.
          </p>
          <ul className="feature-lines">
            {lensFeatures.map(({ icon: Icon, label }) => (
              <li className="feature-line" key={label}>
                <span>
                  <Icon size={17} />
                </span>{" "}
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="product-photo">
        <img
          src="/img/eagle-lens-1600.webp"
          srcSet="/img/eagle-lens-960.webp 960w, /img/eagle-lens-1600.webp 1600w"
          sizes="(max-width: 800px) 100vw, 50vw"
          alt="A screener holding the orange Eagle Lens attachment and a smartphone up to a patient's eye"
          width={1600}
          height={1067}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
