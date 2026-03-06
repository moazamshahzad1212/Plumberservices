import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Cape Coral Plumbing terms and conditions of service. Read about our service agreements and policies.",
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return (
    <article className="bg-background px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-extrabold text-foreground">Terms & Conditions</h1>
        <p className="mb-6 text-sm text-muted-foreground">Last updated: January 1, 2026</p>

        <div className="flex flex-col gap-8 text-foreground [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_p]:leading-relaxed [&_p]:text-muted-foreground">
          <section>
            <h2>Acceptance of Terms</h2>
            <p>
              By accessing our website or using our plumbing services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2>Services</h2>
            <p>
              Cape Coral Plumbing provides residential and commercial plumbing services in the Cape Coral, Florida area and surrounding communities. All services are subject to availability and may require scheduling. Emergency services are available 24/7.
            </p>
          </section>

          <section>
            <h2>Estimates & Pricing</h2>
            <p>
              We provide free estimates for all plumbing services. Estimates are based on the information available at the time of assessment and may be subject to change if additional work is discovered during the service. Any changes will be communicated and approved before additional work begins.
            </p>
          </section>

          <section>
            <h2>Payment</h2>
            <p>
              Payment is due upon completion of services unless otherwise agreed. We accept cash, checks, and all major credit cards. A fee may be assessed for returned checks. Past-due accounts may be subject to collection fees and interest.
            </p>
          </section>

          <section>
            <h2>Warranty</h2>
            <p>
              Cape Coral Plumbing stands behind our work. We offer a warranty on labor and materials used in our services. Warranty terms vary by service type and will be provided in writing upon service completion. Manufacturer warranties on equipment are passed through to the customer.
            </p>
          </section>

          <section>
            <h2>Limitation of Liability</h2>
            <p>
              Cape Coral Plumbing shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability shall not exceed the amount paid for the specific service in question.
            </p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>
              For questions about these Terms and Conditions, contact Cape Coral Plumbing at 1234 SE 47th Terrace, Cape Coral, FL 33904, or call (239) 555-1234.
            </p>
          </section>
        </div>
      </div>
    </article>
  )
}
