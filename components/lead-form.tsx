"use client"

import { useState, type FormEvent } from "react"
import { CheckCircle, Loader2 } from "lucide-react"

const serviceOptions = [
  "Residential Plumbing",
  "Commercial Plumbing",
  "Emergency Plumbing",
  "Drain Cleaning",
  "Water Heater Services",
  "Leak Detection",
  "Other",
]

export function LeadForm({ variant = "hero" }: { variant?: "hero" | "page" }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate(data: FormData) {
    const errs: Record<string, string> = {}
    const name = data.get("name") as string
    const phone = data.get("phone") as string

    if (!name || name.trim().length < 2) errs.name = "Please enter your full name"
    if (!phone || !/^\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/.test(phone.replace(/\s/g, ""))) {
      errs.phone = "Please enter a valid phone number"
    }
    return errs
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    // Honeypot spam check
    if (formData.get("website")) return

    const errs = validate(formData)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setErrors({})
    setLoading(true)

    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className={`flex flex-col items-center justify-center gap-4 rounded-2xl p-8 text-center ${variant === "hero" ? "bg-card shadow-xl" : "bg-secondary"}`}>
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-foreground">Thank You!</h3>
        <p className="text-sm text-muted-foreground">
          {"We've received your request. A member of our team will contact you within 15 minutes during business hours."}
        </p>
        <a
          href="tel:+12395551234"
          className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 font-semibold text-accent-foreground"
        >
          Need Immediate Help? Call Now
        </a>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col gap-4 rounded-2xl p-6 lg:p-8 ${variant === "hero" ? "bg-card shadow-xl" : "bg-secondary"}`}
      noValidate
    >
      <h3 className="text-lg font-bold text-foreground">Get Your Free Estimate</h3>

      {/* Honeypot */}
      <input type="text" name="website" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="flex flex-col gap-1">
        <label htmlFor="lead-name" className="text-sm font-medium text-foreground">
          Full Name <span className="text-destructive">*</span>
        </label>
        <input
          type="text"
          id="lead-name"
          name="name"
          required
          placeholder="John Smith"
          className={`h-12 rounded-lg border bg-card px-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent ${errors.name ? "border-destructive" : "border-input"}`}
        />
        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="lead-phone" className="text-sm font-medium text-foreground">
          Phone Number <span className="text-destructive">*</span>
        </label>
        <input
          type="tel"
          id="lead-phone"
          name="phone"
          required
          placeholder="(239) 555-1234"
          className={`h-12 rounded-lg border bg-card px-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent ${errors.phone ? "border-destructive" : "border-input"}`}
        />
        {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="lead-email" className="text-sm font-medium text-foreground">
          Email <span className="text-muted-foreground">(optional)</span>
        </label>
        <input
          type="email"
          id="lead-email"
          name="email"
          placeholder="john@example.com"
          className="h-12 rounded-lg border border-input bg-card px-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="lead-service" className="text-sm font-medium text-foreground">
          Service Needed
        </label>
        <select
          id="lead-service"
          name="service"
          className="h-12 rounded-lg border border-input bg-card px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          defaultValue=""
        >
          <option value="" disabled>Select a service</option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="lead-message" className="text-sm font-medium text-foreground">
          Message <span className="text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="lead-message"
          name="message"
          rows={3}
          placeholder="Briefly describe your plumbing issue..."
          className="rounded-lg border border-input bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-2 flex h-14 items-center justify-center gap-2 rounded-xl bg-accent text-base font-bold text-accent-foreground shadow-md transition-all hover:shadow-lg hover:brightness-110 disabled:opacity-70"
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Sending...
          </>
        ) : (
          "Get Free Estimate"
        )}
      </button>

      <p className="text-center text-xs text-muted-foreground">
        {"No spam. We'll only use your info to contact you about your request."}
      </p>
    </form>
  )
}
