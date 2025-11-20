'use client'
import { useState } from 'react'
import Link from 'next/link'

const categories = [
  {
    title: 'Drink Ware',
    desc: 'From stylish mugs to sleek water bottles and tumblers, our drinkware options are perfect for everyday use and ensure brand recall value.',
    // 👇 ADD YOUR DRINKWARE IMAGE HERE (water bottles, mugs, tumblers photo)
    image: '/images/categories/drinkware.jpg',
    href: '/categories/drinkware',
    bgColor: '#E8F4F8', // Light blue-gray background
  },
  {
    title: 'Electronics',
    desc: 'Elevate the experience with high-quality audiowearables like speakers and headphones, combining practicality with luxury.',
    // 👇 ADD YOUR ELECTRONICS IMAGE HERE (speakers, headphones photo)
    image: '/images/categories/electronics.jpg',
    href: '/categories/electronics',
    bgColor: '#FFF9E6', // Light yellow background
  },
  {
    title: 'Desk Essentials',
    desc: 'Premium desk accessories including journals, pens, and organizers for the modern workspace.',
    // 👇 ADD YOUR DESK ESSENTIALS IMAGE HERE (desk items photo)
    image: '/images/categories/desk-essentials.jpg',
    href: '/categories/desk',
    bgColor: '#F0F0F0', // Light gray background
  },
]

export default function PromotionalSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section style={{
      width: '100%',
      padding: '5rem 0',
      background: '#ffffff'
    }}>
      <div style={{ 
        maxWidth: '1600px', 
        margin: '0 auto', 
        padding: '0 2rem' 
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{
            fontSize: '2.75rem',
            fontWeight: '700',
            color: '#b8956a',
            marginBottom: '1rem',
            letterSpacing: '-0.5px'
          }}>
            Promotional Products
          </h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#666',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Make a difference with promotional gifts that feature elegance, luxury and functionality.
          </p>
        </div>

        {/* Categories Grid - 2 columns layout like reference */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '2rem',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {categories.map((cat, index) => {
            const isHovered = hoveredIndex === index

            return (
              <Link 
                key={index} 
                href={cat.href}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ textDecoration: 'none' }}
              >
                <div style={{
                  position: 'relative',
                  backgroundColor: cat.bgColor,
                  borderRadius: '24px',
                  overflow: 'hidden',
                  minHeight: '400px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '3rem',
                  cursor: 'pointer',
                  transition: 'all 0.4s ease',
                  boxShadow: isHovered 
                    ? '0 20px 40px rgba(0, 0, 0, 0.15)' 
                    : '0 8px 20px rgba(0, 0, 0, 0.08)',
                  transform: isHovered ? 'translateY(-8px)' : 'translateY(0)'
                }}>
                  {/* Left Side - Text Content */}
                  <div style={{
                    flex: '1',
                    paddingRight: '2rem',
                    zIndex: 2
                  }}>
                    <h3 style={{
                      fontSize: '2.5rem',
                      fontWeight: '600',
                      color: '#1a1a1a',
                      marginBottom: '1.25rem',
                      lineHeight: '1.2',
                      fontFamily: 'serif'
                    }}>
                      {cat.title}
                    </h3>
                    
                    <p style={{
                      fontSize: '1rem',
                      color: '#4a4a4a',
                      lineHeight: '1.7',
                      marginBottom: '2rem',
                      maxWidth: '400px'
                    }}>
                      {cat.desc}
                    </p>

                    {/* View All Button */}
                    <button style={{
                      background: '#b8956a',
                      color: 'white',
                      border: 'none',
                      padding: '0.875rem 2rem',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
                      boxShadow: '0 4px 12px rgba(184, 149, 106, 0.3)'
                    }}>
                      View All
                      <span style={{
                        fontSize: '1.2rem',
                        transition: 'transform 0.3s ease',
                        transform: isHovered ? 'translateX(4px)' : 'translateX(0)'
                      }}>
                        →
                      </span>
                    </button>
                  </div>

                  {/* Right Side - Product Image */}
                  {/* 👇 THIS IS WHERE YOUR CATEGORY IMAGE APPEARS */}
                  <div style={{
                    flex: '1',
                    height: '350px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    <img
                      src={cat.image}
                      alt={cat.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        transition: 'transform 0.5s ease',
                        transform: isHovered ? 'scale(1.08)' : 'scale(1)',
                        filter: 'drop-shadow(0 10px 30px rgba(0, 0, 0, 0.15))'
                      }}
                    />
                  </div>

                  {/* Decorative Elements */}
                  <div style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    fontSize: '3rem',
                    opacity: 0.15,
                    color: '#b8956a'
                  }}>
                    {index === 0 ? '★' : index === 1 ? '✕' : '◆'}
                  </div>
                  <div style={{
                    position: 'absolute',
                    bottom: '30px',
                    right: '80px',
                    fontSize: '2rem',
                    opacity: 0.1,
                    color: '#F47D31'
                  }}>
                    {index === 0 ? '✕' : index === 1 ? '★' : '✕'}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Optional: Add 3rd category in full width below */}
        {categories.length > 2 && (
          <div style={{ marginTop: '2rem' }}>
            {categories.slice(2).map((cat, index) => {
              const actualIndex = index + 2
              const isHovered = hoveredIndex === actualIndex

              return (
                <Link 
                  key={actualIndex} 
                  href={cat.href}
                  onMouseEnter={() => setHoveredIndex(actualIndex)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{ textDecoration: 'none' }}
                >
                  <div style={{
                    position: 'relative',
                    backgroundColor: cat.bgColor,
                    borderRadius: '24px',
                    overflow: 'hidden',
                    minHeight: '350px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '3rem',
                    cursor: 'pointer',
                    transition: 'all 0.4s ease',
                    boxShadow: isHovered 
                      ? '0 20px 40px rgba(0, 0, 0, 0.15)' 
                      : '0 8px 20px rgba(0, 0, 0, 0.08)',
                    transform: isHovered ? 'translateY(-8px)' : 'translateY(0)'
                  }}>
                    <div style={{ flex: '1', paddingRight: '2rem', zIndex: 2 }}>
                      <h3 style={{
                        fontSize: '2.5rem',
                        fontWeight: '600',
                        color: '#1a1a1a',
                        marginBottom: '1.25rem',
                        fontFamily: 'serif'
                      }}>
                        {cat.title}
                      </h3>
                      <p style={{
                        fontSize: '1rem',
                        color: '#4a4a4a',
                        lineHeight: '1.7',
                        marginBottom: '2rem',
                        maxWidth: '500px'
                      }}>
                        {cat.desc}
                      </p>
                      <button style={{
                        background: '#b8956a',
                        color: 'white',
                        border: 'none',
                        padding: '0.875rem 2rem',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
                        transition: 'all 0.3s ease'
                      }}>
                        View All →
                      </button>
                    </div>
                    <div style={{
                      flex: '1',
                      height: '300px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <img
                        src={cat.image}
                        alt={cat.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'contain',
                          transition: 'transform 0.5s ease',
                          transform: isHovered ? 'scale(1.08)' : 'scale(1)'
                        }}
                      />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>

      {/* Responsive Styles */}
      <style jsx>{`
        @media (max-width: 1024px) {
          section > div > div:first-of-type {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
