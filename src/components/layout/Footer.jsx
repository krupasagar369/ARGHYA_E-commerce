'use client'
import Link from 'next/link'
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter,
  EnvelopeFill,
  TelephoneFill,
  GeoAltFill
} from 'react-bootstrap-icons'

export default function Footer() {
  return (
    <footer style={{
      width: '100%',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Top Section */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '4rem 2rem 2rem',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* Company Info */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <img
                src="https://ik.imagekit.io/iq6dnzo5f/logoag.jpg?updatedAt=1763318830599"
                alt="ARGHYA Logo"
                style={{ 
                  height: '80px', 
                  width: 'auto',
                  filter: 'brightness(0) invert(1)',
                  opacity: 0.9
                }}
              />
            </div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              marginBottom: '0.5rem',
              color: '#e9bf67'
            }}>
              ARGHYA
            </h3>
            <p style={{
              fontSize: '0.95rem',
              color: '#b0b0b0',
              lineHeight: '1.7',
              marginBottom: '1.5rem'
            }}>
              Your trusted partner for customized corporate gifting solutions, delivering excellence and elegance at scale across India.
            </p>
            
            {/* Social Media */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#F47D31'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              marginBottom: '1.5rem',
              color: '#e9bf67'
            }}>
              Quick Links
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              {['Home', 'Products', 'Categories', 'Bulk Gifting', 'Case Studies', 'About Us'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                    style={{
                      color: '#b0b0b0',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      transition: 'all 0.3s ease',
                      display: 'inline-block'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#F47D31'
                      e.target.style.paddingLeft = '8px'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#b0b0b0'
                      e.target.style.paddingLeft = '0'
                    }}
                  >
                    → {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              marginBottom: '1.5rem',
              color: '#e9bf67'
            }}>
              Gift Categories
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              {['Corporate Gifts', 'Employee Gifts', 'Client Gifts', 'Promotional Items', 'Eco-Friendly', 'Premium Collection'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/category/${item.toLowerCase().replace(/\s+/g, '-')}`}
                    style={{
                      color: '#b0b0b0',
                      textDecoration: 'none',
                      fontSize: '0.95rem',
                      transition: 'all 0.3s ease',
                      display: 'inline-block'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#F47D31'
                      e.target.style.paddingLeft = '8px'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#b0b0b0'
                      e.target.style.paddingLeft = '0'
                    }}
                  >
                    → {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              marginBottom: '1.5rem',
              color: '#e9bf67'
            }}>
              Contact Us
            </h4>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}>
              <a
                href="tel:+918688153065"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  color: '#b0b0b0',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#F47D31'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#b0b0b0'}
              >
                <div style={{
                  background: 'rgba(244, 125, 49, 0.2)',
                  borderRadius: '50%',
                  padding: '0.75rem',
                  display: 'flex'
                }}>
                  <TelephoneFill size={20} style={{ color: '#F47D31' }} />
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.7 }}>Phone</p>
                  <p style={{ margin: 0, fontSize: '1rem', fontWeight: '600' }}>+91 8688153065</p>
                </div>
              </a>

              <a
                href="mailto:support@arghya.com"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  color: '#b0b0b0',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#F47D31'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#b0b0b0'}
              >
                <div style={{
                  background: 'rgba(244, 125, 49, 0.2)',
                  borderRadius: '50%',
                  padding: '0.75rem',
                  display: 'flex'
                }}>
                  <EnvelopeFill size={20} style={{ color: '#F47D31' }} />
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.7 }}>Email</p>
                  <p style={{ margin: 0, fontSize: '1rem', fontWeight: '600' }}>support@arghya.com</p>
                </div>
              </a>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                color: '#b0b0b0'
              }}>
                <div style={{
                  background: 'rgba(244, 125, 49, 0.2)',
                  borderRadius: '50%',
                  padding: '0.75rem',
                  display: 'flex'
                }}>
                  <GeoAltFill size={20} style={{ color: '#F47D31' }} />
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.7 }}>Location</p>
                  <p style={{ margin: 0, fontSize: '1rem', fontWeight: '600' }}>Mumbai, Maharashtra</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div style={{
          background: 'linear-gradient(135deg, #F47D31 0%, #6F1F70 100%)',
          borderRadius: '20px',
          padding: '2.5rem',
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '2rem'
        }}>
          <div style={{ flex: 1 }}>
            <h3 style={{
              fontSize: '1.75rem',
              fontWeight: '700',
              marginBottom: '0.5rem'
            }}>
              Subscribe to Our Newsletter
            </h3>
            <p style={{ fontSize: '1rem', opacity: 0.9, margin: 0 }}>
              Get the latest updates on corporate gifting trends and exclusive offers
            </p>
          </div>
          <div style={{
            display: 'flex',
            gap: '1rem',
            flex: 1,
            maxWidth: '500px'
          }}>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                flex: 1,
                padding: '1rem 1.5rem',
                borderRadius: '50px',
                border: 'none',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
            <button style={{
              background: '#1a1a2e',
              color: 'white',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '50px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{
            margin: 0,
            fontSize: '0.9rem',
            color: '#888'
          }}>
            © 2025 ARGHYA. All rights reserved. | Honoring Every Relationship
          </p>
          <div style={{
            display: 'flex',
            gap: '2rem'
          }}>
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                style={{
                  color: '#888',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = '#F47D31'}
                onMouseLeave={(e) => e.target.style.color = '#888'}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          footer > div > div:first-child {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          footer > div > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}
