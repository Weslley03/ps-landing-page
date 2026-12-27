import { Header } from '../components/landing/Header'
import { Hero } from '../components/landing/Hero'
import { Highlights } from '../components/landing/Highlights'
import { HowItWorks } from '../components/landing/HowItWorks'
import { MoreFeatures } from '../components/landing/MoreFeatures'
import { MultiGroup } from '../components/landing/MultiGroup'
import { Pricing } from '../components/landing/Pricing'
import { Faq } from '../components/landing/Faq'
import { FinalCta } from '../components/landing/FinalCta'
import { Footer } from '../components/landing/Footer'

/** Página principal: composição das seções da landing. */
export function Landing() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <HowItWorks />
        <MoreFeatures />
        <MultiGroup />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
