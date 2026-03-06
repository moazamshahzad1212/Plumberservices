"use client"

import { useState } from "react"
import Link from "next/link"
import { Phone, Menu, X, ChevronDown } from "lucide-react"

const services = [
  { name: "Residential Plumbing", href: "/residential-plumbing" },
  { name: "Commercial Plumbing", href: "/commercial-plumbing" },
  { name: "Emergency Plumbing", href: "/emergency-plumbing" },
  { name: "Drain Cleaning", href: "/drain-cleaning" },
  { name: "Water Heater Services", href: "/water-heater" },
]

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Service Area", href: "/cape-coral-fl" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" aria-label="Cape Coral Plumbing - Home">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <path d="M6 8h12" />
                <path d="M12 8v13" />
                <path d="M8 21h8" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-tight text-foreground">Cape Coral</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">Plumbing</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navLinks.slice(0, 1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                {link.name}
              </Link>
            ))}

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                onBlur={() => setTimeout(() => setServicesOpen(false), 200)}
                className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                Services
                <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              {servicesOpen && (
                <div className="absolute left-0 top-full mt-1 w-56 rounded-lg border border-border bg-card p-2 shadow-lg">
                  {services.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="block rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary hover:text-primary"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Area */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+12395551234"
              className="hidden items-center gap-2 text-sm font-semibold text-primary md:flex"
              aria-label="Call us at (239) 555-1234"
            >
              <Phone className="h-4 w-4" />
              (239) 555-1234
            </a>
            <Link
              href="/contact"
              className="hidden rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm transition-all hover:shadow-md hover:brightness-110 sm:inline-flex"
            >
              Get Free Estimate
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-12 w-12 items-center justify-center rounded-lg text-foreground lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-card lg:hidden">
          <nav className="mx-auto max-w-7xl px-4 py-4" aria-label="Mobile navigation">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  {link.name}
                </Link>
              ))}
              <div className="border-t border-border pt-2 mt-2">
                <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Services</p>
                {services.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-4 py-3 text-base text-foreground transition-colors hover:bg-secondary"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
                <a
                  href="tel:+12395551234"
                  className="flex h-12 items-center justify-center gap-2 rounded-lg border border-primary font-semibold text-primary"
                >
                  <Phone className="h-5 w-5" />
                  (239) 555-1234
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 items-center justify-center rounded-lg bg-accent font-semibold text-accent-foreground"
                >
                  Get Free Estimate
                </Link>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
