import Image from "next/image"
import { LeadForm } from "@/components/lead-form"
import { Shield, Clock } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary" aria-label="Cape Coral Plumbing hero">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-plumber.jpg"
          alt="Professional plumber servicing a home in Cape Coral, Florida"
          fill
          className="object-cover opacity-20"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 text-sm font-medium text-accent">
              <Shield className="h-4 w-4" />
              <span>Licensed & Insured | Serving Cape Coral Since 2009</span>
            </div>

            <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
              {"Cape Coral's Most Trusted Plumber"}
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-primary-foreground/80">
              From emergency repairs to full installations, we deliver fast, reliable plumbing services across Cape Coral and Southwest Florida. Available 24/7.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="tel:+12395551234"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-accent px-8 text-base font-bold text-accent-foreground shadow-lg transition-all hover:shadow-xl hover:brightness-110"
              >
                <Clock className="h-5 w-5" />
                Call Now - 24/7
              </a>
              <div className="flex items-center gap-2 text-primary-foreground/70">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-medium">4.9/5 from 247+ reviews</span>
              </div>
            </div>
          </div>

          {/* Right - Lead Form */}
          <div className="lg:justify-self-end lg:max-w-md w-full">
            <LeadForm variant="hero" />
          </div>
        </div>
      </div>
    </section>
  )
}
