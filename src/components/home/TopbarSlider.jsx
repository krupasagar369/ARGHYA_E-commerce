'use client'
import { useEffect, useState } from 'react'
import { TelephoneFill } from 'react-bootstrap-icons'

const slogans = [
  "We do Bulk & Corporate Gifting too",
  "Delight your clients & teams with premium personalized hampers",
  "Eco-friendly, branded, and delivered at scale — ARGHYA does it all!",
]

export default function TopbarSlider() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIdx((i) => (i + 1) % slogans.length), 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div 
      className="topbar-slider"
      style={{ backgroundColor: '#132232' }}
    >
      <div className="topbar-content">
        {/* Left: Animated Slogan */}
        <span className="topbar-slogan">
          {slogans[idx]}
        </span>
        
        {/* Center: Enquire Now Link */}
        <a href="#contact" className="topbar-enquire">
          Enquire Now
        </a>

        {/* Right: Phone Number with Icon */}
        <a href="tel:+919663993971" className="topbar-phone">
          <TelephoneFill size={16} />
          <span>Call for bulk order - +919663993971</span>
        </a>
      </div>
    </div>
  )
}
