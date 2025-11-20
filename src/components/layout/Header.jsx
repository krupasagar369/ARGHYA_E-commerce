'use client'
import { FaSearch, FaHeart, FaShoppingCart, FaUser } from 'react-icons/fa'
import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  return (
    <header className="header-wrapper">
      <div className="header-container">
        {/* Logo + Brand Section */}
        <Link href="/" className="brand-section">
          <Image
            src="https://ik.imagekit.io/iq6dnzo5f/logoag.jpg?updatedAt=1763318830599"
            alt="ARGHYA Logo"
            width={70}
            height={70}
            className="brand-logo"
            priority
          />
          <div className="brand-text">
            <h1 className="brand-name">ARGHYA</h1>
            <p className="brand-tagline">HONORING EVERY RELATIONSHIP</p>
          </div>
        </Link>

        {/* Search & Icons Section */}
        <div className="actions-section">
          {/* Search Bar */}
          <div className="search-container">
            <input
              type="text"
              placeholder="Search for gifts..."
              className="search-input"
              aria-label="Search for gifts"
            />
            <FaSearch className="search-icon" />
          </div>

          {/* Action Icons */}
          <div className="icon-group">
            <Link href="/wishlist" className="action-icon" aria-label="Wishlist">
              <FaHeart />
              <span className="icon-badge"></span>
            </Link>

            <Link href="/cart" className="action-icon" aria-label="Cart">
              <FaShoppingCart />
              <span className="icon-badge"></span>
            </Link>

            <Link href="/login" className="action-icon action-icon-user" aria-label="Login">
              <FaUser />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
