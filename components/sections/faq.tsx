"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FAQSchema } from "@/components/schema-markup"

const faqs = [
  {
    question: "How much does a plumber cost in Cape Coral?",
    answer:
      "Plumbing costs in Cape Coral vary depending on the service. Simple repairs may start around $150, while larger projects like water heater installations can range from $800-$2,500. We always provide a free, upfront estimate before any work begins so there are no surprises.",
  },
  {
    question: "Do you offer 24/7 emergency plumbing?",
    answer:
      "Yes! We provide 24/7 emergency plumbing services throughout Cape Coral and Southwest Florida. Whether it's a burst pipe at midnight or a sewage backup on a holiday, our team is ready to respond quickly to minimize damage to your property.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Absolutely. Cape Coral Plumbing is fully licensed, bonded, and insured in the State of Florida. Our technicians carry individual certifications and undergo continuous training to stay current with the latest plumbing codes and technologies.",
  },
  {
    question: "How fast can you arrive?",
    answer:
      "For emergencies, we typically arrive within 30-60 minutes in the Cape Coral area. For scheduled appointments, we provide 2-hour arrival windows and will call ahead when our technician is on the way so you're never left waiting.",
  },
  {
    question: "Do you provide free estimates?",
    answer:
      "Yes, we provide free estimates for all plumbing services. Simply call us or fill out our online form, and we'll schedule a convenient time to assess your plumbing needs and provide a detailed, no-obligation quote.",
  },
]

export function FAQ() {
  return (
    <section className="bg-secondary px-4 py-20 lg:px-8" aria-labelledby="faq-heading">
      <FAQSchema faqs={faqs} />
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">FAQ</p>
          <h2 id="faq-heading" className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <Accordion type="single" collapsible className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="rounded-xl border border-border bg-card px-6 shadow-sm data-[state=open]:shadow-md"
            >
              <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
