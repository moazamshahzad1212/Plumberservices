import Link from "next/link"
import { Phone } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="bg-primary px-4 py-20 lg:px-8" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="cta-heading" className="text-balance text-3xl font-bold text-primary-foreground md:text-4xl">
          Need a Reliable Plumber in Cape Coral?
        </h2>
        <p className="mt-4 text-lg text-primary-foreground/80">
          Trusted by hundreds of local homeowners & businesses.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex h-14 w-full items-center justify-center rounded-xl bg-accent px-8 text-base font-bold text-accent-foreground shadow-lg transition-all hover:shadow-[0_0_24px_rgba(37,99,235,0.4)] hover:brightness-110 sm:w-auto"
          >
            Get Your Free Estimate
          </Link>
          <a
            href="tel:+12395551234"
            className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-primary-foreground/30 px-8 text-base font-bold text-primary-foreground transition-all hover:border-primary-foreground/60 hover:shadow-[0_0_24px_rgba(255,255,255,0.1)] sm:w-auto"
          >
            <Phone className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </div>
    </section>
  )
}
