import { Shield, DollarSign, Users, Zap, Clock, ThumbsUp } from "lucide-react"

const reasons = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Fully licensed, bonded, and insured for your complete protection and peace of mind.",
  },
  {
    icon: DollarSign,
    title: "Upfront Pricing",
    description: "Transparent pricing with no hidden fees. You approve the quote before any work begins.",
  },
  {
    icon: Users,
    title: "Experienced Technicians",
    description: "Our team averages 10+ years of experience solving every plumbing challenge.",
  },
  {
    icon: Zap,
    title: "Fast Response Time",
    description: "We arrive quickly because we know plumbing problems can't wait.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Plumbing emergencies happen anytime. We're here around the clock for you.",
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guarantee",
    description: "We stand behind every job. If you're not satisfied, we'll make it right.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-secondary px-4 py-20 lg:px-8" aria-labelledby="why-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">Why Us</p>
          <h2 id="why-heading" className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Why Cape Coral Homeowners Trust Us
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex gap-4 rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary">
                <reason.icon className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="mb-1 font-bold text-foreground">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
