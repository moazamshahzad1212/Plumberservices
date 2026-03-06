import type { Metadata } from "next"
import { ServicePage } from "@/components/service-page"

export const metadata: Metadata = {
  title: "Water Heater Repair Cape Coral FL",
  description:
    "Water heater repair & installation in Cape Coral, FL. Tank & tankless water heaters. Same-day service. Licensed & insured. Free estimates!",
  alternates: { canonical: "/water-heater" },
  openGraph: {
    title: "Water Heater Repair & Installation Cape Coral FL | Cape Coral Plumbing",
    description: "Water heater repair & installation in Cape Coral, FL. Same-day service. Free estimates!",
    url: "/water-heater",
  },
}

const features = [
  { title: "Water Heater Repair", description: "Diagnose and repair all water heater issues including leaks, no hot water, and strange noises." },
  { title: "Tank Water Heater Install", description: "Professional installation of traditional tank water heaters with proper sizing and venting." },
  { title: "Tankless Water Heater Install", description: "Upgrade to energy-efficient tankless water heaters for endless hot water on demand." },
  { title: "Water Heater Replacement", description: "Seamless replacement when your old water heater reaches end of life." },
  { title: "Water Heater Maintenance", description: "Annual flushing, anode rod inspection, and maintenance to extend heater life." },
  { title: "Emergency Water Heater Service", description: "No hot water? We offer same-day emergency water heater repair and replacement." },
]

const benefits = [
  "Expert repair and installation for all major brands",
  "Tank and tankless water heater specialists",
  "Energy-efficient upgrade recommendations",
  "Same-day water heater replacement available",
  "Proper disposal of old water heater units",
  "Extended warranty options on new installations",
]

const relatedServices = [
  { name: "Residential Plumbing", href: "/residential-plumbing" },
  { name: "Emergency Plumbing", href: "/emergency-plumbing" },
  { name: "Drain Cleaning", href: "/drain-cleaning" },
]

export default function WaterHeaterPage() {
  return (
    <ServicePage
      title="Water Heater Services"
      headline="Water Heater Repair & Installation in Cape Coral"
      description="Whether you need a quick repair or a full water heater replacement, our team provides expert service for both tank and tankless systems. Fast, reliable, and properly installed."
      image="/images/water-heater.jpg"
      imageAlt="Water heater installation and repair service in Cape Coral FL"
      features={features}
      benefits={benefits}
      relatedServices={relatedServices}
    />
  )
}
