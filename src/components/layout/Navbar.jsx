'use client'
import { useState } from 'react'
import Link from 'next/link'
import { FaChevronDown } from 'react-icons/fa'

const menuData = [
  {
    label: 'PROMOTIONAL GIFTS',
    hasDropdown: true,
    categories: [
      {
        title: 'WORK & DESK ESSENTIALS',
        items: ['Desk Essentials', 'Journal', 'Pens', 'Stationery & Accessories']
      },
      {
        title: 'HOME & LIVING',
        items: ['Planters & Pots', 'Photo Frames', 'Lights & Lamps', 'Home & Decor', 'Fragrance']
      },
      {
        title: 'LIFESTYLE & ACCESSORIES',
        items: ['Travel', 'Keychains', 'Lifestyle']
      },
      {
        title: 'GOURMET & EDIBLE TREATS',
        items: ['Chocolates', 'Coffee & Tea Delights', 'Gourmet Snacks', 'Healthy Munchies', 'Nuts & Seeds']
      },
      {
        title: 'TECH & MORE',
        items: ['Drinkware', 'Electronic Gadgets', 'Eco-Friendly Gifts']
      }
    ]
  },
  {
    label: 'CORPORATE GIFTS',
    hasDropdown: true,
    categories: [
      {
        title: 'CORPORATE ESSENTIALS',
        items: ['Welcome Kit', 'Branded Gifts', 'Executive Gifts', 'Tech Gifts']
      },
      {
        title: 'OCCASION BASED',
        items: ['Festival Gifts', 'Anniversary Gifts', 'Retirement Gifts', 'Achievement Awards']
      },
      {
        title: 'ECO-FRIENDLY',
        items: ['Sustainable Gifts', 'Plantable Gifts', 'Bamboo Products', 'Recycled Items']
      }
    ]
  },
  { label: 'BULK GIFTING', href: '/bulk-gifting' },
  { label: 'CASE STUDIES', href: '/case-studies' },
  { label: 'BULK ENQUIRY', href: '/#contact' },
  { label: 'ABOUT US', href: '/about' },
]

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null)

  return (
    <nav className="navbar-wrapper">
      <div className="navbar-container">
        <ul className="navbar-menu">
          {menuData.map((item, index) => (
            <li 
              key={index}
              className="navbar-item"
              onMouseEnter={() => item.hasDropdown && setActiveDropdown(index)}
              onMouseLeave={() => item.hasDropdown && setActiveDropdown(null)}
            >
              {item.hasDropdown ? (
                <>
                  <button className="navbar-button">
                    {item.label}
                    <FaChevronDown className="dropdown-arrow" />
                  </button>
                  
                  {activeDropdown === index && (
                    <div className="mega-dropdown">
                      <div className="dropdown-grid">
                        {item.categories.map((category, catIndex) => (
                          <div key={catIndex} className="dropdown-column">
                            <h3 className="dropdown-title">{category.title}</h3>
                            <ul className="dropdown-list">
                              {category.items.map((subItem, subIndex) => (
                                <li key={subIndex}>
                                  <Link
                                    href={`/category/${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                                    className="dropdown-link"
                                  >
                                    {subItem}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <Link href={item.href} className="navbar-link">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
