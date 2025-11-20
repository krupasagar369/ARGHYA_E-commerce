'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Trash3Fill, PlusCircleFill, DashCircleFill } from 'react-bootstrap-icons'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      title: 'Premium Corporate Gift Hamper',
      price: 2999,
      quantity: 2,
      image: '/products/hamper1.jpg',
      category: 'Corporate Gifts'
    },
    {
      id: 2,
      title: 'Eco-Friendly Desk Organizer',
      price: 899,
      quantity: 1,
      image: '/products/desk1.jpg',
      category: 'Desk Essentials'
    }
  ])

  const updateQuantity = (id, delta) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.18
  const shipping = subtotal > 5000 ? 0 : 150
  const total = subtotal + tax + shipping

  if (cartItems.length === 0) {
    return (
      <div style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem'
      }}>
        <div style={{
          fontSize: '5rem',
          marginBottom: '1rem',
          opacity: 0.3
        }}>
          🛒
        </div>
        <h2 style={{
          fontSize: '2rem',
          fontWeight: '700',
          color: '#333',
          marginBottom: '1rem'
        }}>
          Your Cart is Empty
        </h2>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Add some items to get started!
        </p>
        <Link href="/products">
          <button className="btn-primary">
            Browse Products
          </button>
        </Link>
      </div>
    )
  }

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      background: '#f8f9fa',
      padding: '3rem 0'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 2rem'
      }}>
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #F47D31 0%, #6F1F70 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.5rem'
          }}>
            Shopping Cart
          </h1>
          <p style={{ color: '#666' }}>
            {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 400px',
          gap: '2rem'
        }}>
          {/* Cart Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  display: 'flex',
                  gap: '1.5rem',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease'
                }}
              >
                {/* Image */}
                <div style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  background: '#f3f4f6'
                }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                </div>

                {/* Details */}
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '0.85rem', color: '#999', marginBottom: '0.5rem' }}>
                    {item.category}
                  </p>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#333',
                    marginBottom: '0.75rem'
                  }}>
                    {item.title}
                  </h3>
                  <p style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: '#e9bf67'
                  }}>
                    ₹{item.price.toLocaleString('en-IN')}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between'
                }}>
                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#e74c3c',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  >
                    <Trash3Fill size={20} />
                  </button>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    background: '#f3f4f6',
                    padding: '0.5rem 1rem',
                    borderRadius: '50px'
                  }}>
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#F47D31',
                        cursor: 'pointer'
                      }}
                    >
                      <DashCircleFill size={24} />
                    </button>
                    <span style={{ fontWeight: '600', minWidth: '20px', textAlign: 'center' }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#F47D31',
                        cursor: 'pointer'
                      }}
                    >
                      <PlusCircleFill size={24} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div style={{ position: 'sticky', top: '100px' }}>
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '2rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                marginBottom: '1.5rem',
                color: '#333'
              }}>
                Order Summary
              </h3>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid #e5e7eb',
                marginBottom: '1rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#666' }}>Subtotal</span>
                  <span style={{ fontWeight: '600' }}>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#666' }}>Tax (18% GST)</span>
                  <span style={{ fontWeight: '600' }}>₹{tax.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#666' }}>Shipping</span>
                  <span style={{ fontWeight: '600', color: shipping === 0 ? '#10b981' : '#333' }}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '2rem'
              }}>
                <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>Total</span>
                <span style={{
                  fontSize: '1.5rem',
                  fontWeight: '800',
                  color: '#F47D31'
                }}>
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>

              <button className="btn-primary" style={{ width: '100%', marginBottom: '1rem' }}>
                Proceed to Checkout
              </button>

              <Link href="/products">
                <button className="btn-outline" style={{ width: '100%' }}>
                  Continue Shopping
                </button>
              </Link>

              {subtotal < 5000 && (
                <p style={{
                  marginTop: '1rem',
                  padding: '1rem',
                  background: '#fff7ed',
                  border: '1px solid #fed7aa',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  color: '#b45309'
                }}>
                  Add ₹{(5000 - subtotal).toLocaleString('en-IN')} more to get FREE shipping!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
