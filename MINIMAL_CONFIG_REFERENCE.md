# ARGHYA Frontend - Minimal Working Config Reference

## All You Need to Know (One Page)

---

## File 1: tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',  // ← REQUIRED for App Router
  ],
  theme: {
    extend: {
      colors: {
        'brand-navy': '#0A1727',
        'brand-orange': '#F47D31',
        'brand-purple': '#6F1F70',
        'brand-cream': '#E7D9AE',
        'brand-gold': '#EEBA67',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

---

## File 2: postcss.config.js

```javascript
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},  // ← For Tailwind v4
  },
}
```

---

## File 3: src/app/globals.css

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');

@layer base {
  * {
    @apply box-border;
  }
  
  body {
    @apply bg-white text-[#0A1727] font-sans;
  }
  
  h1, h2, h3, h4, h5, h6 {
    @apply font-heading font-bold;
  }
}

@layer components {
  .btn-primary {
    @apply px-6 py-3 bg-[#F47D31] text-white font-bold rounded hover:bg-[#e06a1f] transition;
  }
  
  .btn-secondary {
    @apply px-6 py-3 bg-[#6F1F70] text-white font-bold rounded hover:bg-[#5f1860] transition;
  }
  
  .card {
    @apply bg-white rounded-lg shadow-md hover:shadow-lg transition p-6;
  }
}

@layer utilities {
  .text-gradient {
    @apply bg-gradient-to-r from-[#F47D31] to-[#6F1F70] bg-clip-text text-transparent;
  }
}
```

---

## File 4: src/app/layout.tsx

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARGHYA",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
```

---

## File 5: src/app/page.tsx (Example)

```tsx
'use client';

export default function Home() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-[#0A1727] mb-6">
          Welcome to ARGHYA
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Premium gifts and corporate solutions
        </p>
        <button className="btn-primary">
          Get Started
        </button>
      </div>
    </section>
  );
}
```

---

## 🚨 Most Common Mistakes (Don't Do These!)

### ❌ Mistake 1: Missing content paths

```javascript
// WRONG - will not generate CSS for /app files
content: [
  './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  // Missing './src/app/**/*.{js,ts,jsx,tsx,mdx}'
]

// ✅ CORRECT
content: [
  './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  './src/app/**/*.{js,ts,jsx,tsx,mdx}',  // ← ADD THIS
]
```

### ❌ Mistake 2: Using old @tailwind syntax

```css
/* WRONG - v3 style doesn't work in v4 */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ✅ CORRECT - v4 style */
@layer base {
  /* styles */
}

@layer components {
  /* classes */
}

@layer utilities {
  /* utilities */
}
```

### ❌ Mistake 3: No CSS import in layout

```tsx
// WRONG - CSS not imported
export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>
}

// ✅ CORRECT - CSS imported
import "./globals.css";

export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>
}
```

### ❌ Mistake 4: Wrong PostCSS plugin

```javascript
// WRONG - v3 style
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

// ✅ CORRECT - v4 style
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

### ❌ Mistake 5: Nesting colors in config

```javascript
// WRONG - nested colors
colors: {
  brand: {
    navy: '#0A1727',      // ← Won't work with Tailwind utilities
    orange: '#F47D31',
  }
}

// ✅ CORRECT - flattened colors
colors: {
  'brand-navy': '#0A1727',    // ← Can use bg-brand-navy
  'brand-orange': '#F47D31',  // ← Can use bg-brand-orange
}
```

---

## ⚡ Quick Fixes (Try These When Styles Don't Work)

### Fix 1: Clear cache and restart

```powershell
Remove-Item ".next" -Recurse -Force
npm run dev
```

### Fix 2: Hard refresh browser

```
Windows/Linux: Ctrl+Shift+R
Mac: Cmd+Shift+R
```

### Fix 3: Check CSS is being generated

```powershell
Get-ChildItem ".next/static" -Recurse -Filter "*.css"
# Should list CSS files with 20KB+ size
```

### Fix 4: Reinstall dependencies

```powershell
npm ci  # Clean install (uses package-lock.json)
npm run dev
```

### Fix 5: Verify import path

In `src/app/layout.tsx`:
```tsx
import "./globals.css";  // ← Must be relative path
// Not: import "./app/globals.css"
// Not: import "src/app/globals.css"
```

---

## 📱 ARGHYA Brand Color Usage

### In Tailwind Classes

```jsx
// Using hex colors directly
<div className="bg-[#F47D31]">Orange</div>

// Using custom brand classes
<div className="bg-brand-orange">Orange</div>

// Mix and match
<h1 className="text-brand-navy text-3xl font-bold">Title</h1>
<p className="text-gray-600">Subtitle</p>
<button className="bg-brand-orange text-white px-6 py-3 rounded">CTA</button>
```

### Color Reference

| Name | Hex | Usage | Tailwind |
|------|-----|-------|----------|
| Navy | #0A1727 | Headers, text | `text-[#0A1727]` or `text-brand-navy` |
| Orange | #F47D31 | Buttons, accent | `bg-[#F47D31]` or `bg-brand-orange` |
| Purple | #6F1F70 | Secondary | `bg-[#6F1F70]` or `bg-brand-purple` |
| Cream | #E7D9AE | Backgrounds | `bg-[#E7D9AE]` or `bg-brand-cream` |
| Gold | #EEBA67 | Highlights | `text-[#EEBA67]` or `text-brand-gold` |

---

## 🧪 Test Your Setup

### Visit Test Page

```
URL: http://localhost:3000/test
```

This page at `src/app/test/page.tsx` has:
- ✓ All brand colors visible
- ✓ Responsive grid
- ✓ Button styles
- ✓ Typography test

### Expected Results

- [x] Red background behind white box
- [x] Blue heading text
- [x] Green, blue, yellow test boxes
- [x] 4 brand color boxes (orange, navy, purple, cream)
- [x] 3 responsive boxes (1 col on mobile, 2 on tablet, 3 on desktop)
- [x] Buttons with hover effects
- [x] No console errors (F12 → Console)

If all show correctly: **Tailwind CSS is working! ✅**

---

## 🔍 Debug Commands (Copy-Paste Ready)

```powershell
# Check dev server status
Get-Process node -ErrorAction SilentlyContinue

# Kill all Node processes
Get-Process node | Stop-Process -Force

# Clear Next.js cache
Remove-Item ".next" -Recurse -Force

# Clear node_modules
Remove-Item "node_modules" -Recurse -Force

# Fresh install
npm ci

# Check if port 3000 is in use
Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue

# Check installed versions
npm list tailwindcss
npm list @tailwindcss/postcss
npm list next

# Start dev server
npm run dev

# Build for production
npm run build

# Start production build locally
npm start
```

---

## 📋 Before Asking for Help

Check these first:

- [ ] Ran `npm install` recently?
- [ ] All config files updated (tailwind.config.js, postcss.config.js)?
- [ ] CSS imported in layout.tsx?
- [ ] Terminal shows "Ready in X.Xs" (not error)?
- [ ] Can access http://localhost:3000 ?
- [ ] Test page works at http://localhost:3000/test ?
- [ ] Browser console shows no errors (F12)?
- [ ] No red text in terminal output?

---

**Last Updated:** November 15, 2025
**Version:** Tailwind CSS v4 + Next.js 16 (App Router)
**Status:** ✅ Production Ready
