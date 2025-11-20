# Next.js 14+ App Router - Responsive Layout Code Samples

## 🎯 Homepage with All Components (Complete Example)

```jsx
// src/app/page.tsx
import TopbarSlider from '@/components/layout/TopbarSlider';
import Header from '@/components/layout/Header';
import Navbar from '@/components/layout/Navbar';
import CarouselSection from '@/components/home/CarouselSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import ProductShowcaseSection from '@/components/home/ProductShowcaseSection';
import OccasionsSection from '@/components/home/OccasionsSection';
import PromotionalSection from '@/components/home/PromotionalSection';
import ContactSection from '@/components/home/ContactSection';
import FAQSection from '@/components/home/FAQSection';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main>
      <TopbarSlider />
      <Header />
      <Navbar />
      <CarouselSection />
      <FeaturesSection />
      <ProductShowcaseSection />
      <OccasionsSection />
      <PromotionalSection />
      <ContactSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
```

---

## 📐 Pattern 1: Full-Width Section with Centered Content

**Use this for hero sections, feature sections, any major content block:**

```jsx
export function HeroSection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      {/* Container: centered, max-width, responsive padding */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Content */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1727] text-center mb-12">
          Premium Gifts for Every Occasion
        </h2>
        
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-8">
          Discover our exclusive collection of personalized and corporate gifts
        </p>

        {/* CTA Button */}
        <div className="flex justify-center">
          <button className="px-8 py-3 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors">
            Shop Now
          </button>
        </div>

      </div>
    </section>
  );
}
```

### Spacing Breakdown:
- **Vertical padding:** `py-12` (mobile) → `sm:py-16` (tablet) → `lg:py-20` (desktop)
  - Mobile: 48px (12 × 4px)
  - Tablet: 64px (16 × 4px)
  - Desktop: 80px (20 × 4px)

- **Horizontal padding:** `px-4` (mobile) → `sm:px-6` (tablet) → `lg:px-8` (desktop)
  - Mobile: 16px
  - Tablet: 24px
  - Desktop: 32px

---

## 📐 Pattern 2: Responsive Grid Layout (Mobile → Tablet → Desktop)

**1 Column → 2 Columns → 3 Columns:**

```jsx
export function ProductGrid() {
  const products = [
    { id: 1, name: 'Product 1', image: '/img1.jpg' },
    { id: 2, name: 'Product 2', image: '/img2.jpg' },
    { id: 3, name: 'Product 3', image: '/img3.jpg' },
    { id: 4, name: 'Product 4', image: '/img4.jpg' },
    { id: 5, name: 'Product 5', image: '/img5.jpg' },
    { id: 6, name: 'Product 6', image: '/img6.jpg' },
  ];

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1727] text-center mb-4">
          Our Products
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Browse our curated collection
        </p>

        {/* Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
              
              {/* Product Image */}
              <div className="w-full h-48 sm:h-56 bg-gray-200 flex items-center justify-center">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>

              {/* Product Info */}
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-[#0A1727] mb-2">
                  {product.name}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  Beautiful description goes here
                </p>
                <button className="w-full px-6 py-3 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors">
                  View Details
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
```

### Grid Breakdown:
- **Mobile:** `grid-cols-1` (1 column, stacked)
- **Tablet:** `sm:grid-cols-2` (2 columns side-by-side)
- **Desktop:** `lg:grid-cols-3` (3 columns)
- **Gaps:** `gap-6` (24px) → `sm:gap-8` (32px) → `lg:gap-10` (40px)

---

## 📐 Pattern 3: Header/Navigation Layout (Flexbox)

**Logo + Search + Icons in row on desktop, flexible on mobile:**

```jsx
'use client';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header content - flex with responsive direction */}
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <img src="/logo.png" alt="ARGHYA" className="h-10 sm:h-12 w-auto" />
          </div>

          {/* Search Bar - hidden on mobile, visible on tablet+ */}
          <div className="hidden sm:flex flex-1 mx-6 lg:mx-8">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
            />
          </div>

          {/* Icons - flex with responsive spacing */}
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              ❤️ Wishlist
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              🛒 Cart
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              👤 Account
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
```

### Flexbox Breakdown:
- `flex items-center justify-between` - Horizontal layout, space between
- `hidden sm:flex` - Hidden on mobile, visible on tablet+
- `gap-2 sm:gap-4 lg:gap-6` - Responsive spacing: 8px → 16px → 24px
- `h-16 sm:h-20` - Responsive height: 64px (mobile) → 80px (tablet+)

---

## 📐 Pattern 4: Feature Cards Layout

**3 equal-width cards with icons and text:**

```jsx
export function Features() {
  const features = [
    {
      icon: '✨',
      title: 'Premium Quality',
      description: 'Highest quality products curated for excellence',
    },
    {
      icon: '🚀',
      title: 'Fast Delivery',
      description: 'Quick and reliable shipping worldwide',
    },
    {
      icon: '💬',
      title: '24/7 Support',
      description: 'Always here to help you succeed',
    },
  ];

  return (
    <section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - centered, with max-width */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1727] mb-4">
            Why Choose Us
          </h2>
          <p className="text-gray-600">
            Experience the difference with our premium services
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              
              {/* Icon */}
              <div className="text-5xl mb-4">{feature.icon}</div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-[#0A1727] mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm sm:text-base">
                {feature.description}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
```

---

## 📐 Pattern 5: Form Layout (Full-Width Input Stack)

```jsx
export function ContactForm() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <h2 className="text-3xl font-bold text-[#0A1727] text-center mb-8">
          Get in Touch
        </h2>

        {/* Form - stacked inputs */}
        <form className="space-y-6">
          
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-[#0A1727] mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
            />
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-[#0A1727] mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
            />
          </div>

          {/* Two-Column Layout on Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            
            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-[#0A1727] mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Your phone"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
              />
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm font-medium text-[#0A1727] mb-2">
                Company
              </label>
              <input
                type="text"
                placeholder="Your company"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
              />
            </div>

          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-[#0A1727] mb-2">
              Message
            </label>
            <textarea
              rows={5}
              placeholder="Your message"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31] resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full px-6 py-3 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors"
          >
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}
```

---

## 📐 Pattern 6: Card with Image and Text Overlay

```jsx
export function TestimonialCard() {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      
      {/* Image */}
      <div className="w-full h-48 sm:h-56 bg-gray-200 flex items-center justify-center">
        <img src="/testimonial.jpg" alt="Customer" className="w-full h-full object-cover" />
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6">
        
        {/* Rating */}
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-[#EEBA67]">★</span>
          ))}
        </div>

        {/* Quote */}
        <p className="text-gray-700 italic mb-6">
          "ARGHYA transformed our corporate gifting strategy. Excellent quality!"
        </p>

        {/* Author */}
        <div className="border-t border-gray-200 pt-4">
          <p className="font-semibold text-[#0A1727]">Rajesh Kumar</p>
          <p className="text-sm text-gray-600">Tech Startup CEO</p>
        </div>

      </div>

    </div>
  );
}
```

---

## 📐 Pattern 7: Hero Section with Gradient Background

```jsx
export function HeroGradient() {
  return (
    <section className="w-full bg-gradient-to-r from-[#F47D31] to-[#6F1F70] py-20 sm:py-28 lg:py-40 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Center Content */}
        <div className="text-center">
          
          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Premium Gifts for Every Occasion
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Discover our exclusive collection of personalized and corporate gifts
          </p>

          {/* CTA Buttons - Stack on mobile, row on desktop */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            
            <button className="px-8 py-3 bg-white text-[#F47D31] hover:bg-gray-100 font-semibold rounded-lg transition-colors">
              Shop Now
            </button>

            <button className="px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-[#F47D31] font-semibold rounded-lg transition-colors">
              Learn More
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
```

---

## 🎨 Color & Spacing Quick Reference

### Text Sizes (Responsive)
```jsx
// Small
<p className="text-sm sm:text-base lg:text-lg">Text</p>

// Medium
<h3 className="text-lg sm:text-xl lg:text-2xl">Heading</h3>

// Large
<h2 className="text-2xl sm:text-3xl lg:text-4xl">Main Heading</h2>

// Extra Large
<h1 className="text-4xl sm:text-5xl lg:text-6xl">Hero Title</h1>
```

### Spacing Values
```
p-2  = 8px    (0.5rem)
p-4  = 16px   (1rem)
p-6  = 24px   (1.5rem)
p-8  = 32px   (2rem)
p-12 = 48px   (3rem)

gap-4 = 16px
gap-6 = 24px
gap-8 = 32px
```

### Responsive Breakpoints
```
Default     = Mobile (0px)
sm:         = Tablet (640px)
md:         = Medium (768px)
lg:         = Desktop (1024px)
xl:         = Large (1280px)
2xl:        = Extra Large (1536px)
```

---

## ✅ Usage Checklist

- [ ] All sections wrapped in `<section>`
- [ ] All sections use `w-full bg-X py-12 sm:py-16 lg:py-20`
- [ ] All content in `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`
- [ ] Grids use `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
- [ ] Buttons use `px-6 py-3 bg-[#color] hover:bg-[#darker]`
- [ ] Inputs use `w-full px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-[#F47D31]`
- [ ] Text responsive: `text-lg sm:text-xl lg:text-2xl`
- [ ] Images have height classes: `h-48 sm:h-56`
- [ ] Gaps responsive: `gap-4 sm:gap-6 lg:gap-8`

---

## 🚀 Ready to Use!

Copy any pattern above into your components and customize content. All patterns are:
- ✅ Mobile-first responsive
- ✅ Using ARGHYA brand colors
- ✅ Properly structured with containers
- ✅ Accessible and semantic
- ✅ Production-ready
