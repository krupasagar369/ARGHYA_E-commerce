# ARGHYA Tailwind CSS - Quick Reference & Common Fixes

## ⚡ Quick Fixes (Copy & Paste)

### **Fix 1: Missing Component Styling**
Replace broken component styling with this template:

```jsx
'use client'
import { useState } from 'react'

export default function MyComponent() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      {/* Centered container - key pattern! */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#0A1727] mb-8">
          Section Title
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Cards go here */}
        </div>

      </div>
    </section>
  )
}
```

---

### **Fix 2: Colors Not Showing**
Replace all color classes with bracket notation:

```jsx
// ❌ Old (broken)
<div className="bg-brand-navy text-brand-orange border-brand-purple">

// ✅ Fixed
<div className="bg-[#0A1727] text-[#F47D31] border-[#6F1F70]">
```

**Quick Color Codes to Copy:**
- Navy: `#0A1727` - Headings, dark text
- Orange: `#F47D31` - Primary buttons, accent
- Purple: `#6F1F70` - Secondary, hover states
- Cream: `#E7D9AE` - Light backgrounds
- Gold: `#EEBA67` - Highlights, premium feel

---

### **Fix 3: Mobile Layout Broken**
Replace fixed sizes with responsive ones:

```jsx
// ❌ Old (breaks on mobile)
<div className="px-8 py-4 text-lg h-14 w-96">
  Logo
</div>

// ✅ Fixed
<div className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4 text-sm sm:text-base lg:text-lg h-12 sm:h-14 w-auto">
  Logo
</div>
```

---

### **Fix 4: Button Styling**
Copy this exact button implementation:

```jsx
// Primary Orange Button
<button className="px-4 sm:px-6 py-2 sm:py-3 bg-[#F47D31] hover:bg-[#e06a1f] active:bg-[#c2410c] text-white font-semibold rounded-lg transition-colors duration-200">
  Click Me
</button>

// Secondary Purple Button
<button className="px-4 sm:px-6 py-2 sm:py-3 bg-[#6F1F70] hover:bg-[#7f2a7f] text-white font-semibold rounded-lg transition-colors duration-200">
  Click Me
</button>

// Outline Button
<button className="px-4 sm:px-6 py-2 sm:py-3 border-2 border-[#F47D31] text-[#F47D31] hover:bg-[#fff7ed] font-semibold rounded-lg transition-colors">
  Click Me
</button>
```

---

### **Fix 5: Card/Container Styling**
```jsx
// Basic Card
<div className="p-4 sm:p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
  Content
</div>

// Featured Card
<div className="p-4 sm:p-6 bg-[#0A1727] rounded-lg border border-[#6F1F70] shadow-lg">
  <h3 className="text-white font-bold mb-2">Title</h3>
  <p className="text-gray-300">Description</p>
</div>

// Cream Background Card
<div className="p-4 sm:p-6 bg-[#E7D9AE] rounded-lg border border-[#d4c6a0]">
  Content
</div>
```

---

### **Fix 6: Form Inputs**
```jsx
<div>
  <label className="block text-sm sm:text-base font-semibold text-[#0A1727] mb-2">
    Label
  </label>
  <input
    type="text"
    placeholder="Enter text..."
    className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-lg text-sm sm:text-base focus:outline-none focus:border-[#F47D31] focus:ring-2 focus:ring-[#F47D31]/20 transition"
  />
</div>
```

---

### **Fix 7: Full-Width Section Background**
```jsx
// Light background section
<section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-20">
  <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
    {/* Content */}
  </div>
</section>

// Dark background section
<section className="w-full bg-[#0A1727] py-12 sm:py-16 lg:py-20">
  <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
    {/* Content - use white text */}
  </div>
</section>

// Gradient background section
<section className="w-full bg-gradient-to-r from-[#F47D31] to-[#6F1F70] py-12 sm:py-16 lg:py-20">
  <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
    {/* Content - use white text */}
  </div>
</section>
```

---

### **Fix 8: Image/Logo Sizing**
```jsx
// Logo in header
<img
  src="/logo.png"
  alt="Logo"
  className="h-12 sm:h-14 w-auto object-contain"
/>

// Hero image
<img
  src="/hero.jpg"
  alt="Hero"
  className="w-full h-auto object-cover rounded-lg"
/>

// Product image
<img
  src="/product.jpg"
  alt="Product"
  className="w-full h-48 sm:h-56 object-cover rounded-lg"
/>
```

---

### **Fix 9: Navigation/Header**
```jsx
'use client'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <img src="/logo.png" alt="Logo" className="h-12 sm:h-14 w-auto" />
          
          {/* Nav Links - hide on mobile */}
          <nav className="hidden md:flex space-x-4 lg:space-x-8">
            <a href="#" className="text-sm lg:text-base hover:text-[#F47D31] transition-colors">
              About
            </a>
            <a href="#" className="text-sm lg:text-base hover:text-[#F47D31] transition-colors">
              Products
            </a>
            <a href="#" className="text-sm lg:text-base hover:text-[#F47D31] transition-colors">
              Contact
            </a>
          </nav>
          
          {/* Icons */}
          <div className="flex space-x-4">
            <button className="text-lg hover:text-[#F47D31] transition-colors">❤️</button>
            <button className="text-lg hover:text-[#F47D31] transition-colors">🛒</button>
            <button className="text-lg hover:text-[#6F1F70] transition-colors">👤</button>
          </div>
          
        </div>
      </div>
    </header>
  )
}
```

---

### **Fix 10: Grid Layout - Products/Cards**
```jsx
// 2-column grid that's responsive
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
  {products.map(p => (
    <div key={p.id} className="p-3 sm:p-4 bg-white rounded-lg border border-gray-200 hover:shadow-lg">
      <img src={p.image} alt={p.name} className="w-full h-48 sm:h-56 object-cover rounded-lg mb-3 sm:mb-4" />
      <h3 className="font-bold text-[#0A1727] text-sm sm:text-base mb-1">
        {p.name}
      </h3>
      <p className="text-[#F47D31] font-bold text-sm sm:text-base">
        ${p.price}
      </p>
    </div>
  ))}
</div>
```

---

## 🎨 Color Palette Quick Copy

```jsx
// ARGHYA Brand Colors - Paste into your components

const ARGHYA_COLORS = {
  navy: '#0A1727',           // Dark navy for text, headers
  orange: '#F47D31',         // Vibrant orange for CTAs
  purple: '#6F1F70',         // Deep purple for secondary
  cream: '#E7D9AE',          // Warm cream for backgrounds
  gold: '#EEBA67',           // Gold for highlights
  white: '#FFFFFF',
  lightGray: '#f5f5f4',
  mediumGray: '#d1d5db',
};

// Usage
<div className="bg-[#0A1727] text-[#F47D31]">
  Styled with brand colors
</div>
```

---

## 📐 Spacing & Sizing Reference

### **Padding (p-)/Margin (m-) Scale**
```
Base Spacing Unit = 4px

p-0   = 0px
p-1   = 4px
p-2   = 8px
p-3   = 12px
p-4   = 16px      ← Mobile baseline
p-6   = 24px      ← Tablet baseline
p-8   = 32px      ← Desktop baseline
p-12  = 48px
```

### **Recommended Section Padding**
```jsx
// Sections
className="py-12 sm:py-16 lg:py-20"
// = 48px on mobile, 64px on tablet, 80px on desktop

// Container padding
className="px-4 sm:px-6 lg:px-8"
// = 16px on mobile, 24px on tablet, 32px on desktop
```

### **Font Sizes**
```
text-xs  = 12px  (small labels, badges)
text-sm  = 14px  (descriptions, captions)
text-base= 16px  (body text)
text-lg  = 18px  (subheadings, intro text)
text-xl  = 20px  (headings, emphasize)
text-2xl = 24px  (h3 equivalent)
text-3xl = 30px  (h2 equivalent)
text-4xl = 36px  (h1 equivalent)
```

### **Width/Height Scale**
```
w-full = 100%
h-screen = 100vh (full height viewport)
max-w-7xl = 80rem = ~1280px (container max)
max-w-6xl = 72rem = ~1152px
max-w-5xl = 64rem = ~1024px
max-w-4xl = 56rem = ~896px
max-w-3xl = 48rem = ~768px
max-w-2xl = 42rem = ~672px
max-w-xl = 36rem = ~576px
```

---

## 🔄 Responsive Breakpoints

```jsx
className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl"
     ↓        ↓           ↓           ↓          ↓
   Mobile  640px+      768px+     1024px+    1280px+
```

**Common Patterns:**
- Mobile → Tablet: `p-4 sm:p-6`
- Mobile → Desktop: `p-4 lg:p-8`
- Mobile → Desktop (2 step): `p-4 sm:p-6 lg:p-8`

---

## 🎯 Before Asking for Help

1. **Clear .next folder**: `rm -r .next && npm run dev`
2. **Check spelling**: `brand-orange` not `brandOrange` or `brand_orange`
3. **Check breakpoints**: Mobile (base), then `sm:`, `md:`, `lg:`, `xl:`
4. **Check container**: All content inside `<div className="mx-auto px-4...">` ✅
5. **Check DevTools**: F12 → Elements → Check if styles are in CSS file

---

## 📞 File Reference

| Issue | File | Section |
|-------|------|---------|
| Colors not working | `TAILWIND_STYLING_GUIDE.md` | Colors section |
| Component looks broken | `COMPONENT_STYLING_EXAMPLES.jsx` | Examples |
| Debugging | `TAILWIND_DEBUGGING_CHECKLIST.md` | Full checklist |
| Config help | `tailwind.config.js` | In project root |
| Styles help | `src/app/globals.css` | CSS layer directives |

---

## ✨ One Last Thing

**The #1 Tailwind Issue**: Using undefined color names.

```jsx
// ❌ These DON'T exist in config → No styling
className="text-accent-400 bg-primary-200 border-secondary"

// ✅ Use bracket notation for values not in config
className="text-[#F47D31] bg-[#E7D9AE] border-[#6F1F70]"

// ✅ Or add them to tailwind.config.js first
colors: {
  'accent-400': '#fb923c',
  'primary-200': '#fed7aa',
}
```

If your styles look broken or missing → Check this first! 💡
