import { Hero } from '@/components/site/hero'
import { TrustStrip } from '@/components/site/trust-strip'
import { Challenge } from '@/components/site/challenge'
import { EagleLens } from '@/components/site/eagle-lens'
import { Workflow } from '@/components/site/workflow'
import { Applications } from '@/components/site/applications'
import { Vision } from '@/components/site/vision'
import { Contact } from '@/components/site/contact'
import { getServerRegion } from '@/lib/get-server-region'

export default async function Page() {
  const region = await getServerRegion()

  return (
    <>
      <span id="top" />
      <Hero region={region} />
      <TrustStrip />
      <Challenge region={region} />
      <EagleLens />
      <Workflow />
      <Applications region={region} />
      <Vision region={region} />
      <Contact />
    </>
  )
}
