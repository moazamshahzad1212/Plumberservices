import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Shield, Award, Users, Clock, CheckCircle } from "lucide-react"
import { FinalCTA } from "@/components/sections/final-cta"

export const metadata: Metadata = {
  title: "About Us | Cape Coral Plumbing",
  description:
    "Learn about Cape Coral Plumbing - 15+ years serving Cape Coral, FL. Licensed, insured, and trusted by thousands of homeowners. Meet our team.",
  alternates: { canonical: "/about" },
}

const values = [
  { icon: Shield, title: "Integrity", description: "Honest pricing, honest work, every single time." },
  { icon: Award, title: "Excellence", description: "We set the standard for quality plumbing in Southwest Florida." },
  { icon: Users, title: "Community", description: "Proud to serve and support our Cape Coral neighbors." },
  { icon: Clock, title: "Reliability", description: "On time, every time. We respect your schedule." },
]

const milestones = [
  "5,000+ jobs completed across Cape Coral",
  "4.9-star average rating from 247+ reviews",
  "15+ years of continuous service",
  "Licensed, bonded, and insured in Florida",
  "24/7 emergency service availability",
  "Trained and certified team of plumbers",
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">About Us</p>
              <h1 className="text-balance text-4xl font-extrabold leading-tight text-primary-foreground md:text-5xl">
                {"Cape Coral's Trusted Plumbing Experts Since 2009"}
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-primary-foreground/80">
                What started as a one-man operation has grown into Cape Coral&apos;s most trusted plumbing company. We&apos;ve built our reputation on quality work, honest pricing, and a genuine commitment to our community.
              </p>
              <Link
                href="/contact"
                className="inline-flex h-14 w-fit items-center justify-center rounded-xl bg-accent px-8 text-base font-bold text-accent-foreground shadow-lg transition-all hover:shadow-xl hover:brightness-110"
              >
                Get in Touch
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/images/team.jpg"
                alt="Cape Coral Plumbing team of professional licensed plumbers"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-background px-4 py-20 lg:px-8" aria-labelledby="values-heading">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 id="values-heading" className="text-3xl font-bold text-foreground md:text-4xl">Our Core Values</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition-shadow hover:shadow-md">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary">
                  <v.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{v.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="bg-secondary px-4 py-20 lg:px-8" aria-labelledby="milestones-heading">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 id="milestones-heading" className="text-3xl font-bold text-foreground md:text-4xl">By the Numbers</h2>
          </div>
          <ul className="flex flex-col gap-4">
            {milestones.map((m) => (
              <li key={m} className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 shadow-sm">
                <CheckCircle className="h-5 w-5 shrink-0 text-accent" />
                <span className="font-medium text-foreground">{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
