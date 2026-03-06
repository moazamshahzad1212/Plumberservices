import Link from "next/link"
import { MapPin } from "lucide-react"

const areas = [
  "Cape Coral",
  "Fort Myers",
  "North Fort Myers",
  "Estero",
  "Bonita Springs",
  "Lehigh Acres",
]

export function ServiceAreaPreview() {
  return (
    <section className="bg-background px-4 py-20 lg:px-8" aria-labelledby="area-heading">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">Coverage</p>
          <h2 id="area-heading" className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Areas We Serve
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {areas.map((area) => (
            <Link
              key={area}
              href="/cape-coral-fl"
              className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <MapPin className="h-5 w-5 text-accent" />
              </div>
              <span className="text-center text-sm font-semibold text-foreground">{area}</span>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/cape-coral-fl"
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
          >
            View Full Service Area
          </Link>
        </div>
      </div>
    </section>
  )
}
