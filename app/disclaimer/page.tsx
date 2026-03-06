import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Cape Coral Plumbing website disclaimer. Important information about the use of our website content.",
  alternates: { canonical: "/disclaimer" },
}

export default function DisclaimerPage() {
  return (
    <article className="bg-background px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-extrabold text-foreground">Disclaimer</h1>
        <p className="mb-6 text-sm text-muted-foreground">Last updated: January 1, 2026</p>

        <div className="flex flex-col gap-8 text-foreground [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_p]:leading-relaxed [&_p]:text-muted-foreground">
          <section>
            <h2>Website Content</h2>
            <p>
              The information provided on the Cape Coral Plumbing website is for general informational purposes only. While we strive to keep the information up to date and accurate, we make no representations or warranties of any kind about the completeness, accuracy, or reliability of the information.
            </p>
          </section>

          <section>
            <h2>Professional Advice</h2>
            <p>
              The content on this website does not constitute professional plumbing advice. For specific plumbing issues, always consult with a licensed plumber. Do not attempt complex plumbing repairs without proper training and tools, as improper work can cause significant property damage.
            </p>
          </section>

          <section>
            <h2>External Links</h2>
            <p>
              Our website may contain links to external websites. Cape Coral Plumbing is not responsible for the content, privacy policies, or practices of any third-party websites. We encourage you to review the terms and privacy policies of any external sites you visit.
            </p>
          </section>

          <section>
            <h2>Service Guarantees</h2>
            <p>
              Specific service guarantees, warranties, and terms are provided in writing at the time of service. The information on this website is general in nature and does not supersede any written service agreements between Cape Coral Plumbing and its customers.
            </p>
          </section>

          <section>
            <h2>Pricing</h2>
            <p>
              Prices mentioned on this website are estimates and may vary based on the specific scope of work required. Final pricing is always provided before work begins and requires customer approval.
            </p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>
              If you have questions about this Disclaimer, contact Cape Coral Plumbing at 1234 SE 47th Terrace, Cape Coral, FL 33904, or call (239) 555-1234.
            </p>
          </section>
        </div>
      </div>
    </article>
  )
}
