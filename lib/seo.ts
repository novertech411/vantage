// Single source of truth for SEO. Keep siteUrl identical to the primary domain set in Vercel.
export const siteUrl = "https://www.eagleeyetech.org";
export const siteName = "Eagle Eye";
export const siteTagline = "Intelligent Eye Care";

export const defaultTitle = `${siteName} | AI Eye Screening & Portable Retinal Imaging`;
export const defaultDescription =
  "Eagle Eye combines precision optics, smartphone retinal imaging and artificial intelligence to help healthcare professionals detect glaucoma and other eye diseases earlier, anywhere.";

export const keywords = [
  "Eagle Eye",
  "Eagle Eye Tech",
  "eagleeyetech",
  "Eagle Lens",
  "AI eye screening",
  "glaucoma screening",
  "early glaucoma detection",
  "portable retinal imaging",
  "smartphone fundus camera",
  "retinal imaging AI",
  "diabetic retinopathy screening",
  "eye care technology Nigeria",
  "teleophthalmology",
  "community eye screening",
];

// Allow indexing only on the real production deployment, so *.vercel.app previews never compete in Google.
export const isIndexable =
  process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === "production";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      alternateName: ["Eagle Eye Tech", "EagleEyeTech", "Eagle Eye Intelligent Eye Care"],
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
        width: 512,
        height: 512,
      },
      image: `${siteUrl}/opengraph-image.jpg`,
      description: defaultDescription,
      slogan: "See beyond. Reach further.",
      areaServed: "NG",
      address: { "@type": "PostalAddress", addressCountry: "NG" },
      knowsAbout: [
        "Glaucoma screening",
        "Retinal imaging",
        "Artificial intelligence in ophthalmology",
        "Diabetic retinopathy",
        "Community eye health",
      ],
      // Add official social profiles here (LinkedIn, X, Instagram…) — they help Google link the brand.
      sameAs: [] as string[],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      alternateName: ["Eagle Eye Tech", "eagleeyetech.org"],
      description: defaultDescription,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    },
  ],
};

export const shareImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Eagle Eye — Intelligent eye care, earlier screening",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = path === "/" ? siteUrl : `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    // Child openGraph/twitter objects replace the parent's, so repeat the shared fields here.
    openGraph: {
      type: "website" as const,
      siteName,
      locale: "en_NG",
      title: `${title} | ${siteName}`,
      description,
      url,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${title} | ${siteName}`,
      description,
      images: [shareImage.url],
    },
  };
}
