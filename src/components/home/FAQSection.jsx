'use client'
import { useState } from 'react'
import { PlusCircleFill, DashCircleFill } from 'react-bootstrap-icons'

const faqs = [
  {
    question: "What is ARGHYA's corporate gifting process?",
    answer: "We offer curated, customizable gift hampers tailored to your brand and occasion, with bulk discounts and fast delivery across India. Our team works closely with you to understand your requirements and creates bespoke gifting solutions."
  },
  {
    question: "Can I personalize gifts with my logo?",
    answer: "Absolutely! We add your company's logo, custom sleeves, and personalized messaging on every gift to align with your brand identity. Our design team ensures perfect brand representation on all items."
  },
  {
    question: "What is the typical delivery timeline?",
    answer: "Our in-house manufacturing and fulfillment teams ensure timely delivery, generally within 7-10 business days depending on order volume. For urgent requirements, we offer expedited processing."
  },
  {
    question: "What is the minimum order quantity?",
    answer: "We cater to orders of all sizes! From small batches of 20 units to large corporate orders of 10,000+ units. Bulk discounts are available for orders above 100 pieces."
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship worldwide! We have experience in handling international corporate gifting requirements with proper customs documentation and reliable shipping partners."
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)
  
  return (
    <section style={{
      width: '100%',
      padding: '5rem 0',
      background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Logo - Transparent */}
      <div style={{
        position: 'absolute',
        top: '50%',
        right: '10%',
        transform: 'translateY(-50%)',
        opacity: 0.04,
        width: '500px',
        height: '500px',
        pointerEvents: 'none'
      }}>
        <img
          src="https://ik.imagekit.io/iq6dnzo5f/logoag.jpg?updatedAt=1763318830599"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>

      <div style={{
        maxWidth: '1000px',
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
            marginBottom: '1rem'
          }}>
            Frequently Asked Questions
          </h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#666',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Everything you need to know about our corporate gifting services
          </p>
        </div>

        {/* FAQ Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index

            return (
              <div
                key={index}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  boxShadow: isOpen 
                    ? '0 20px 40px rgba(0, 0, 0, 0.12)' 
                    : '0 4px 12px rgba(0, 0, 0, 0.06)',
                  transition: 'all 0.3s ease',
                  overflow: 'hidden',
                  border: isOpen ? '2px solid #F47D31' : '2px solid transparent'
                }}
              >
                <div
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  style={{
                    padding: '1.75rem 2rem',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1.5rem',
                    background: isOpen 
                      ? 'linear-gradient(135deg, rgba(244, 125, 49, 0.05) 0%, rgba(111, 31, 112, 0.05) 100%)'
                      : 'white',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isOpen) e.currentTarget.style.background = '#f9fafb'
                  }}
                  onMouseLeave={(e) => {
                    if (!isOpen) e.currentTarget.style.background = 'white'
                  }}
                >
                  <h3 style={{
                    fontSize: '1.2rem',
                    fontWeight: '600',
                    color: isOpen ? '#F47D31' : '#1a1a1a',
                    margin: 0,
                    transition: 'color 0.3s ease'
                  }}>
                    {faq.question}
                  </h3>

                  <div style={{
                    color: isOpen ? '#F47D31' : '#6F1F70',
                    transition: 'all 0.3s ease',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    flexShrink: 0
                  }}>
                    {isOpen ? (
                      <DashCircleFill size={28} />
                    ) : (
                      <PlusCircleFill size={28} />
                    )}
                  </div>
                </div>

                <div style={{
                  maxHeight: isOpen ? '500px' : '0',
                  overflow: 'hidden',
                  transition: 'max-height 0.4s ease, padding 0.4s ease'
                }}>
                  <p style={{
                    padding: '0 2rem 1.75rem 2rem',
                    color: '#555',
                    fontSize: '1.05rem',
                    lineHeight: '1.7',
                    margin: 0
                  }}>
                    {faq.answer}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA Section */}
        <div style={{
          marginTop: '4rem',
          textAlign: 'center',
          background: 'linear-gradient(135deg, #F47D31 0%, #6F1F70 100%)',
          borderRadius: '20px',
          padding: '3rem 2rem',
          color: 'white'
        }}>
          <h3 style={{
            fontSize: '1.75rem',
            fontWeight: '700',
            marginBottom: '1rem'
          }}>
            Still have questions?
          </h3>
          <p style={{
            fontSize: '1.1rem',
            marginBottom: '2rem',
            opacity: 0.9
          }}>
            Our team is here to help you with your corporate gifting needs
          </p>
          <a
            href="#contact"
            style={{
              background: 'white',
              color: '#F47D31',
              padding: '1rem 2.5rem',
              borderRadius: '50px',
              fontSize: '1.1rem',
              fontWeight: '600',
              textDecoration: 'none',
              display: 'inline-block',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Contact Us Now →
          </a>
        </div>
      </div>
    </section>
  )
}
