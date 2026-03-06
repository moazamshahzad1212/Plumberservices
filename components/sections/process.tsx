import { FileText, Calculator, CalendarCheck, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Request Service",
    description: "Call us or fill out our quick online form to describe your plumbing issue.",
  },
  {
    icon: Calculator,
    step: "02",
    title: "Get Your Estimate",
    description: "We provide an upfront, transparent quote with no hidden fees.",
  },
  {
    icon: CalendarCheck,
    step: "03",
    title: "Schedule Appointment",
    description: "Pick a time that works for you. Same-day service often available.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Problem Solved",
    description: "Our expert technicians resolve your plumbing issue quickly and professionally.",
  },
]

export function Process() {
  return (
    <section className="bg-background px-4 py-20 lg:px-8" aria-labelledby="process-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">Simple Process</p>
          <h2 id="process-heading" className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            How It Works
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.step}
              className="group relative flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <span className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground shadow-md">
                {s.step}
              </span>
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary">
                <s.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
