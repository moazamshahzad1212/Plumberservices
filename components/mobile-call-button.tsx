"use client"

import { Phone } from "lucide-react"

export function MobileCallButton() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] md:hidden">
      <a
        href="tel:+12395551234"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent text-base font-bold text-accent-foreground shadow-md transition-all active:scale-[0.98]"
        aria-label="Call Cape Coral Plumbing now"
      >
        <Phone className="h-5 w-5" />
        Call Now - (239) 555-1234
      </a>
    </div>
  )
}
