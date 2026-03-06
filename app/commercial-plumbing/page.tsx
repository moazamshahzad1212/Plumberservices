import type { Metadata } from "next"
import { ServicePage } from "@/components/service-page"

export const metadata: Metadata = {
  title: "Commercial Plumbing Cape Coral FL",
  description:
    "Professional commercial plumbing services in Cape Coral, FL. Restaurants, offices, retail & industrial. Licensed & insured. Free estimates!",
  alternates: { canonical: "/commercial-plumbing" },
  openGraph: {
    title: "Commercial Plumbing Cape Coral FL | Cape Coral Plumbing",
    description: "Professional commercial plumbing in Cape Coral, FL. Licensed & insured. Free estimates!",
    url: "/commercial-plumbing",
  },
}

const features = [
  { title: "Commercial Pipe Systems", description: "Installation, repair, and maintenance of complex commercial piping systems built to code." },
  { title: "Restaurant Plumbing", description: "Specialized plumbing for restaurants including grease traps, commercial sinks, and gas lines." },
  { title: "Backflow Prevention", description: "Testing, repair, and installation of backflow prevention devices to protect water supply." },
  { title: "Commercial Water Heaters", description: "High-capacity water heater installation and service for businesses of all sizes." },
  { title: "Sewer Line Services", description: "Commercial sewer line inspection, cleaning, and repair to prevent costly business interruptions." },
  { title: "Tenant Improvements", description: "Complete plumbing buildouts for new commercial spaces and renovations." },
]

const benefits = [
  "Minimal business disruption with flexible scheduling",
  "Experience with restaurants, offices, retail, and industrial",
  "Commercial-grade equipment and solutions",
  "Code-compliant work with proper permitting",
  "Priority response for commercial emergencies",
  "Preventive maintenance programs available",
]

const relatedServices = [
  { name: "Residential Plumbing", href: "/residential-plumbing" },
  { name: "Emergency Plumbing", href: "/emergency-plumbing" },
  { name: "Drain Cleaning", href: "/drain-cleaning" },
]

export default function CommercialPlumbingPage() {
  return (
    <ServicePage
      title="Commercial Plumbing"
      headline="Professional Commercial Plumbing in Cape Coral"
      description="Reliable commercial plumbing solutions for businesses across Cape Coral and Southwest Florida. We minimize downtime and deliver quality work that meets all commercial codes."
      image="/images/commercial-plumbing.jpg"
      imageAlt="Commercial plumbing installation and repair in Cape Coral FL"
      features={features}
      benefits={benefits}
      relatedServices={relatedServices}
    />
  )
}
