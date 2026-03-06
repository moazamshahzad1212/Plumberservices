import type { Metadata } from "next"
import { ServicePage } from "@/components/service-page"

export const metadata: Metadata = {
  title: "Residential Plumbing Cape Coral FL",
  description:
    "Expert residential plumbing services in Cape Coral, FL. Repairs, installations, remodeling & maintenance. Licensed & insured. Free estimates!",
  alternates: { canonical: "/residential-plumbing" },
  openGraph: {
    title: "Residential Plumbing Cape Coral FL | Cape Coral Plumbing",
    description: "Expert residential plumbing services in Cape Coral, FL. Licensed & insured. Free estimates!",
    url: "/residential-plumbing",
  },
}

const features = [
  { title: "Faucet & Fixture Repair", description: "Fix dripping faucets, leaky valves, and install new fixtures throughout your home." },
  { title: "Toilet Repair & Installation", description: "Resolve running toilets, clogs, and upgrade to modern high-efficiency models." },
  { title: "Pipe Repair & Repiping", description: "Address leaks, corrosion, and aging pipes with durable repair or full repiping solutions." },
  { title: "Water Line Services", description: "Main water line repair, replacement, and new installations for reliable water supply." },
  { title: "Bathroom & Kitchen Plumbing", description: "Full plumbing for kitchen and bathroom remodels, from rough-in to final fixtures." },
  { title: "Garbage Disposal Services", description: "Installation, repair, and replacement of garbage disposals for your kitchen." },
]

const benefits = [
  "Licensed, bonded, and insured Florida plumbers",
  "Same-day service available for most residential jobs",
  "Upfront pricing with no hidden fees or surprises",
  "Clean, respectful technicians who protect your home",
  "All work backed by our satisfaction guarantee",
  "Serving Cape Coral and surrounding areas for 15+ years",
]

const relatedServices = [
  { name: "Emergency Plumbing", href: "/emergency-plumbing" },
  { name: "Drain Cleaning", href: "/drain-cleaning" },
  { name: "Water Heater Services", href: "/water-heater" },
]

export default function ResidentialPlumbingPage() {
  return (
    <ServicePage
      title="Residential Plumbing"
      headline="Expert Residential Plumbing in Cape Coral"
      description="From minor repairs to major installations, our licensed plumbers handle all your home plumbing needs with precision and care. Trusted by thousands of Cape Coral homeowners."
      image="/images/residential-plumbing.jpg"
      imageAlt="Professional residential plumbing service in Cape Coral FL home"
      features={features}
      benefits={benefits}
      relatedServices={relatedServices}
    />
  )
}
