import Image from "next/image"
import Link from "next/link"
import { Phone, CheckCircle, ArrowRight } from "lucide-react"
import { LeadForm } from "@/components/lead-form"
import { FinalCTA } from "@/components/sections/final-cta"

interface ServiceFeature {
  title: string
  description: string
}

interface ServicePageProps {
  title: string
  headline: string
  description: string
  image: string
  imageAlt: string
  features: ServiceFeature[]
  benefits: string[]
  relatedServices: { name: string; href: string }[]
}

export function ServicePage({
  title,
  headline,
  description,
  image,
  imageAlt,
  features,
  benefits,
  relatedServices,
}: ServicePageProps) {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary px-4 py-16 lg:px-8 lg:py-24" aria-label={`${title} hero`}>
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">Cape Coral Plumbing</p>
              <h1 className="text-balance text-4xl font-extrabold leading-tight text-primary-foreground md:text-5xl">
                {headline}
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-primary-foreground/80">{description}</p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex h-14 items-center justify-center rounded-xl bg-accent px-8 text-base font-bold text-accent-foreground shadow-lg transition-all hover:shadow-xl hover:brightness-110"
                >
                  Get Free Estimate
                </Link>
                <a
                  href="tel:+12395551234"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-xl border-2 border-primary-foreground/30 px-8 text-base font-bold text-primary-foreground transition-all hover:border-primary-foreground/60"
                >
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src={image}
                alt={imageAlt}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-background px-4 py-20 lg:px-8" aria-labelledby="features-heading">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 id="features-heading" className="text-balance text-3xl font-bold text-foreground md:text-4xl">
              What We Offer
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="mb-2 text-lg font-bold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits + Form */}
      <section className="bg-secondary px-4 py-20 lg:px-8" aria-labelledby="benefits-heading">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 id="benefits-heading" className="mb-8 text-3xl font-bold text-foreground">
                Why Choose Cape Coral Plumbing?
              </h2>
              <ul className="flex flex-col gap-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <LeadForm variant="page" />
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-background px-4 py-20 lg:px-8" aria-labelledby="related-heading">
        <div className="mx-auto max-w-5xl">
          <h2 id="related-heading" className="mb-8 text-center text-2xl font-bold text-foreground">
            Related Services
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="flex items-center justify-between rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="font-semibold text-foreground">{service.name}</span>
                <ArrowRight className="h-5 w-5 text-accent" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
