# ✅ ARGHYA Frontend - Implementation Checklist & Code Samples

## 🎯 Implementation Checklist

### Configuration (Verify These Are Set)
- [x] `tailwind.config.js` exists with colors flattened (not nested)
- [x] `postcss.config.js` has @tailwindcss/postcss plugin
- [x] `src/app/globals.css` has @layer base, components, utilities
- [x] `src/app/layout.tsx` imports ./globals.css first
- [x] Content paths include App Router: `./src/app/**`
- [x] Brand colors defined in theme.extend.colors
- [x] Font families configured (Inter & Poppins)
- [x] Build passes: `npm run build` ✓

### Component Building (Follow These)
- [ ] Use responsive container pattern for ALL sections
- [ ] Use `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` for grids
- [ ] Use `flex-col sm:flex-row` for flex layouts on mobile
- [ ] Apply responsive text sizes: `text-lg sm:text-xl lg:text-2xl`
- [ ] Apply responsive padding: `p-4 sm:p-6 lg:p-8`
- [ ] Use navy `#0A1727` for headers and body text
- [ ] Use orange `#F47D31` for primary CTA buttons
- [ ] Use purple `#6F1F70` for secondary actions
- [ ] Use cream `#E7D9AE` for light backgrounds
- [ ] Use gold `#EEBA67` for badges/highlights
- [ ] Add hover states to interactive elements
- [ ] Add transition classes for smooth animations

### Testing (Verify These Work)
- [ ] `npm run dev` starts without errors
- [ ] Dev server runs on http://localhost:3000
- [ ] Browser shows all components with styling
- [ ] Responsive design works on mobile, tablet, desktop
- [ ] All 11 routes load correctly
- [ ] Hard refresh shows updated styles
- [ ] No console errors in DevTools
- [ ] Build passes: `npm run build` ✓

---

## 💻 Essential Code Snippets

### 1. Basic Section (Copy This Template)

```jsx
'use client';

export function MySection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1727] text-center mb-12">
          Section Title
        </h2>

        {/* Section Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Items go here */}
        </div>

      </div>
    </section>
  );
}
```

---

### 2. Responsive Grid (Most Used Pattern)

```jsx
{/* Mobile: 1 col, Tablet: 2 cols, Desktop: 3 cols */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
  {items.map((item) => (
    <div key={item.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
      {/* Card content */}
    </div>
  ))}
</div>
```

---

### 3. Button Styles

```jsx
{/* Primary Orange Button */}
<button className="px-6 py-3 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors">
  Click Me
</button>

{/* Secondary Purple Button */}
<button className="px-6 py-3 bg-[#6F1F70] hover:bg-[#5b1859] text-white font-semibold rounded-lg transition-colors">
  Secondary
</button>

{/* Outline Button */}
<button className="px-6 py-3 border-2 border-[#F47D31] text-[#F47D31] hover:bg-[#fff7ed] font-semibold rounded-lg transition-colors">
  Outline
</button>
```

---

### 4. Responsive Form

```jsx
<form className="space-y-6">
  {/* Full Width Field */}
  <div>
    <label className="block text-sm font-medium text-[#0A1727] mb-2">
      Full Name
    </label>
    <input
      type="text"
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
      placeholder="Enter your name"
    />
  </div>

  {/* Two Column Layout on Desktop */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
    <div>
      <label className="block text-sm font-medium text-[#0A1727] mb-2">
        Email
      </label>
      <input
        type="email"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-[#0A1727] mb-2">
        Phone
      </label>
      <input
        type="tel"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
      />
    </div>
  </div>

  {/* Submit Button */}
  <button type="submit" className="w-full px-6 py-3 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors">
    Submit
  </button>
</form>
```

---

### 5. Card Component

```jsx
<div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 overflow-hidden">
  
  {/* Image */}
  <div className="w-full h-48 sm:h-56 bg-gray-200 flex items-center justify-center">
    <img src="/image.jpg" alt="Product" className="w-full h-full object-cover" />
  </div>

  {/* Content */}
  <div className="p-4 sm:p-6">
    <h3 className="text-lg sm:text-xl font-semibold text-[#0A1727] mb-2">
      Card Title
    </h3>
    <p className="text-sm sm:text-base text-gray-600 mb-4">
      Description text goes here
    </p>
    <button className="w-full px-6 py-2 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors">
      Learn More
    </button>
  </div>

</div>
```

---

### 6. Hero Section with Gradient

```jsx
<section className="w-full bg-gradient-to-r from-[#F47D31] to-[#6F1F70] py-20 sm:py-28 lg:py-40 text-white">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    
    <div className="text-center">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
        Premium Gifts
      </h1>
      <p className="text-lg sm:text-xl mb-8 max-w-3xl mx-auto opacity-90">
        For every occasion and celebration
      </p>
      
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
```

---

### 7. Feature Cards

```jsx
<section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    
    <h2 className="text-3xl sm:text-4xl font-bold text-[#0A1727] text-center mb-12">
      Why Choose Us
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {features.map((feature) => (
        <div key={feature.id} className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
          
          <div className="text-5xl mb-4">{feature.icon}</div>
          
          <h3 className="text-xl font-semibold text-[#0A1727] mb-2">
            {feature.title}
          </h3>
          
          <p className="text-gray-600 text-sm sm:text-base">
            {feature.description}
          </p>

        </div>
      ))}
    </div>

  </div>
</section>
```

---

### 8. Testimonial Card

```jsx
<div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200">
  
  {/* Rating */}
  <div className="flex gap-1 mb-4">
    {[...Array(5)].map((_, i) => (
      <span key={i} className="text-[#EEBA67] text-lg">★</span>
    ))}
  </div>

  {/* Quote */}
  <p className="text-gray-700 italic mb-6">
    "{testimonial.text}"
  </p>

  {/* Author */}
  <div className="border-t border-gray-200 pt-4">
    <p className="font-semibold text-[#0A1727]">
      {testimonial.name}
    </p>
    <p className="text-sm text-gray-600">
      {testimonial.company}
    </p>
  </div>

</div>
```

---

### 9. Header/Navigation

```jsx
'use client';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <img src="/logo.png" alt="ARGHYA" className="h-10 sm:h-12 w-auto" />
          </div>

          {/* Search - Hidden on mobile */}
          <div className="hidden sm:flex flex-1 mx-6 lg:mx-8">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F47D31]"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">❤️</button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">🛒</button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">👤</button>
          </div>

        </div>
      </div>
    </header>
  );
}
```

---

### 10. Footer

```jsx
export function Footer() {
  return (
    <footer className="w-full bg-[#0A1727] text-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Column 1 */}
          <div>
            <h3 className="text-lg font-bold mb-4">About</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Our Story</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-bold mb-4">Legal</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white">Privacy</a></li>
              <li><a href="#" className="hover:text-white">Terms</a></li>
              <li><a href="#" className="hover:text-white">Cookies</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-lg font-bold mb-4">Social</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white">Facebook</a></li>
              <li><a href="#" className="hover:text-white">Instagram</a></li>
              <li><a href="#" className="hover:text-white">Twitter</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2025 ARGHYA. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
```

---

## 🎯 Usage Quick Reference

### Copy-Paste Process:
1. Copy one of the 10 code samples above
2. Paste into your component file
3. Replace placeholder text with real content
4. Adjust colors if needed (use brand colors)
5. Test in browser with `npm run dev`

### Common Replacements:
- Replace `text-[#0A1727]` with `text-[#YOUR_COLOR]` for custom text colors
- Replace `bg-[#F47D31]` with `bg-[#YOUR_COLOR]` for custom backgrounds
- Replace `{items.map(...)}` with your actual data
- Replace `{feature.icon}` with real icons from react-bootstrap-icons or similar

---

## ✅ Final Verification

Before deploying, ensure:

- [ ] All sections have responsive container pattern
- [ ] All buttons use brand orange (#F47D31)
- [ ] All headers use navy (#0A1727)
- [ ] All grids are responsive (grid-cols-1 sm:grid-cols-2 lg:grid-cols-3)
- [ ] All text is responsive (text-lg sm:text-xl lg:text-2xl)
- [ ] `npm run build` passes
- [ ] `npm run dev` runs without errors
- [ ] Browser shows all styling correctly
- [ ] Mobile, tablet, and desktop layouts work

---

**Everything you need is here. Start coding!** 🚀
