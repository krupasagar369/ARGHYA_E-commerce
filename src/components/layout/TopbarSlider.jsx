"use client"
import { useEffect, useState } from "react"
import { TelephoneFill } from "react-bootstrap-icons"

// Rotating slogans (4s interval)
const SLOGANS = [
  "We do Bulk & Corporate Gifting too",
  "Delight your clients & teams with premium personalized hampers",
  "Eco-friendly, branded, and delivered at scale — ARGHYA does it all!",
]

/**
 * TopbarSlider
 * - Uses Tailwind CSS only
 * - Background: #132232
 * - Layout: left slogan, center underlined "Enquire Now", right absolute phone (hidden on mobile)
 */
export default function TopbarSlider() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % SLOGANS.length), 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="w-full relative bg-[#132232] text-white">
      {/* Inner container keeps content centered and padded */}
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">

        {/* LEFT: Slogan */}
        <div className="flex-1">
          <span className="text-white text-sm sm:text-base font-medium">{SLOGANS[idx]}</span>
        </div>

        {/* MIDDLE: Enquire Now (underlined link) */}
        <div className="flex-shrink-0 px-4">
          <a
            href="#contact"
            aria-label="Enquire now"
            className="text-white text-sm sm:text-base font-medium underline underline-offset-2 hover:text-[#F47D31] transition-colors"
          >
            Enquire Now
          </a>
        </div>

        {/* RIGHT: Phone - positioned absolute at right-6; hidden on small screens */}
        <div className="hidden md:flex absolute right-6 items-center">
          <a
            href="tel:+918688153065"
            aria-label="Call for bulk order +91 8688153065"
            className="flex items-center gap-2 text-white text-sm font-medium"
          >
            <TelephoneFill className="text-white" size={16} />
            <span>Call for bulk order - +91 8688153065</span>
          </a>
        </div>
      </div>
    </div>
  )
}
