# ARGHYA Tailwind CSS v4 Debug & Configuration Guide

## ✅ Configuration Status

Your Tailwind CSS setup is now **FULLY CONFIGURED** for Next.js 14 with App Router. Here's what was fixed:

### Files Created/Updated:
1. ✅ `postcss.config.js` - **CREATED** (was missing - critical for v4)
2. ✅ `src/app/globals.css` - **UPDATED** (removed v3 syntax)
3. ✅ `src/app/layout.tsx` - **UPDATED** (simplified fonts, proper imports)
4. ✅ `src/app/page.tsx` - **UPDATED** (proper responsive containers)
5. ✅ `tailwind.config.js` - ✅ Already correct
6. ✅ `next.config.js` - ✅ Already correct

---

## 📋 What Each File Does

### **postcss.config.js** (NEW - CRITICAL)
```javascript
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```
**Why it matters:** Tailwind v4 requires this to process CSS layers. Without it, Tailwind won't work at all.

### **tailwind.config.js** (ALREADY GOOD)
- ✅ Content paths include all `.jsx`, `.tsx`, `.js` files
- ✅ Custom ARGHYA colors configured (brand, primary, secondary, accent, neutral)
- ✅ Custom fonts configured (Inter, Poppins)
- ✅ Brand gradients defined
- ✅ All color shades 50-900 included

### **src/app/globals.css** (KEY FILE)
- ✅ Imports Google Fonts (Inter, Poppins)
- ✅ Uses `@layer base` for CSS reset
- ✅ Uses `@layer components` for reusable classes (.btn-primary, .card-light, etc.)
- ✅ Uses `@layer utilities` for brand utilities
- ✅ CSS variables for non-Tailwind contexts
- ✅ Custom scrollbar and selection styling

### **src/app/layout.tsx** (ROOT LAYOUT)
- ✅ Imports globals.css first (critical!)
- ✅ Uses Tailwind classes on `<body>` (antialiased, font-sans, text colors)
- ✅ Simple font setup without unnecessary variables

### **src/app/page.tsx** (HOMEPAGE WITH CONTAINERS)
- ✅ Full-width sections with background colors
- ✅ Centered max-width containers (max-w-7xl)
- ✅ Responsive padding (px-4 sm:px-6 lg:px-8)
- ✅ Proper spacing between sections (py-12 sm:py-16 lg:py-20)
- ✅ Sticky header with navigation
- ✅ Brand gradients applied to promotional section

---

## 🎨 ARGHYA Brand Colors - How to Use

### **Primary Colors (Use these most)**
```tsx
// Orange (Main CTA, buttons, accents)
<button className="bg-primary-500 text-white">Click Me</button>
<button className="bg-brand-orange text-white">Or This</button>

// Purple (Secondary actions)
<button className="bg-secondary-500 text-white">Secondary</button>
<button className="bg-brand-purple text-white">Or This</button>

// Navy (Headers, text)
<h1 className="text-accent-900">Heading</h1>
<p className="text-accent-500">Body text</p>

// Cream (Backgrounds, cards)
<div className="bg-neutral-300">Card background</div>
<div className="bg-brand-cream">Or This</div>
```

### **Hover/Focus States**
```tsx
// All Tailwind hover states work automatically
<button className="bg-primary-500 hover:bg-primary-600">Hover me</button>
<button className="bg-brand-orange hover:opacity-90">Hover me</button>
```

### **Brand Gradients**
```tsx
<div className="bg-brand-gradient">Orange to Purple</div>
<div className="bg-light-gradient">White to Cream</div>
<h1 className="text-gradient">Gradient text</h1>
```

---

## 🚀 Quick Reference - Common Classes

### **Container & Layout**
```tsx
// Full width section with background
<section className="w-full bg-neutral-50 py-12">
  {/* Centered container with max-width */}
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    Content here
  </div>
</section>
```

### **Buttons**
```tsx
// Built-in classes (from globals.css)
<button className="btn-primary">Primary Button</button>
<button className="btn-secondary">Secondary Button</button>
<button className="btn-outline">Outline Button</button>

// Or use Tailwind utilities directly
<button className="bg-primary-500 text-white px-6 py-2 rounded hover:bg-primary-600">
  Tailwind Button
</button>
```

### **Cards**
```tsx
// Built-in classes
<div className="card-light">Light card</div>
<div className="card-cream">Cream card</div>
<div className="card-elevated">Elevated card</div>

// Or use Tailwind
<div className="bg-white rounded-lg shadow-lg p-6">
  Card content
</div>
```

### **Text Sizing & Colors**
```tsx
// Text colors
<h1 className="text-accent-900">Main heading</h1>
<p className="text-accent-500">Secondary text</p>
<p className="text-primary-500">Orange text</p>

// Text sizing (built-in Tailwind)
<h1 className="text-3xl font-bold">Large heading</h1>
<h2 className="text-2xl font-semibold">Medium heading</h2>
<p className="text-base">Normal text</p>
<p className="text-sm text-gray-600">Small text</p>
```

### **Spacing**
```tsx
// Padding
<div className="p-4">All sides</div>
<div className="px-6 py-4">Horizontal & vertical</div>

// Margin
<div className="mt-6 mb-4">Top & bottom</div>

// Gap (in flex/grid)
<div className="flex gap-4">Item 1</div>

// Responsive spacing
<div className="p-4 sm:p-6 lg:p-8">Mobile to desktop</div>
```

---

## 🔍 Step-by-Step Debug Checklist

Use this if styles still aren't showing after applying the fixes:

### **Step 1: Verify File Structure**
- [ ] `postcss.config.js` exists in project root
- [ ] `src/app/globals.css` exists and is imported in layout
- [ ] `tailwind.config.js` exists in project root
- [ ] `src/app/layout.tsx` imports `./globals.css`

### **Step 2: Check Next.js App Router Structure**
- [ ] Using `/src/app/` folder (NOT `/pages/`)
- [ ] Have `src/app/layout.tsx` as root layout
- [ ] Have `src/app/page.tsx` as home page
- [ ] Components in `src/components/`

### **Step 3: Verify Content Paths in tailwind.config.js**
```javascript
// These must match your file structure:
content: [
  './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  './src/app/**/*.{js,ts,jsx,tsx,mdx}',
],
```
- [ ] Content paths include your component folders
- [ ] File extensions match (.jsx, .tsx, etc.)

### **Step 4: Check globals.css Imports**
- [ ] `globals.css` is imported in `src/app/layout.tsx` as the first import
- [ ] No duplicate imports of globals.css
- [ ] No inline `<style>` tags overriding Tailwind

### **Step 5: Browser DevTools Debug**
1. Open DevTools (F12)
2. Right-click on unstyled element → "Inspect"
3. Check:
   - [ ] Element has expected Tailwind classes in HTML
   - [ ] Styles panel shows Tailwind CSS rules
   - [ ] No CSS errors in Console tab
   - [ ] Check if `display: contents` is hiding elements

### **Step 6: Check for Build/Caching Issues**
```powershell
# In terminal, run:
rm -r .next          # Delete Next.js cache
npm run dev          # Restart dev server
```

### **Step 7: Verify Component Rendering**
Test with a simple component:
```jsx
export default function TestComponent() {
  return (
    <div className="bg-brand-orange text-white p-6 rounded-lg">
      <h1 className="text-2xl font-bold">Tailwind is working!</h1>
    </div>
  );
}
```
- [ ] Component shows orange background
- [ ] Text is white and bold
- [ ] Has rounded corners and padding

### **Step 8: Check for CSS Specificity Issues**
- [ ] No inline styles overriding Tailwind (`style={{...}}`)
- [ ] No global CSS with `!important` breaking Tailwind
- [ ] Check browser DevTools for conflicting rules

### **Step 9: Verify @layer Syntax (Tailwind v4)**
- [ ] Using `@layer base {}` for resets
- [ ] Using `@layer components {}` for custom classes
- [ ] Using `@layer utilities {}` for utility classes
- [ ] NOT using old `@tailwind directives` (v3 syntax)

### **Step 10: NPM Dependencies**
```powershell
npm list tailwindcss @tailwindcss/postcss
```
Should show:
- [ ] `tailwindcss@4.x.x` or higher
- [ ] `@tailwindcss/postcss@4.x.x` or higher

---

## 🛠️ Common Issues & Solutions

### **Issue: Styles not appearing on any element**

**Solution:**
1. Check if `globals.css` is imported in `layout.tsx`
2. Run `rm -r .next && npm run dev` to clear cache
3. Check browser DevTools → Network tab → Look for Tailwind CSS in loaded stylesheets

### **Issue: Custom brand colors (bg-brand-orange) not working**

**Solution:**
1. Check `tailwind.config.js` has color defined:
```javascript
colors: {
  brand: {
    orange: '#F47D31',
  }
}
```
2. Check content paths include the file using the color
3. Restart dev server: `npm run dev`

### **Issue: Responsive classes not working (sm:, lg:, etc.)**

**Solution:**
1. Classes must be in order: `p-4 sm:p-6 lg:p-8`
2. Full width container must have correct breakpoint:
```jsx
<div className="px-4 sm:px-6 lg:px-8">
  Content
</div>
```
3. Mobile-first approach: Start with mobile (no prefix), then add sm:, lg:

### **Issue: Component not centering or has huge gaps**

**Solution - Use proper container structure:**
```jsx
// ❌ WRONG - No max-width
<section className="w-full">
  <YourComponent />
</section>

// ✅ CORRECT - Centered with max-width
<section className="w-full bg-white py-12">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <YourComponent />
  </div>
</section>
```

### **Issue: Font not applying (Inter, Poppins)**

**Solution:**
1. Check `globals.css` imports Google Fonts
2. Check `tailwind.config.js` has fontFamily configured
3. Check `<body>` in layout has `font-sans` class

### **Issue: Header/Navigation is too small**

**Solution:**
```jsx
// Add responsive sizing to header
<header className="py-4 sm:py-6 lg:py-8 px-4">
  <img src="logo.png" alt="Logo" className="h-12 sm:h-16" />
  <h1 className="text-2xl sm:text-3xl lg:text-4xl">Title</h1>
</header>
```

---

## 📱 Responsive Design Template

Here's the standard responsive pattern to use:

```jsx
'use client';

export default function Page() {
  return (
    <main className="w-full">
      {/* Section with full-width background */}
      <section className="w-full bg-neutral-50 py-12 sm:py-16 lg:py-20">
        {/* Centered container with max-width */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Grid layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              Card 1
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              Card 2
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              Card 3
            </div>
          </div>
          
        </div>
      </section>
    </main>
  );
}
```

---

## 🎯 Key Takeaways

1. **postcss.config.js** is REQUIRED for Tailwind v4 - without it, nothing works
2. **globals.css** uses @layer syntax (v4), not @tailwind directives (v3)
3. **Content paths** in tailwind.config.js must match your file structure
4. **Use mx-auto max-w-7xl** for centered containers in sections
5. **Use responsive padding** with `px-4 sm:px-6 lg:px-8`
6. **Mobile-first approach**: Start with mobile, then add `sm:`, `md:`, `lg:` prefixes
7. **Clear .next cache** if styles don't update: `rm -r .next && npm run dev`
8. **Custom colors** are available immediately if in tailwind.config.js

---

## 🚀 Next Steps

1. Save all files and let Next.js rebuild
2. Check `http://localhost:3000` - you should see styled homepage
3. Open DevTools → Elements tab → Verify Tailwind classes are applied
4. If issues persist, follow the Step-by-Step Debug Checklist above

Happy styling! 🎨
