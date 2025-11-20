# ARGHYA Tailwind CSS v4 Styling Guide

## ✅ What We Fixed

### 1. **Brand Color Configuration Issue**
**Problem:** Components used `bg-brand-navy`, `text-brand-orange`, etc., but Tailwind couldn't find these classes.
```js
// ❌ WRONG - Nested structure
brand: {
  navy: '#0A1727',
  orange: '#F47D31',
}
```

**Solution:** Flattened brand colors in `tailwind.config.js`:
```js
// ✅ CORRECT - Direct key-value pairs
'brand-navy': '#0A1727',
'brand-orange': '#F47D31',
'brand-purple': '#6F1F70',
'brand-cream': '#E7D9AE',
'brand-gold': '#EEBA67',
```

### 2. **Component Color Class Issue**
**Problem:** Components used non-existent Tailwind classes like `text-accent-200`.
```jsx
// ❌ WRONG
className="border border-accent-200 bg-neutral-50 text-brand-orange"
```

**Solution:** Updated to use direct hex values with bracket notation:
```jsx
// ✅ CORRECT
className="border border-gray-300 bg-white focus:border-[#F47D31] focus:ring-[#F47D31]/20"
```

### 3. **Missing Responsive Design**
**Problem:** No responsive padding/sizing, static layout broke on mobile.
```jsx
// ❌ WRONG
className="px-8 py-2 h-14"
```

**Solution:** Added responsive breakpoints:
```jsx
// ✅ CORRECT
className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4 h-12 sm:h-14"
```

## 📋 Tailwind CSS v4 Configuration Files

### **postcss.config.js** ✅
```js
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```
**Key Point:** This enables Tailwind v4 using PostCSS plugin (not v3 `@tailwind` directives).

### **tailwind.config.js** ✅
```js
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Flattened brand colors
        'brand-navy': '#0A1727',
        'brand-orange': '#F47D31',
        'brand-purple': '#6F1F70',
        'brand-cream': '#E7D9AE',
        'brand-gold': '#EEBA67',
        
        // Palette variations
        primary: { 50: '#fff7ed', 500: '#F47D31', 900: '#7c2d12' },
        secondary: { 50: '#faf5ff', 500: '#6F1F70', 900: '#2e0b2b' },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
    },
  },
}
```
**Key Points:**
- ✅ Uses `extend` to add custom colors without overriding defaults
- ✅ Flattened structure for brand colors (`'brand-navy'` not nested `brand.navy`)
- ✅ `content` paths cover App Router structure (`src/app/**`)
- ✅ Custom font families for consistency

### **globals.css** ✅
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');

@layer base {
  * { box-sizing: border-box; padding: 0; margin: 0; }
  body { font-family: 'Inter', sans-serif; color: #0A1727; }
  h1, h2, h3 { font-family: 'Poppins', sans-serif; }
}

@layer components {
  .btn-primary { /* Button styles */ }
  .card-light { /* Card styles */ }
  .input-primary { /* Input styles */ }
}

@layer utilities {
  .text-balance { text-wrap: balance; }
  .bg-brand-gradient { background: linear-gradient(135deg, #F47D31 0%, #6F1F70 100%); }
}
```
**Key Points:**
- ✅ Imports Google Fonts first
- ✅ Uses `@layer` (Tailwind v4 syntax)
- ✅ CSS Variables available for non-Tailwind contexts

### **layout.tsx** ✅
```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARGHYA - Premium Gifts & Corporate Solutions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased font-sans bg-white text-accent-900">
        {children}
      </body>
    </html>
  );
}
```
**Key Points:**
- ✅ Imports `globals.css` FIRST
- ✅ Sets default body classes with Tailwind utilities
- ✅ Uses `antialiased` for smooth font rendering

## 🎨 Common Tailwind Utilities Reference

### **Colors - Use Bracket Notation for Custom Values**
```jsx
// ✅ Using config colors (auto-complete works)
className="bg-brand-orange text-brand-navy"

// ✅ Using bracket notation for custom hex values
className="bg-[#F47D31] text-[#0A1727]"

// ✅ Using opacity
className="bg-[#F47D31]/20 hover:bg-[#F47D31]/40"

// ❌ DON'T use undefined color names
className="bg-brand-gold-500"  // undefined!
```

### **Spacing - Mobile First Responsive**
```jsx
// ✅ Mobile first (base), then larger screens
className="px-4 sm:px-6 md:px-8 lg:px-10"
className="py-2 sm:py-3 md:py-4 lg:py-6"

// ❌ DON'T use fixed sizing on mobile
className="px-8 py-4"  // too cramped on small screens!
```

### **Typography - Font Families**
```jsx
// ✅ From config
className="font-sans"         // Inter
className="font-heading"      // Poppins (headings)
className="font-sans font-bold text-lg sm:text-xl"

// ❌ DON'T
className="font-mono"  // not configured
```

### **Layout - Container & Max Width**
```jsx
// ✅ Centered container with padding
<div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
  {content}
</div>

// ✅ Full width section with centered inner content
<section className="w-full bg-white py-12">
  <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
    {content}
  </div>
</section>

// ✅ Sticky header
<div className="sticky top-0 z-50 w-full bg-white">
  {header}
</div>
```

### **Interactive States**
```jsx
// ✅ Hover, focus, active states
className="bg-white hover:bg-gray-50 active:bg-gray-100 transition-colors"
className="border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#F47D31]/20"
className="text-gray-500 hover:text-[#F47D31] transition-colors duration-300"
```

## 🔧 Debugging Tailwind CSS Build Errors

### **Checklist: Styles Not Showing?**

#### ✅ Step 1: Verify Tailwind Installation
```bash
# Check if @tailwindcss/postcss is installed
npm list @tailwindcss/postcss

# Should show: @tailwindcss/postcss@4.0.0 or similar
```

#### ✅ Step 2: Check postcss.config.js
```js
// ✅ CORRECT
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}

// ❌ WRONG (v3 syntax)
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

#### ✅ Step 3: Verify globals.css Import
```tsx
// In src/app/layout.tsx - MUST be imported
import "./globals.css";  // ✅ This loads Tailwind

// ✅ globals.css should exist with Tailwind directives
// (handled by @tailwindcss/postcss, no need for @tailwind directives)
```

#### ✅ Step 4: Check tailwind.config.js Content Paths
```js
content: [
  './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  './src/app/**/*.{js,ts,jsx,tsx,mdx}',  // ✅ App Router
],
```
- Add your component directories to `content`
- Without this, Tailwind won't scan for class names!

#### ✅ Step 5: Check for Undefined Classes
**Problem:** Using classes that don't exist in config.
```jsx
// ❌ WRONG - 'accent-200' not in config
className="border-accent-200"

// ✅ CORRECT - use actual hex values
className="border-[#cbd5e1]"
```

**How to debug:**
1. Check browser DevTools → Elements tab
2. Look for `<style data-tailwind>` tag
3. Search for your class name in the CSS
4. If not found, class name doesn't match config

#### ✅ Step 6: Verify Component Uses Client Syntax
```jsx
// ✅ For interactive components
'use client'
import { useState } from 'react'

export default function Component() { }

// ✅ For server-side only (no hooks)
export default function Component() { }
```

#### ✅ Step 7: Check Browser Cache
```bash
# Hard refresh in browser: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)

# Or clear Next.js build cache:
rm -r .next
npm run dev
```

#### ✅ Step 8: Check Dev Server Terminal
Look for CSS compilation errors:
```bash
# Watch for messages like:
# "Error: Cannot find module '@tailwindcss/postcss'"
# "Failed to compile custom CSS"
```

## 📝 Component Template - Best Practices

### **Responsive Layout Pattern**
```jsx
'use client'

export default function MyComponent() {
  return (
    // Full width section with background
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      {/* Centered container with padding */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Cards */}
          <div className="p-4 sm:p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
            <h3 className="font-heading font-bold text-lg sm:text-xl mb-2">Title</h3>
            <p className="text-sm sm:text-base text-gray-600">Description</p>
          </div>
        </div>
        
      </div>
    </section>
  )
}
```

### **Button Patterns**
```jsx
// Primary action
<button className="px-4 sm:px-6 py-2 sm:py-3 bg-[#F47D31] hover:bg-[#e06a1f] text-white font-semibold rounded-lg transition-colors">
  Action
</button>

// Secondary action
<button className="px-4 sm:px-6 py-2 sm:py-3 bg-[#6F1F70] hover:bg-[#7f2a7f] text-white font-semibold rounded-lg transition-colors">
  Action
</button>

// Outline
<button className="px-4 sm:px-6 py-2 sm:py-3 border-2 border-[#F47D31] text-[#F47D31] hover:bg-[#fff7ed] font-semibold rounded-lg transition-colors">
  Action
</button>
```

## 🚀 Performance Tips

1. **Use Bracket Notation Sparingly**
   ```jsx
   // ✅ Good - auto-complete works, file size smaller
   className="bg-brand-orange hover:text-brand-navy"
   
   // ⚠️ Still works but prevents purging arbitrary values
   className="bg-[#F47D31] text--[#0A1727]"
   ```

2. **Reuse Component Classes**
   ```jsx
   // globals.css
   @layer components {
     .btn-primary {
       @apply px-6 py-3 bg-brand-orange hover:bg-brand-gold text-white font-semibold rounded-lg transition-colors;
     }
   }
   
   // Then use everywhere
   <button className="btn-primary">Click me</button>
   ```

3. **Lazy Load Tailwind CSS**
   - Tailwind automatically purges unused classes in production
   - Keep `content` paths accurate to avoid bloat

## 🎯 ARGHYA Brand Color Quick Reference

| Token | Hex | Usage |
|-------|-----|-------|
| `brand-navy` | #0A1727 | Headers, text, dark backgrounds |
| `brand-orange` | #F47D31 | Primary CTAs, buttons, accent |
| `brand-purple` | #6F1F70 | Secondary actions, hover states |
| `brand-cream` | #E7D9AE | Light backgrounds, cards |
| `brand-gold` | #EEBA67 | Highlights, badges, premium feel |

**Usage Examples:**
```jsx
// Navy text
<h1 className="text-[#0A1727]">Title</h1>

// Orange button
<button className="bg-[#F47D31] hover:bg-[#e06a1f]">Enquire</button>

// Gradient background
<div className="bg-gradient-to-r from-[#F47D31] to-[#6F1F70]">Premium</div>

// Cream card
<div className="bg-[#E7D9AE] p-6 rounded-lg">Featured</div>
```

## 📚 Useful Links

- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Tailwind CSS v4 Migration Guide](https://tailwindcss.com/docs/upgrade-guide)
- [Next.js App Router Guide](https://nextjs.org/docs/app)
- [Responsive Design in Tailwind](https://tailwindcss.com/docs/responsive-design)

## ✨ Summary

Your ARGHYA app now has:
- ✅ Proper Tailwind v4 configuration
- ✅ Flattened brand colors that work with Tailwind
- ✅ Responsive layout patterns across all pages
- ✅ Proper color utility usage with bracket notation
- ✅ Full-width sections with centered containers
- ✅ Mobile-first responsive design
