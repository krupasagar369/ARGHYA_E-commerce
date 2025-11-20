# ARGHYA Tailwind CSS - Complete Debugging Checklist

## 🔍 Quick Self-Diagnostic (Start Here)

### **Issue: Styles are missing or very broken**
- [ ] Dev server running? `npm run dev`
- [ ] Check if `.next/` folder exists? If not, run `npm run dev`
- [ ] Hard refresh browser? (`Ctrl+Shift+R` or `Cmd+Shift+R`)
- [ ] Check terminal for CSS compilation errors?

### **Issue: Some colors work, others don't**
- [ ] Are colors defined in `tailwind.config.js`?
- [ ] Check spelling: `brand-orange` not `brandOrange` or `brand_orange`
- [ ] Using bracket notation `bg-[#F47D31]` for custom values?

### **Issue: Responsive classes not working**
- [ ] Component has breakpoint class? `sm:` `md:` `lg:` `xl:`
- [ ] Browser window actually large enough? Check window width
- [ ] Tailwind config has `content` paths for your files?

---

## 📋 Step-by-Step Debugging Checklist

### **Phase 1: Installation & Environment (5 mins)**

#### [ ] Tailwind CSS v4 Installed
```bash
npm list @tailwindcss/postcss
# Should show: @tailwindcss/postcss@4.0.0 or higher

# If not installed:
npm install -D @tailwindcss/postcss postcss
```

#### [ ] PostCSS Configured
**File: `postcss.config.js`**
```js
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```
✅ MUST exist and MUST have this exact content for v4

#### [ ] Tailwind Config Exists
**File: `tailwind.config.js`**
```js
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',  // ✅ IMPORTANT for App Router
  ],
  theme: { extend: { /* colors, fonts, etc */ } },
}
```
✅ `content` paths MUST be correct (no styles if paths wrong!)

#### [ ] globals.css Exists
**File: `src/app/globals.css`**
```css
@import url('...');  // Google Fonts import

@layer base {
  /* CSS reset and base styles */
}

@layer components {
  /* Component classes */
}

@layer utilities {
  /* Utility classes */
}
```
✅ No need for `@tailwind` directives in v4 (handled by postcss plugin)

#### [ ] globals.css Imported in Layout
**File: `src/app/layout.tsx`**
```tsx
import "./globals.css";  // ✅ MUST be here, at the top

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  )
}
```
✅ Import BEFORE any other styles

---

### **Phase 2: File Structure (3 mins)**

#### [ ] Component Files in Correct Location
```
src/
  ├── components/
  │   ├── layout/        ✅ Header.jsx, Navbar.jsx, Footer.jsx
  │   ├── home/          ✅ TopbarSlider.jsx, CarouselSection.jsx, etc.
  │   └── ui/            ✅ Buttons, inputs, cards, etc.
  ├── app/
  │   ├── page.tsx       ✅ Main homepage
  │   ├── layout.tsx     ✅ Root layout (imports globals.css)
  │   └── globals.css    ✅ Tailwind and global styles
  └── tailwind.config.js ✅ Must be in root
```

#### [ ] Check Path Aliases
**File: `tsconfig.json`**
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]  // ✅ Enables @/components/... imports
    }
  }
}
```

---

### **Phase 3: Color Configuration (5 mins)**

#### [ ] Brand Colors Properly Defined
**File: `tailwind.config.js`**
```js
module.exports = {
  theme: {
    extend: {
      colors: {
        // ✅ CORRECT - Flattened structure
        'brand-navy': '#0A1727',
        'brand-orange': '#F47D31',
        'brand-purple': '#6F1F70',
        
        // ❌ WRONG - Nested structure (removed in v4)
        // brand: { navy: '#0A1727' }
      },
    },
  },
}
```

#### [ ] Using Colors Correctly
```jsx
// ✅ CORRECT - Flattened name
<div className="bg-brand-orange text-brand-navy">

// ✅ ALSO CORRECT - Bracket notation for custom values
<div className="bg-[#F47D31] text-[#0A1727]">

// ❌ WRONG - Undefined color names
<div className="bg-brand-navy-500">      // No such config
<div className="text-accent-200">       // Not in config
<div className="border-primary-500">    // Not in config
```

#### [ ] CSS Variables Available (Fallback)
**In `globals.css`:**
```css
:root {
  --brand-navy: #0A1727;
  --brand-orange: #F47D31;
}
```

**Use in CSS:**
```css
.my-class {
  color: var(--brand-navy);
  background: var(--brand-orange);
}
```

---

### **Phase 4: Component Implementation (10 mins)**

#### [ ] All Components Use 'use client'
**For interactive components (hooks, event listeners):**
```jsx
'use client'  // ✅ REQUIRED for Client Components

import { useState } from 'react'

export default function MyComponent() {
  const [state, setState] = useState(0)
  return <div>{state}</div>
}
```

#### [ ] Proper Responsive Classes
```jsx
// ❌ WRONG - No responsive design
<div className="px-8 py-4 text-lg">Content</div>

// ✅ CORRECT - Mobile first responsive
<div className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-6 text-base sm:text-lg lg:text-xl">
  Content
</div>
```

#### [ ] Full-Width Section Pattern
```jsx
// ✅ CORRECT PATTERN
<section className="w-full bg-white py-12 sm:py-16 lg:py-20">
  <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
    {/* Content here - centered and padded */}
  </div>
</section>

// ❌ WRONG - No padding on mobile, not responsive
<section className="bg-white p-0">
  {/* Content gets cut off on mobile */}
</section>
```

#### [ ] All Tailwind Classes Spelled Correctly
```jsx
// ✅ CORRECT class names
className="flex items-center justify-between gap-4 rounded-lg shadow-md"

// ❌ WRONG - typos break everything
className="flex item-center justify-betwen gab-4 round-lg shaddow-md"
```

---

### **Phase 5: Build & Compilation (5 mins)**

#### [ ] Clear Build Cache
```bash
# Stop dev server (Ctrl+C)
rm -r .next
npm run dev
```

#### [ ] Check for Build Errors
Watch terminal output for:
```
❌ Compilation error
❌ Cannot find module '@tailwindcss/postcss'
❌ Unknown CSS class
```

#### [ ] Check Dev Server Port
```
✅ Local:   http://localhost:3000
✅ Network: http://192.168.x.x:3000

If not showing, dev server crashed. Check terminal for errors.
```

---

### **Phase 6: Browser & CSS Verification (10 mins)**

#### [ ] Open Browser DevTools
1. Right-click → Inspect (or F12)
2. Go to Elements/Inspector tab
3. Find your element
4. Check "Styles" panel on right

#### [ ] Verify Tailwind Stylesheet Loaded
1. Go to DevTools → Sources tab
2. Look for stylesheet with "tailwind" or long CSS rules
3. Search for your class name (Ctrl+F)
4. If found in CSS → Class is loaded ✅
5. If NOT found → Class name issue ❌

#### [ ] Check Element Classes
```
In DevTools Elements tab:
<div class="bg-brand-orange text-white">
     ↑ Look here ↑

If class name looks wrong → Fix component
If class name looks right but style doesn't apply → Color not in config
```

#### [ ] Hard Refresh Browser
```
Windows/Linux: Ctrl+Shift+R
Mac: Cmd+Shift+R
(This clears browser cache)
```

---

### **Phase 7: Common Issues & Fixes (15 mins)**

#### **Issue: "Class name is in element but no style applied"**
```
Cause: Class not in CSS file / Content path wrong

Fix:
1. Check tailwind.config.js content paths
2. Verify file is in one of those paths
3. Check file extension: .jsx or .tsx (not .js for React components)
4. Restart dev server
```

#### **Issue: "Colors show as gray/black instead of brand colors"**
```
Cause: Color name not in tailwind.config.js

Current: className="bg-accent-200 text-primary-400"
(These don't exist in config!)

Fix: Use bracket notation instead
className="bg-[#F47D31] text-[#0A1727]"

OR add to config:
colors: {
  'accent-200': '#cbd5e1',
  'primary-400': '#fb923c',
}
```

#### **Issue: "Mobile layout completely broken / stacked weirdly"**
```
Cause: Missing responsive classes

Wrong: className="flex w-1/2 gap-8"
(Fixed 50% width! Breaks on mobile)

Right: className="flex flex-col sm:flex-row w-full sm:w-1/2 gap-4 sm:gap-8"
(Responsive!)
```

#### **Issue: "Images/logos are HUGE, overflowing page"**
```
Cause: No max-width or size constraints

Wrong:
<img src="logo.png" className="w-96" />  // Always 96 units!

Right:
<img src="logo.png" className="h-14 w-auto" />
(or)
<img src="logo.png" className="h-12 sm:h-14 w-auto" />
```

#### **Issue: "Spacing seems inconsistent between mobile/desktop"**
```
Cause: Not using responsive spacing

Wrong:
className="my-12 px-8 py-20"  // Same everywhere!

Right:
className="my-4 sm:my-8 lg:my-12 px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20"
```

---

### **Phase 8: Performance Check (5 mins)**

#### [ ] CSS File Size
```bash
# Check built CSS size
du -h .next/static/css/*.css

# Should be:
# Development: 200-400 KB (includes all styles)
# Production: 50-150 KB (purged unused)
```

#### [ ] Avoid Over-using Bracket Notation
```jsx
// ⚠️ SLOW - Every arbitrary value adds to CSS
className="w-[347px] h-[521px] bg-[#F47D31]"

// ✅ FAST - Use predefined values from config
className="max-w-7xl h-screen bg-brand-orange"
```

#### [ ] Check for Unused Components
```bash
# Search for dead code
grep -r "export default" src/components | grep -v "test"
# Then check if imported anywhere
```

---

## 🚨 Emergency Debug Script

Run this if everything is completely broken:

```bash
#!/bin/bash

echo "🔧 ARGHYA Tailwind Emergency Fix"

# 1. Clear everything
echo "1. Clearing caches..."
rm -rf .next node_modules/.cache

# 2. Stop dev server
echo "2. Restarting dev server..."
pkill -f "next dev" 2>/dev/null

# 3. Reinstall deps
echo "3. Reinstalling Tailwind..."
npm install -D @tailwindcss/postcss postcss

# 4. Restart dev
echo "4. Starting dev server..."
npm run dev

echo "✅ Done! Check http://localhost:3000"
```

**For Windows (PowerShell):**
```powershell
# Clear caches
Remove-Item -Path ".next" -Recurse -Force
Remove-Item -Path "node_modules\.cache" -Recurse -Force

# Reinstall
npm install -D @tailwindcss/postcss postcss

# Start
npm run dev
```

---

## 📞 When to Check What

| Symptom | Check First | Then Check |
|---------|------------|-----------|
| No styles at all | postcss.config.js | globals.css imported in layout.tsx |
| Some colors missing | tailwind.config.js colors | component className spelling |
| Mobile layout broken | responsive classes (sm:, md:) | max-width containers |
| Huge logos/text | h- and w- classes | object-contain or object-cover |
| Navigation looks weird | sticky/z-index classes | flex/grid layout |
| Forms look ugly | input-primary class | focus: states in globals.css |
| Buttons not styled | btn-* component classes | globals.css @layer components |

---

## 📝 Configuration Summary

### **Must Have Files**
- ✅ `tailwind.config.js` - Config with content paths & colors
- ✅ `postcss.config.js` - PostCSS with @tailwindcss/postcss plugin
- ✅ `src/app/globals.css` - Global styles, @layer directives
- ✅ `src/app/layout.tsx` - Imports globals.css at top

### **Must Have in tailwind.config.js**
```js
{
  content: [
    './src/app/**/*.{js,ts,jsx,tsx}',  // ← App Router
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-navy': '#0A1727',    // ← Flattened!
        'brand-orange': '#F47D31',
        'brand-purple': '#6F1F70',
      },
    },
  },
}
```

### **Must Have in globals.css**
```css
@layer base { /* Reset & base styles */ }
@layer components { /* Button, card, input classes */ }
@layer utilities { /* Extra utilities */ }
```

---

## ✨ Final Checklist Before Going Live

- [ ] All pages are responsive (mobile, tablet, desktop)
- [ ] All brand colors are used correctly
- [ ] No console errors in browser DevTools
- [ ] No Tailwind warnings in terminal
- [ ] Images have proper sizing (not huge)
- [ ] Buttons are clickable and styled
- [ ] Forms are accessible and styled
- [ ] Gradients are rendering correctly
- [ ] Dark mode works (if using it)
- [ ] Print styles work (if needed)
- [ ] Page loads under 3 seconds
- [ ] CSS is minified in production

---

## 🎯 Next Steps

1. **If CSS is broken**: Run emergency fix script above
2. **If specific class not working**: Check `TAILWIND_STYLING_GUIDE.md`
3. **If need component examples**: Check `COMPONENT_STYLING_EXAMPLES.jsx`
4. **If need to add new component**: Copy a pattern from examples
5. **If need new color**: Add to `tailwind.config.js` colors section

**Questions?** Check:
- `TAILWIND_STYLING_GUIDE.md` - Comprehensive reference
- `COMPONENT_STYLING_EXAMPLES.jsx` - Real examples
- Tailwind Docs: https://tailwindcss.com/docs
