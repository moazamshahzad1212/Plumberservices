import type { Metadata } from "next"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { LeadForm } from "@/components/lead-form"

export const metadata: Metadata = {
  title: "Contact Us | Cape Coral Plumbing",
  description:
    "Contact Cape Coral Plumbing for free estimates. Call (239) 555-1234 or fill out our form. 24/7 emergency service available. Cape Coral, FL.",
  alternates: { canonical: "/contact" },
}

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    primary: "(239) 555-1234",
    secondary: "Available 24/7 for emergencies",
    href: "tel:+12395551234",
  },
  {
    icon: Mail,
    title: "Email",
    primary: "info@capecoralplumbing.com",
    secondary: "We respond within 1 business hour",
    href: "mailto:info@capecoralplumbing.com",
  },
  {
    icon: MapPin,
    title: "Office",
    primary: "1234 SE 47th Terrace",
    secondary: "Cape Coral, FL 33904",
    href: "https://maps.google.com",
  },
  {
    icon: Clock,
    title: "Hours",
    primary: "Mon-Sat: 7am - 7pm",
    secondary: "24/7 Emergency Service",
    href: undefined,
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">Contact Us</p>
          <h1 className="text-balance text-4xl font-extrabold text-primary-foreground md:text-5xl">
            Get in Touch with Cape Coral Plumbing
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80">
            Ready to schedule a service or need an emergency plumber? Reach out to us anytime. We&apos;re here to help.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="bg-background px-4 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <div className="flex flex-col gap-6">
              <h2 className="text-2xl font-bold text-foreground">Contact Information</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {contactInfo.map((info) => {
                  const Wrapper = info.href ? "a" : "div"
                  const wrapperProps = info.href
                    ? { href: info.href, target: info.href.startsWith("http") ? "_blank" as const : undefined, rel: info.href.startsWith("http") ? "noopener noreferrer" : undefined }
                    : {}

                  return (
                    <Wrapper
                      key={info.title}
                      {...wrapperProps}
                      className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary">
                        <info.icon className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{info.title}</p>
                        <p className="font-bold text-foreground">{info.primary}</p>
                        <p className="text-sm text-muted-foreground">{info.secondary}</p>
                      </div>
                    </Wrapper>
                  )
                })}
              </div>

              {/* Map placeholder */}
              <div className="flex aspect-[16/9] items-center justify-center overflow-hidden rounded-2xl border border-border bg-secondary">
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                  <p className="font-semibold text-foreground">Cape Coral, FL 33904</p>
                  <p className="text-sm text-muted-foreground">Serving a 40-mile radius</p>
                </div>
              </div>
            </div>

            {/* Lead Form */}
            <div>
              <LeadForm variant="page" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
