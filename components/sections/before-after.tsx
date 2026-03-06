import Image from "next/image"

const comparisons = [
  {
    title: "Pipe Repair & Replacement",
    image: "/images/before-after-1.jpg",
    alt: "Before and after pipe repair by Cape Coral Plumbing - corroded pipe replaced with new copper piping",
  },
  {
    title: "Water Heater Installation",
    image: "/images/before-after-2.jpg",
    alt: "Before and after water heater installation in Cape Coral FL - old rusty unit replaced with modern efficient system",
  },
]

export function BeforeAfter() {
  return (
    <section className="bg-secondary px-4 py-20 lg:px-8" aria-labelledby="results-heading">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">Real Results</p>
          <h2 id="results-heading" className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Our Work Speaks for Itself
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {comparisons.map((item) => (
            <div key={item.title} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
