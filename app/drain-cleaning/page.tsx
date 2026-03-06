import type { Metadata } from "next"
import { ServicePage } from "@/components/service-page"

export const metadata: Metadata = {
  title: "Drain Cleaning Cape Coral FL",
  description:
    "Professional drain cleaning services in Cape Coral, FL. Clogged drains, sewer lines, hydro jetting & camera inspection. Fast service. Free estimates!",
  alternates: { canonical: "/drain-cleaning" },
  openGraph: {
    title: "Drain Cleaning Cape Coral FL | Cape Coral Plumbing",
    description: "Professional drain cleaning in Cape Coral, FL. Fast service. Free estimates!",
    url: "/drain-cleaning",
  },
}

const features = [
  { title: "Kitchen Drain Cleaning", description: "Clear grease, food buildup, and stubborn kitchen drain clogs for restored flow." },
  { title: "Bathroom Drain Cleaning", description: "Remove hair, soap scum, and mineral deposits from shower, tub, and sink drains." },
  { title: "Main Sewer Line Cleaning", description: "Professional cleaning of your main sewer line to prevent backups and blockages." },
  { title: "Hydro Jetting", description: "High-pressure water jetting to thoroughly clean pipes and remove stubborn buildup." },
  { title: "Camera Inspection", description: "Video camera inspection to identify blockages, breaks, and pipe conditions." },
  { title: "Preventive Maintenance", description: "Scheduled drain cleaning to prevent future clogs and keep your system flowing." },
]

const benefits = [
  "State-of-the-art drain cleaning equipment",
  "Camera inspection included with most services",
  "Same-day drain cleaning appointments available",
  "Safe, effective methods that protect your pipes",
  "Transparent pricing with no hidden charges",
  "Preventive maintenance plans for long-term protection",
]

const relatedServices = [
  { name: "Residential Plumbing", href: "/residential-plumbing" },
  { name: "Emergency Plumbing", href: "/emergency-plumbing" },
  { name: "Water Heater Services", href: "/water-heater" },
]

export default function DrainCleaningPage() {
  return (
    <ServicePage
      title="Drain Cleaning"
      headline="Professional Drain Cleaning in Cape Coral"
      description="Slow drains and stubborn clogs are no match for our professional drain cleaning services. We use advanced equipment to clear blockages and restore full flow to your plumbing system."
      image="/images/drain-cleaning.jpg"
      imageAlt="Professional drain cleaning service in Cape Coral FL home"
      features={features}
      benefits={benefits}
      relatedServices={relatedServices}
    />
  )
}
