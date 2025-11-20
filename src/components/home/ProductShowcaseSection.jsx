'use client'
import { useEffect, useState } from 'react'
import { productService } from '@/services/productService'
import Link from 'next/link'
import { Heart, HeartFill } from 'react-bootstrap-icons'

// Wishlist hook
function useLocalWishlist() {
  const [wishlist, setWishlist] = useState([])
  
  useEffect(() => {
    const saved = localStorage.getItem('wishlist')
    if (saved) setWishlist(JSON.parse(saved))
  }, [])
  
  const isWishlisted = (id) => wishlist.includes(id)
  
  const toggleWishlist = (id) => {
    setWishlist(prev => {
      const newWishlist = prev.includes(id)
        ? prev.filter(pid => pid !== id)
        : [...prev, id]
      localStorage.setItem('wishlist', JSON.stringify(newWishlist))
      return newWishlist
    })
  }
  
  return { isWishlisted, toggleWishlist }
}

export default function ProductShowcaseSection() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)
  const { isWishlisted, toggleWishlist } = useLocalWishlist()

  useEffect(() => {
    let cancelled = false

    async function load(retries = 0) {
      setLoading(true)
      setError(null)
      try {
        const data = await productService.getFeaturedProducts()
        if (cancelled) return
        const list = Array.isArray(data) ? data : (data?.data ?? [])
        setProducts(list.slice(0, 16))
        setLoading(false)
      } catch (err) {
        console.error('Failed to load products:', err)
        if (cancelled) return

        // If 403 specifically, show friendly message and do not spam retries
        const status = err?.response?.status ?? err?.status
        if (status === 403) {
          setError({ code: 403, message: 'Access denied. Products unavailable.' })
          setLoading(false)
          return
        }

        // For network errors or server errors, retry a couple times
        if (retries < 2) {
          const backoff = 500 * Math.pow(2, retries)
          console.log(`Retrying products fetch in ${backoff}ms (attempt ${retries + 1})`)
          setTimeout(() => {
            if (!cancelled) load(retries + 1)
            setRetryCount(r => r + 1)
          }, backoff)
        } else {
          setError({ code: status || 'network', message: 'Products unavailable. Please try again later.' })
          setLoading(false)
        }
      }
    }

    load()

    return () => { cancelled = true }
  }, [])

  if (loading) {
    return (
      <section className="product-showcase-section">
        <div className="product-showcase-container">
          <div className="showcase-header">
            <h2 className="showcase-title">Loading Products...</h2>
          </div>
          <div className="product-grid">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="product-card skeleton">
                <div className="product-image-skeleton" />
                <div className="product-info">
                  <div className="skeleton-line" />
                  <div className="skeleton-line short" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="product-showcase-section">
        <div className="product-showcase-container">
          <div className="showcase-header">
            <h2 className="showcase-title">Products unavailable</h2>
            <p className="showcase-subtitle">{error.message}</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="product-showcase-section">
      <div className="product-showcase-container">
        {/* Header Section */}
        <div className="showcase-header">
          <h2 className="showcase-title">
            Corporate Gifts Online - For Client & Employee
          </h2>
          <p className="showcase-subtitle">
            Looking for unique and premium corporate gift hampers? Explore our top gifting options 
            for employees and clients at affordable prices across India. Choose from a wide range 
            of over 5,000 high-quality corporate gift products.
          </p>
        </div>

        {/* Product Grid - 4 columns */}
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              {/* Wishlist Heart */}
              <button
                className="wishlist-btn"
                onClick={() => toggleWishlist(product.id)}
                aria-label={isWishlisted(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                {isWishlisted(product.id) ? (
                  <HeartFill size={22} />
                ) : (
                  <Heart size={22} />
                )}
              </button>

              {/* Product Image */}
              <Link href={`/products/${product.id}`}>
                <div className="product-image-wrapper">
                  <img
                    src={product.images?.[0]?.imageUrl || '/placeholder-product.jpg'}
                    alt={product.title}
                    className="product-image"
                  />
                </div>
              </Link>

              {/* Product Info */}
              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-category">
                  {product.category?.name || 'Corporate Gifts'}
                </p>
                <div className="product-footer">
                  <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
                  <Link href={`/products/${product.id}`}>
                    <button className="view-details-btn">View Details</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="view-more-wrapper">
          <Link href="/products">
            <button className="view-more-btn">
              For More Products
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
