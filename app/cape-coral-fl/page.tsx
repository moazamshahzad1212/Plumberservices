import type { Metadata } from "next"
import Link from "next/link"
import { MapPin, Phone, CheckCircle } from "lucide-react"
import { FinalCTA } from "@/components/sections/final-cta"

export const metadata: Metadata = {
  title: "Plumber Cape Coral FL | Service Area",
  description:
    "Cape Coral Plumbing serves Cape Coral, Fort Myers, North Fort Myers, Estero, Bonita Springs & Lehigh Acres. Licensed plumber in SW Florida.",
  alternates: { canonical: "/cape-coral-fl" },
}

const areas = [
  {
    name: "Cape Coral",
    description: "Our home base. Full-service plumbing for all Cape Coral neighborhoods and communities.",
    primary: true,
  },
  {
    name: "Fort Myers",
    description: "Comprehensive plumbing services for Fort Myers residential and commercial properties.",
    primary: false,
  },
  {
    name: "North Fort Myers",
    description: "Reliable plumbing solutions for North Fort Myers homes and businesses.",
    primary: false,
  },
  {
    name: "Estero",
    description: "Expert plumbing services for the Estero community and surrounding areas.",
    primary: false,
  },
  {
    name: "Bonita Springs",
    description: "Professional plumbing for Bonita Springs residents and commercial properties.",
    primary: false,
  },
  {
    name: "Lehigh Acres",
    description: "Dependable plumbing service throughout Lehigh Acres and nearby neighborhoods.",
    primary: false,
  },
]

const servicesOffered = [
  "Residential Plumbing",
  "Commercial Plumbing",
  "24/7 Emergency Plumbing",
  "Drain Cleaning",
  "Water Heater Repair & Installation",
  "Leak Detection & Pipe Repair",
]

export default function ServiceAreaPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">Service Area</p>
          <h1 className="text-balance text-4xl font-extrabold text-primary-foreground md:text-5xl">
            Serving Cape Coral & Southwest Florida
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80">
            Cape Coral Plumbing proudly serves Cape Coral and surrounding communities within a 40-mile radius. Fast response times and reliable service, wherever you are.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="inline-flex h-14 items-center justify-center rounded-xl bg-accent px-8 font-bold text-accent-foreground shadow-lg transition-all hover:brightness-110">
              Get Free Estimate
            </Link>
            <a href="tel:+12395551234" className="inline-flex h-14 items-center justify-center gap-2 rounded-xl border-2 border-primary-foreground/30 px-8 font-bold text-primary-foreground transition-all hover:border-primary-foreground/60">
              <Phone className="h-5 w-5" />
              (239) 555-1234
            </a>
          </div>
        </div>
      </section>

      {/* Areas Grid */}
      <section className="bg-background px-4 py-20 lg:px-8" aria-labelledby="areas-heading">
        <div className="mx-auto max-w-7xl">
          <h2 id="areas-heading" className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
            Communities We Serve
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {areas.map((area) => (
              <div
                key={area.name}
                className={`rounded-2xl border p-6 shadow-sm transition-shadow hover:shadow-md ${
                  area.primary ? "border-accent bg-accent/5" : "border-border bg-card"
                }`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                    <MapPin className={`h-5 w-5 ${area.primary ? "text-accent" : "text-muted-foreground"}`} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{area.name}</h3>
                  {area.primary && (
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">HQ</span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="bg-secondary px-4 py-20 lg:px-8" aria-labelledby="services-area-heading">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="services-area-heading" className="mb-8 text-3xl font-bold text-foreground md:text-4xl">
            Services Available in All Areas
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {servicesOffered.map((service) => (
              <div key={service} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                <CheckCircle className="h-5 w-5 shrink-0 text-accent" />
                <span className="font-medium text-foreground">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
