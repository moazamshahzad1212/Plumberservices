import type { Metadata } from "next"
import { ServicePage } from "@/components/service-page"

export const metadata: Metadata = {
  title: "Emergency Plumber Cape Coral FL | 24/7",
  description:
    "24/7 emergency plumber in Cape Coral, FL. Fast response for burst pipes, floods, sewage backups & more. Call now for immediate help!",
  alternates: { canonical: "/emergency-plumbing" },
  openGraph: {
    title: "24/7 Emergency Plumber Cape Coral FL | Cape Coral Plumbing",
    description: "24/7 emergency plumber in Cape Coral, FL. Fast response. Call now for immediate help!",
    url: "/emergency-plumbing",
  },
}

const features = [
  { title: "Burst Pipe Repair", description: "Rapid response to stop water damage from burst or broken pipes in your home or business." },
  { title: "Flood & Water Damage", description: "Emergency water extraction coordination and plumbing repair to restore your property." },
  { title: "Sewage Backup", description: "Safe, sanitary resolution of sewage backups with proper cleanup and prevention." },
  { title: "Gas Leak Detection", description: "Immediate response for suspected gas leaks with proper detection and repair procedures." },
  { title: "Frozen Pipe Repair", description: "Thawing and repair of frozen pipes to prevent bursting and water damage." },
  { title: "Emergency Water Shutoff", description: "Help locating and operating emergency shutoff valves to stop water flow immediately." },
]

const benefits = [
  "Available 24 hours a day, 7 days a week, 365 days a year",
  "Average response time of 30-60 minutes in Cape Coral",
  "No overtime or after-hours surcharges",
  "Fully equipped trucks ready for any emergency",
  "Licensed and insured emergency plumbing team",
  "We handle insurance documentation when needed",
]

const relatedServices = [
  { name: "Residential Plumbing", href: "/residential-plumbing" },
  { name: "Drain Cleaning", href: "/drain-cleaning" },
  { name: "Water Heater Services", href: "/water-heater" },
]

export default function EmergencyPlumbingPage() {
  return (
    <ServicePage
      title="Emergency Plumbing"
      headline="24/7 Emergency Plumber in Cape Coral"
      description="Plumbing emergencies don't wait, and neither do we. Our emergency response team is available around the clock to handle any urgent plumbing situation in Cape Coral and Southwest Florida."
      image="/images/emergency-plumbing.jpg"
      imageAlt="Emergency plumber responding to urgent plumbing repair in Cape Coral FL"
      features={features}
      benefits={benefits}
      relatedServices={relatedServices}
    />
  )
}
