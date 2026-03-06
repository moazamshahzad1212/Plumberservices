import { Hero } from "@/components/sections/hero"
import { TrustBar } from "@/components/sections/trust-bar"
import { ServicesPreview } from "@/components/sections/services-preview"
import { WhyChooseUs } from "@/components/sections/why-choose-us"
import { Process } from "@/components/sections/process"
import { BeforeAfter } from "@/components/sections/before-after"
import { Reviews } from "@/components/sections/reviews"
import { FAQ } from "@/components/sections/faq"
import { ServiceAreaPreview } from "@/components/sections/service-area-preview"
import { FinalCTA } from "@/components/sections/final-cta"

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesPreview />
      <WhyChooseUs />
      <Process />
      <BeforeAfter />
      <Reviews />
      <FAQ />
      <ServiceAreaPreview />
      <FinalCTA />
    </>
  )
}
