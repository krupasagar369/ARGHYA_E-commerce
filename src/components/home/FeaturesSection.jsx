'use client'
import {
  PeopleFill,
  LeafFill,
  GiftFill,
  CalendarCheckFill,
  StarFill,
  BagFill
} from 'react-bootstrap-icons'
// Remove this line: import './FeatureCards.css'

const features = [
  { icon: PeopleFill, title: "Employee Gifts", desc: "Appreciate your team" },
  { icon: LeafFill, title: "Eco-Friendly", desc: "Sustainable choices" },
  { icon: GiftFill, title: "Client Gifts", desc: "Strengthen relationships" },
  { icon: CalendarCheckFill, title: "Corporate Events", desc: "Event essentials" },
  { icon: BagFill, title: "Festival Gifts", desc: "Celebrate occasions" },
  { icon: StarFill, title: "Premium Collection", desc: "Luxury selections" },
]

export default function FeaturesSection() {
  return (
    <section className="feature-cards-section">
      <div className="feature-cards-container">
        <div className="feature-cards-grid">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <IconComponent size={36} />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-desc">{feature.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
