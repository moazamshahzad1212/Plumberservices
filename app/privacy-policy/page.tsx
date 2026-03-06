import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Cape Coral Plumbing privacy policy. Learn how we collect, use, and protect your personal information.",
  alternates: { canonical: "/privacy-policy" },
}

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-background px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-extrabold text-foreground">Privacy Policy</h1>
        <p className="mb-6 text-sm text-muted-foreground">Last updated: January 1, 2026</p>

        <div className="flex flex-col gap-8 text-foreground [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_p]:leading-relaxed [&_p]:text-muted-foreground">
          <section>
            <h2>Information We Collect</h2>
            <p>
              When you use our website or request services, we may collect personal information including your name, phone number, email address, service address, and details about your plumbing needs. This information is collected when you fill out our contact forms, call us, or schedule a service.
            </p>
          </section>

          <section>
            <h2>How We Use Your Information</h2>
            <p>
              We use the information we collect to provide plumbing services, respond to your inquiries, send service confirmations, process payments, and improve our services. We may also use your information to send you service reminders and maintenance tips if you have opted in.
            </p>
          </section>

          <section>
            <h2>Information Sharing</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service partners who assist us in operating our business, such as payment processors and scheduling software providers, only as necessary to provide our services.
            </p>
          </section>

          <section>
            <h2>Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of internet transmission or electronic storage is 100% secure.
            </p>
          </section>

          <section>
            <h2>Cookies</h2>
            <p>
              Our website may use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us analyze web traffic and improve our site. You can choose to accept or decline cookies through your browser settings.
            </p>
          </section>

          <section>
            <h2>Your Rights</h2>
            <p>
              You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time. To exercise these rights, please contact us at info@capecoralplumbing.com or call (239) 555-1234.
            </p>
          </section>

          <section>
            <h2>Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact Cape Coral Plumbing at 1234 SE 47th Terrace, Cape Coral, FL 33904, or call (239) 555-1234.
            </p>
          </section>
        </div>
      </div>
    </article>
  )
}
