"use client"

import { useEffect, useRef, useState } from "react"
import { Award, Clock, Star, Shield, Wrench } from "lucide-react"

const stats = [
  { icon: Wrench, value: "5,000+", label: "Jobs Completed" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Star, value: "4.9", label: "Star Rating" },
  { icon: Shield, value: "Licensed", label: "& Insured" },
  { icon: Clock, value: "24/7", label: "Emergency Service" },
]

export function TrustBar() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative z-10 -mt-8 px-4 lg:px-8" aria-label="Trust indicators">
      <div
        ref={ref}
        className="mx-auto max-w-6xl rounded-2xl border border-border bg-card p-6 shadow-lg lg:p-8"
      >
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center gap-2 text-center transition-all duration-700 ${
                visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                <stat.icon className="h-6 w-6 text-accent" />
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
