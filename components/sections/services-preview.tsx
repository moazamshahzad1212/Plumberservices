import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const services = [
  {
    title: "Residential Plumbing",
    description: "Complete home plumbing solutions from repairs to installations. We keep your home running smoothly.",
    image: "/images/residential-plumbing.jpg",
    href: "/residential-plumbing",
    alt: "Residential plumbing services in Cape Coral FL",
  },
  {
    title: "Commercial Plumbing",
    description: "Expert commercial plumbing for businesses across Cape Coral. Minimal downtime, maximum reliability.",
    image: "/images/commercial-plumbing.jpg",
    href: "/commercial-plumbing",
    alt: "Commercial plumbing services in Cape Coral FL",
  },
  {
    title: "Emergency Plumbing",
    description: "24/7 emergency response for urgent plumbing issues. We arrive fast when you need us most.",
    image: "/images/emergency-plumbing.jpg",
    href: "/emergency-plumbing",
    alt: "24/7 emergency plumber in Cape Coral FL",
  },
]

export function ServicesPreview() {
  return (
    <section className="bg-background px-4 py-20 lg:px-8" aria-labelledby="services-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">What We Do</p>
          <h2 id="services-heading" className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Our Core Services
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-col gap-3 p-6">
                <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent transition-all group-hover:gap-2">
                  Learn More <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
