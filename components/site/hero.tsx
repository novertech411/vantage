"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getRegionMedia, type Region } from "@/lib/region-media";

export function Hero({ region = "af" }: { region?: Region }) {
  const media = getRegionMedia(region);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
    }
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <video
        ref={videoRef}
        className="hero-bg"
        autoPlay
        loop
        muted
        playsInline
        poster={media.heroPoster}
        aria-hidden="true"
      >
        <source src={media.heroVideo} type="video/mp4" />
      </video>
      <div className="hero-scrim" aria-hidden="true" />

      <div className="shell hero-inner">
        <div className="hero-content">
          <h1 id="hero-title">
            The next generation
            <br />
            <span className="accent-light">of eye diagnostics</span>
          </h1>
          <p className="lead">
            At Eagle Eye, we’re inventing technology for earlier eye screening
            and diagnosis.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#eagle-lens">
              Discover Eagle Lens <ArrowUpRight size={16} />
            </a>
            <a className="btn glass" href="#how-it-works">
              See how it works <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
