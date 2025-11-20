'use client'
import { useState } from 'react'
import Link from 'next/link'
import { HeartFill, CartPlusFill, XCircleFill } from 'react-bootstrap-icons'

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      title: 'Premium Corporate Gift Hamper',
      price: 2999,
      image: '/products/hamper1.jpg',
      category: 'Corporate Gifts',
      inStock: true
    },
    {
      id: 2,
      title: 'Eco-Friendly Desk Organizer',
      price: 899,
      image: '/products/desk1.jpg',
      category: 'Desk Essentials',
      inStock: true
    },
    {
      id: 3,
      title: 'Luxury Pen Set',
      price: 1499,
      image: '/products/pen1.jpg',
      category: 'Stationery',
      inStock: false
    }
  ])

  const removeItem = (id) => {
    setWishlistItems(items => items.filter(item => item.id !== id))
  }

  const addToCart = (item) => {
    // Call cart service
    console.log('Adding to cart:', item)
  }

  if (wishlistItems.length === 0) {
    return (
      <div style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem'
      }}>
        <HeartFill size={80} style={{ color: '#e5e7eb', marginBottom: '2rem' }} />
        <h2 style={{
          fontSize: '2rem',
          fontWeight: '700',
          color: '#333',
          marginBottom: '1rem'
        }}>
          Your Wishlist is Empty
        </h2>
        <p style={{ color: '#666', marginBottom: '2rem', textAlign: 'center' }}>
          Save your favorite items here to purchase later
        </p>
        <Link href="/products">
          <button className="btn-primary">
            Start Shopping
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
            marginBottom: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <HeartFill style={{ color: '#e74c3c' }} />
            My Wishlist
          </h1>
          <p style={{ color: '#666' }}>
            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>

        {/* Wishlist Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              style={{
                background: 'white',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                position: 'relative'
              }}
            >
              {/* Remove Button */}
              <button
                onClick={() => removeItem(item.id)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  zIndex: 10,
                  background: 'rgba(255, 255, 255, 0.95)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              >
                <XCircleFill style={{ color: '#e74c3c' }} size={20} />
              </button>

              {/* Image */}
              <div style={{
                width: '100%',
                height: '250px',
                background: '#f3f4f6',
                position: 'relative'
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
                {!item.inStock && (
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: '600'
                  }}>
                    Out of Stock
                  </div>
                )}
              </div>

              {/* Details */}
              <div style={{ padding: '1.25rem' }}>
                <p style={{
                  fontSize: '0.85rem',
                  color: '#999',
                  marginBottom: '0.5rem'
                }}>
                  {item.category}
                </p>
                <h3 style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: '#333',
                  marginBottom: '0.75rem',
                  lineHeight: '1.4'
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#e9bf67',
                  marginBottom: '1rem'
                }}>
                  ₹{item.price.toLocaleString('en-IN')}
                </p>

                <button
                  onClick={() => addToCart(item)}
                  disabled={!item.inStock}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    opacity: item.inStock ? 1 : 0.5,
                    cursor: item.inStock ? 'pointer' : 'not-allowed'
                  }}
                >
                  <CartPlusFill size={18} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Share Wishlist */}
        <div style={{
          marginTop: '3rem',
          textAlign: 'center',
          padding: '2rem',
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            marginBottom: '0.5rem'
          }}>
            Share Your Wishlist
          </h3>
          <p style={{ color: '#666', marginBottom: '1.5rem' }}>
            Let others know what gifts you'd love to receive
          </p>
          <button className="btn-outline">
            Copy Wishlist Link
          </button>
        </div>
      </div>
    </div>
  )
}
