"use client"

import { useEffect, useState, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { ReviewSchema } from "@/components/schema-markup"

const reviews = [
  {
    name: "Sarah M.",
    location: "Cape Coral, FL",
    rating: 5,
    text: "Absolutely the best plumbing service in Cape Coral. They arrived within 30 minutes and fixed our emergency leak quickly. Highly recommend!",
  },
  {
    name: "James R.",
    location: "Cape Coral, FL",
    rating: 5,
    text: "Professional, on-time, and fairly priced. They installed our new water heater and the work was flawless. Will use again!",
  },
  {
    name: "Maria G.",
    location: "Cape Coral, FL",
    rating: 5,
    text: "Called for a clogged drain at 10pm and they came out right away. Fixed the problem fast. Amazing 24/7 service!",
  },
  {
    name: "Robert T.",
    location: "Fort Myers, FL",
    rating: 5,
    text: "Outstanding work on our kitchen remodel plumbing. Clean, efficient, and the crew was incredibly respectful of our home.",
  },
  {
    name: "Linda H.",
    location: "Cape Coral, FL",
    rating: 5,
    text: "They detected a hidden leak that another company missed. Saved us thousands in potential water damage. True professionals!",
  },
  {
    name: "David K.",
    location: "Cape Coral, FL",
    rating: 4,
    text: "Great commercial plumbing work for our restaurant. They understood the urgency and minimized our downtime. Very grateful!",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`h-5 w-5 ${i < rating ? "text-accent" : "text-border"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export function Reviews() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % reviews.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [paused, next])

  return (
    <section
      className="bg-background px-4 py-20 lg:px-8"
      aria-labelledby="reviews-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <ReviewSchema />
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">Testimonials</p>
          <h2 id="reviews-heading" className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-muted-foreground">
            Rated <strong className="text-foreground">4.9/5</strong> from <strong className="text-foreground">247+</strong> Verified Reviews
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {reviews.map((review, i) => (
                <div key={i} className="w-full shrink-0 px-4">
                  <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-8 shadow-sm lg:p-10">
                    <StarRating rating={review.rating} />
                    <blockquote className="mt-4 text-lg leading-relaxed text-foreground">
                      {`"${review.text}"`}
                    </blockquote>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{review.name}</p>
                        <p className="text-sm text-muted-foreground">{review.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card shadow-sm transition-all hover:bg-secondary"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>
            <div className="flex gap-2" role="tablist" aria-label="Review navigation">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === current ? "w-8 bg-accent" : "w-2.5 bg-border"
                  }`}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card shadow-sm transition-all hover:bg-secondary"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
