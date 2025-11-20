'use client'
import { useState } from 'react'
import Link from 'next/link'
import { 
  GiftFill, 
  BriefcaseFill, 
  AwardFill, 
  PersonPlusFill, 
  HandThumbsUpFill, 
  CalendarHeartFill 
} from 'react-bootstrap-icons'

const occasions = [
  { 
    icon: GiftFill, 
    title: 'Birthday Gifts', 
    href: '/occasions/birthday',
    gradient: 'linear-gradient(135deg, #F47D31 0%, #e06520 100%)',
  },
  { 
    icon: BriefcaseFill, 
    title: 'Working Anniversary Gifts', 
    href: '/occasions/anniversary',
    gradient: 'linear-gradient(135deg, #e9bf67 0%, #d4a855 100%)',
  },
  { 
    icon: AwardFill, 
    title: 'Rewards and Recognition', 
    href: '/occasions/rewards',
    gradient: 'linear-gradient(135deg, #6F1F70 0%, #5a1859 100%)',
  },
  { 
    icon: HandThumbsUpFill, 
    title: 'Client Appreciation Gifts', 
    href: '/occasions/client',
    gradient: 'linear-gradient(135deg, #F47D31 30%, #6F1F70 100%)',
  },
  { 
    icon: PersonPlusFill, 
    title: 'Employee Onboarding', 
    href: '/occasions/onboarding',
    gradient: 'linear-gradient(135deg, #e9bf67 0%, #F47D31 100%)',
  },
  { 
    icon: CalendarHeartFill, 
    title: 'Thank You Gifts', 
    href: '/occasions/thankyou',
    gradient: 'linear-gradient(135deg, #d8548b 0%, #6F1F70 100%)',
  },
]

export default function OccasionsSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section style={{
      width: '100%',
      padding: '5rem 0',
      background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Background Elements - Logo Colors */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '-5%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(244,125,49,0.08) 0%, transparent 70%)',
        filter: 'blur(60px)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '-5%',
        width: '450px',
        height: '450px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(111,31,112,0.08) 0%, transparent 70%)',
        filter: 'blur(60px)'
      }} />
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(233,191,103,0.06) 0%, transparent 70%)',
        filter: 'blur(80px)'
      }} />

      <div style={{ 
        maxWidth: '100%', 
        margin: '0 auto', 
        padding: '0 2rem', 
        position: 'relative', 
        zIndex: 1 
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #F47D31 0%, #6F1F70 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '1rem',
            letterSpacing: '-1px'
          }}>
            We Have Gifts For Every Occasion
          </h2>
          <p style={{
            fontSize: '1.15rem',
            color: '#666',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Celebrate every milestone with our thoughtfully curated gift collections
          </p>
        </div>
        
        {/* Full Width Occasion Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2rem',
          maxWidth: '1600px',
          margin: '0 auto'
        }}>
          {occasions.map((occ, index) => {
            const IconComponent = occ.icon
            const isHovered = hoveredIndex === index

            return (
              <Link 
                key={index} 
                href={occ.href}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ textDecoration: 'none' }}
              >
                <div style={{
                  background: occ.gradient,
                  borderRadius: '24px',
                  padding: '3rem 2rem',
                  minHeight: '300px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  transform: isHovered 
                    ? 'translateY(-16px) scale(1.02)' 
                    : 'translateY(0) scale(1)',
                  boxShadow: isHovered 
                    ? '0 25px 60px -15px rgba(0, 0, 0, 0.35)' 
                    : '0 10px 30px -10px rgba(0, 0, 0, 0.2)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Shine Effect on Hover */}
                  <div style={{
                    position: 'absolute',
                    top: '-50%',
                    left: '-50%',
                    width: '200%',
                    height: '200%',
                    background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)',
                    transform: isHovered ? 'translateX(100%)' : 'translateX(-100%)',
                    transition: 'transform 0.8s ease'
                  }} />

                  {/* Decorative Circles */}
                  <div style={{
                    position: 'absolute',
                    top: '-40px',
                    right: '-40px',
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.08)',
                    transition: 'all 0.5s ease',
                    transform: isHovered ? 'scale(1.3)' : 'scale(1)'
                  }} />
                  <div style={{
                    position: 'absolute',
                    bottom: '-30px',
                    left: '-30px',
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.06)',
                    transition: 'all 0.5s ease',
                    transform: isHovered ? 'scale(1.2)' : 'scale(1)'
                  }} />

                  {/* Icon Container */}
                  <div style={{
                    width: '110px',
                    height: '110px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.25)',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.5s ease',
                    transform: isHovered 
                      ? 'rotate(360deg) scale(1.15)' 
                      : 'rotate(0deg) scale(1)',
                    boxShadow: isHovered 
                      ? '0 12px 30px rgba(0, 0, 0, 0.3)' 
                      : '0 6px 15px rgba(0, 0, 0, 0.15)',
                    border: '3px solid rgba(255, 255, 255, 0.3)'
                  }}>
                    <IconComponent 
                      size={52} 
                      style={{ 
                        color: 'white',
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))'
                      }} 
                    />
                  </div>

                  {/* Title */}
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: 'white',
                    textAlign: 'center',
                    textShadow: '0 3px 10px rgba(0, 0, 0, 0.3)',
                    lineHeight: '1.3',
                    margin: 0,
                    zIndex: 1,
                    maxWidth: '90%'
                  }}>
                    {occ.title}
                  </h3>

                  {/* Explore Button */}
                  <button style={{
                    background: 'rgba(255, 255, 255, 0.25)',
                    backdropFilter: 'blur(10px)',
                    color: 'white',
                    border: '2px solid rgba(255, 255, 255, 0.5)',
                    padding: '0.875rem 2.5rem',
                    borderRadius: '50px',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    transform: isHovered ? 'scale(1.08)' : 'scale(1)',
                    boxShadow: isHovered 
                      ? '0 8px 20px rgba(0, 0, 0, 0.3)' 
                      : '0 4px 10px rgba(0, 0, 0, 0.15)',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                    zIndex: 1
                  }}>
                    Explore Gifts →
                  </button>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
