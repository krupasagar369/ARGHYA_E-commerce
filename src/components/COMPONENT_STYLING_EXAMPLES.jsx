// RESPONSIVE COMPONENT TEMPLATE WITH PROPER TAILWIND STYLING
// This file demonstrates best practices for styling with Tailwind v4 in Next.js 16 App Router

/**
 * KEY PRINCIPLES:
 * 1. Use bracket notation [#hexcode] for custom colors not in config
 * 2. Mobile-first: base classes apply to mobile, then sm: md: lg: lg: xl: for larger screens
 * 3. Full-width sections, centered containers inside
 * 4. Consistent spacing: py-12 sm:py-16 lg:py-20 for sections
 * 5. Use transition-colors/transition-all for smooth interactions
 */

// ============================================================================
// PATTERN 1: FULL-WIDTH SECTION WITH CENTERED CONTAINER
// ============================================================================

export function SectionWithCenteredContainer() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      {/* Centered container with max-width and responsive padding */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#0A1727] mb-6 sm:mb-8 lg:mb-12">
          Section Title
        </h2>
        
        <p className="text-base sm:text-lg text-gray-600 mb-8">
          Description text here
        </p>

      </div>
    </section>
  )
}

// ============================================================================
// PATTERN 2: RESPONSIVE GRID LAYOUT
// ============================================================================

export function ResponsiveGridCards() {
  const cards = [
    { title: "Card 1", desc: "Description" },
    { title: "Card 2", desc: "Description" },
    { title: "Card 3", desc: "Description" },
  ];

  return (
    <section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* 1 column on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {cards.map((card, i) => (
            <div
              key={i}
              className="p-4 sm:p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-lg sm:text-xl font-heading font-bold text-[#0A1727] mb-2">
                {card.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

// ============================================================================
// PATTERN 3: GRADIENT BACKGROUND SECTION
// ============================================================================

export function GradientPromotionalSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#F47D31] to-[#6F1F70] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-white mb-4 sm:mb-6">
            Special Promotion
          </h2>
          <p className="text-base sm:text-lg text-white/90 mb-8">
            Limited time offer
          </p>
          
          <button className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-[#F47D31] font-bold rounded-lg hover:bg-gray-100 transition-colors">
            Learn More
          </button>
        </div>

      </div>
    </section>
  )
}

// ============================================================================
// PATTERN 4: HEADER WITH RESPONSIVE FLEXBOX
// ============================================================================

export function ResponsiveHeader() {
  return (
    <header className="flex flex-col sm:flex-row justify-between items-center px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-white shadow-sm">
      
      {/* Logo */}
      <div className="flex-shrink-0 mb-3 sm:mb-0">
        <img
          src="/logo.png"
          alt="Logo"
          className="h-12 sm:h-14 w-auto object-contain"
        />
      </div>
      
      {/* Search - grows on larger screens */}
      <div className="relative w-full sm:flex-1 max-w-xs sm:max-w-md lg:max-w-lg mx-0 sm:mx-4 lg:mx-8 mb-3 sm:mb-0">
        <input
          type="text"
          placeholder="Search..."
          className="w-full border border-gray-300 rounded-full py-2 pl-4 pr-10 text-sm sm:text-base focus:outline-none focus:border-[#F47D31] focus:ring-2 focus:ring-[#F47D31]/20 transition"
        />
        <svg className="absolute top-1/2 right-3 transform -translate-y-1/2 w-5 h-5 text-[#F47D31]" />
      </div>
      
      {/* Icons - responsive sizing */}
      <div className="flex items-center space-x-4 sm:space-x-6">
        <button className="text-lg sm:text-xl hover:text-[#F47D31] transition-colors">
          ❤️
        </button>
        <button className="text-lg sm:text-xl hover:text-[#F47D31] transition-colors">
          🛒
        </button>
        <button className="text-lg sm:text-xl hover:text-[#6F1F70] transition-colors">
          👤
        </button>
      </div>

    </header>
  )
}

// ============================================================================
// PATTERN 5: BUTTONS - ALL VARIANTS
// ============================================================================

export function ButtonVariants() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center">
      
      {/* Primary Button */}
      <button className="px-4 sm:px-6 py-2 sm:py-3 bg-[#F47D31] hover:bg-[#e06a1f] active:bg-[#c2410c] text-white font-semibold rounded-lg transition-colors duration-200">
        Primary Action
      </button>
      
      {/* Secondary Button */}
      <button className="px-4 sm:px-6 py-2 sm:py-3 bg-[#6F1F70] hover:bg-[#7f2a7f] text-white font-semibold rounded-lg transition-colors duration-200">
        Secondary Action
      </button>
      
      {/* Outline Button */}
      <button className="px-4 sm:px-6 py-2 sm:py-3 border-2 border-[#F47D31] text-[#F47D31] hover:bg-[#fff7ed] font-semibold rounded-lg transition-colors duration-200">
        Outline Action
      </button>
      
      {/* Ghost Button */}
      <button className="px-4 sm:px-6 py-2 sm:py-3 text-[#0A1727] hover:bg-gray-100 font-semibold rounded-lg transition-colors duration-200">
        Ghost Action
      </button>

    </div>
  )
}

// ============================================================================
// PATTERN 6: INTERACTIVE CARD WITH HOVER EFFECTS
// ============================================================================

export function InteractiveCard() {
  return (
    <div className="w-full sm:w-96 bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#F47D31]/20 transition-all duration-300 cursor-pointer">
      
      {/* Image */}
      <div className="w-full h-48 sm:h-56 bg-gray-200 overflow-hidden">
        <img
          src="/product.jpg"
          alt="Product"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      {/* Content */}
      <div className="p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-heading font-bold text-[#0A1727] mb-2">
          Card Title
        </h3>
        <p className="text-sm sm:text-base text-gray-600 mb-4">
          Short description of the card content
        </p>
        <button className="w-full px-4 py-2 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors">
          Learn More
        </button>
      </div>

    </div>
  )
}

// ============================================================================
// PATTERN 7: FORM INPUTS - RESPONSIVE
// ============================================================================

export function ResponsiveForm() {
  return (
    <form className="space-y-4 sm:space-y-6 max-w-2xl">
      
      {/* Text Input */}
      <div>
        <label className="block text-sm sm:text-base font-semibold text-[#0A1727] mb-2">
          Name
        </label>
        <input
          type="text"
          placeholder="Enter your name"
          className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-lg text-sm sm:text-base focus:outline-none focus:border-[#F47D31] focus:ring-2 focus:ring-[#F47D31]/20 transition"
        />
      </div>
      
      {/* Email Input */}
      <div>
        <label className="block text-sm sm:text-base font-semibold text-[#0A1727] mb-2">
          Email
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-lg text-sm sm:text-base focus:outline-none focus:border-[#F47D31] focus:ring-2 focus:ring-[#F47D31]/20 transition"
        />
      </div>
      
      {/* Textarea */}
      <div>
        <label className="block text-sm sm:text-base font-semibold text-[#0A1727] mb-2">
          Message
        </label>
        <textarea
          rows={4}
          placeholder="Enter your message"
          className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-lg text-sm sm:text-base focus:outline-none focus:border-[#F47D31] focus:ring-2 focus:ring-[#F47D31]/20 transition resize-none"
        />
      </div>
      
      {/* Submit Button */}
      <button
        type="submit"
        className="w-full px-6 py-3 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-bold rounded-lg transition-colors"
      >
        Submit
      </button>

    </form>
  )
}

// ============================================================================
// PATTERN 8: DARK NAVY BACKGROUND WITH WHITE TEXT
// ============================================================================

export function DarkNavySection() {
  return (
    <section className="w-full bg-[#0A1727] text-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold mb-6 sm:mb-8">
          Dark Section
        </h2>
        
        <p className="text-base sm:text-lg text-gray-300 mb-8 max-w-3xl">
          This section has a dark navy background with white text for strong contrast and premium feel.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {[1, 2].map(i => (
            <div key={i} className="p-4 sm:p-6 border border-[#6F1F70]/30 rounded-lg bg-[#0A1727]/50">
              <h3 className="text-lg sm:text-xl font-bold mb-2 text-[#EEBA67]">
                Feature {i}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base">
                Description of this feature
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

// ============================================================================
// PATTERN 9: FEATURE CARDS WITH ICONS
// ============================================================================

export function FeatureCardsWithIcons() {
  const features = [
    { icon: "🎁", title: "Premium Gifts", desc: "Curated selection" },
    { icon: "🌱", title: "Eco-Friendly", desc: "Sustainable choices" },
    { icon: "🚚", title: "Fast Delivery", desc: "Within 48 hours" },
    { icon: "👥", title: "Corporate", desc: "Bulk & wholesale" },
  ];

  return (
    <section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-center text-[#0A1727] mb-12">
          Why Choose ARGHYA?
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="text-center p-4 sm:p-6 bg-white rounded-lg border border-gray-200 hover:border-[#F47D31] transition-colors"
            >
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">
                {f.icon}
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#0A1727] mb-1 sm:mb-2">
                {f.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

// ============================================================================
// PATTERN 10: FULL-PAGE LAYOUT TEMPLATE
// ============================================================================

export default function FullPageTemplate() {
  return (
    <div className="w-full min-h-screen bg-white">
      
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 max-w-7xl">
          <div className="flex justify-between items-center">
            <div className="font-bold text-xl">Logo</div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="hover:text-[#F47D31] transition-colors">About</a>
              <a href="#" className="hover:text-[#F47D31] transition-colors">Products</a>
              <a href="#" className="hover:text-[#F47D31] transition-colors">Contact</a>
            </nav>
          </div>
        </div>
      </header>
      
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-r from-[#F47D31] to-[#6F1F70] py-16 sm:py-24 lg:py-32">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4 sm:mb-6">
            Welcome to ARGHYA
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8">
            Premium gifts and corporate solutions
          </p>
          <button className="px-8 py-3 bg-white text-[#F47D31] font-bold rounded-lg hover:bg-gray-100 transition-colors">
            Get Started
          </button>
        </div>
      </section>
      
      {/* Features Section */}
      <FeatureCardsWithIcons />
      
      {/* Footer */}
      <footer className="w-full bg-[#0A1727] text-white py-12 sm:py-16">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <p className="text-center text-gray-400">
            © 2024 ARGHYA. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  )
}

/**
 * QUICK REFERENCE - Common Responsive Classes
 * 
 * Padding/Margin:
 * - Mobile: p-4 (16px)
 * - Tablet: sm:p-6 (24px)
 * - Desktop: lg:p-8 (32px)
 * 
 * Text Size:
 * - Mobile: text-sm (14px) or text-base (16px)
 * - Tablet: sm:text-base (16px)
 * - Desktop: lg:text-lg (18px)
 * 
 * Grid:
 * - Mobile: grid-cols-1
 * - Tablet: md:grid-cols-2
 * - Desktop: lg:grid-cols-3 or lg:grid-cols-4
 * 
 * Gap:
 * - Mobile: gap-4 (16px)
 * - Tablet: sm:gap-6 (24px)
 * - Desktop: lg:gap-8 (32px)
 * 
 * Flex Direction:
 * - Mobile: flex-col (stack vertically)
 * - Desktop: lg:flex-row (arrange horizontally)
 */
