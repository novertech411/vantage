export type Region = 'af' | 'global'

export const REGION_COOKIE = 'ee-region'

/**
 * Resolves the visitor region from Vercel's `x-vercel-ip-continent` header
 * (or an explicit `af` / `global` override).
 */
export function resolveRegion(continent?: string | null): Region {
  return continent?.toUpperCase() === 'AF' ? 'af' : 'global'
}

/**
 * Expected regional media paths.
 * Drop matching WebP variants and MP4 video into `public/img/{af,global}/`
 * and `public/video/{af,global}/`.
 */
export function getRegionMedia(region: Region) {
  const imgDir = `/img/${region}`
  const videoDir = `/video/${region}`

  return {
    heroVideo: `${videoDir}/hero-outreach.mp4`,
    heroPoster: `${imgDir}/hero-outreach-1920.webp`,
    communityWomen: {
      src: `${imgDir}/community-women-1400.webp`,
      srcSet: `${imgDir}/community-women-720.webp 720w, ${imgDir}/community-women-1400.webp 1400w`,
    },
    communityGlasses: {
      src: `${imgDir}/community-glasses-1200.webp`,
      srcSet: `${imgDir}/community-glasses-640.webp 640w, ${imgDir}/community-glasses-1200.webp 1200w`,
    },
    communityGathering: {
      src: `${imgDir}/community-gathering-1920.webp`,
      srcSet: `${imgDir}/community-gathering-960.webp 960w, ${imgDir}/community-gathering-1920.webp 1920w`,
    },
    clinicExam: {
      src: `${imgDir}/clinic-exam-1200.webp`,
      srcSet: `${imgDir}/clinic-exam-640.webp 640w, ${imgDir}/clinic-exam-1200.webp 1200w`,
    },
    clinicWorkflow: {
      src: `${imgDir}/clinic-workflow-1200.webp`,
      srcSet: `${imgDir}/clinic-workflow-640.webp 640w, ${imgDir}/clinic-workflow-1200.webp 1200w`,
    },
    eagleLens: {
      src: `${imgDir}/eagle-lens-1600.webp`,
      srcSet: `${imgDir}/eagle-lens-960.webp 960w, ${imgDir}/eagle-lens-1600.webp 1600w`,
    },
    ourVision: {
      src: `${imgDir}/our-vision-1400.webp`,
      srcSet: `${imgDir}/our-vision-720.webp 720w, ${imgDir}/our-vision-1400.webp 1400w`,
    },
  }
}
