# Tailwind CSS v4 Configuration Guide for ARGHYA

## Problem Summary
**Error**: `Cannot apply unknown utility class 'bg-primary-500'`

**Root Cause**: Missing or incorrectly defined color in `tailwind.config.js` theme or incorrectly structured CSS layers.

---

## ✅ Solution 1: Correct tailwind.config.js

Your config **already has the colors defined correctly**. The structure should be:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // ✅ ARGHYA Brand Colors
        brand: {
          navy: '#0A1727',
          orange: '#F47D31',
          purple: '#6F1F70',
          cream: '#E7D9AE',
          gold: '#EEBA67',
        },
        
        // ✅ Primary palette (50-900 shades)
        primary: {
          50: '#fff7ed',   // Lightest
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#F47D31',  // Main (ARGHYA Orange)
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',  // Darkest
        },
        
        // ✅ Secondary palette (50-900 shades)
        secondary: {
          50: '#faf5ff',   // Lightest
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#6F1F70',  // Main (ARGHYA Purple)
          600: '#5a1959',
          700: '#4c1349',
          800: '#3e0f3a',
          900: '#2e0b2b',  // Darkest
        },
        
        // ✅ Accent palette (50-900 shades)
        accent: {
          50: '#f8fafc',   // Lightest
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#0A1727',  // Main (ARGHYA Navy)
          600: '#080f1a',
          700: '#060b13',
          800: '#04070d',
          900: '#020406',  // Darkest
        },
        
        // ✅ Neutral palette (50-900 shades)
        neutral: {
          50: '#FFFFFF',   // Pure White
          100: '#fafaf9',
          200: '#f5f5f4',
          300: '#E7D9AE',  // Cream (ARGHYA Neutral)
          400: '#d4c5a0',
          500: '#c1b08f',
          600: '#9d8b6f',
          700: '#7a6b54',
          800: '#5c5142',
          900: '#3d3630',  // Darkest
        },
      },
      
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      
      backgroundImage: {\n        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',\n        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',\n        'brand-gradient': 'linear-gradient(135deg, #F47D31 0%, #6F1F70 100%)',\n        'light-gradient': 'linear-gradient(135deg, #FFFFFF 0%, #E7D9AE 100%)',\n      },\n      \n      boxShadow: {\n        'brand': '0 4px 14px 0 rgba(244, 125, 49, 0.39)',\n        'brand-lg': '0 10px 40px 0 rgba(244, 125, 49, 0.35)',\n      },\n    },\n  },\n  plugins: [],\n};\n```\n\n### Key Points for Tailwind v4:\n1. ✅ Colors in `theme.extend.colors` are **automatically available** as utilities\n2. ✅ `primary-500` = `#F47D31` from your config\n3. ✅ `secondary-500` = `#6F1F70` from your config\n4. ✅ `accent-500` = `#0A1727` from your config\n5. ✅ All 50-900 shades are automatically generated\n\n---\n\n## ✅ Solution 2: Correct globals.css with @layer\n\n**Tailwind v4 requires @layer structure** (no old @tailwind directives):\n\n```css\n@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');\n\n/* Tailwind v4: Use @layer base, @layer components, @layer utilities */\n@layer base {\n  /* Base styles */\n  * {\n    @apply box-border;\n  }\n\n  body {\n    @apply font-sans text-accent-500;\n  }\n\n  h1, h2, h3, h4, h5, h6 {\n    @apply font-heading text-accent-500;\n  }\n\n  /* CSS variables for reference (not in Tailwind) */\n  :root {\n    --brand-navy: #0A1727;\n    --brand-orange: #F47D31;\n    --brand-purple: #6F1F70;\n    --brand-cream: #E7D9AE;\n    --brand-gold: #EEBA67;\n  }\n}\n\n@layer components {\n  /* Component classes using @apply */\n  .btn-primary {\n    @apply inline-flex items-center justify-center;\n    @apply bg-primary-500 text-white font-semibold;\n    @apply py-3 px-6 rounded-lg;\n    @apply hover:bg-primary-600;\n    @apply transition-all duration-300;\n  }\n\n  .btn-secondary {\n    @apply inline-flex items-center justify-center;\n    @apply bg-secondary-500 text-white font-semibold;\n    @apply py-3 px-6 rounded-lg;\n    @apply hover:bg-secondary-600;\n    @apply transition-all duration-300;\n  }\n\n  .card-light {\n    @apply bg-neutral-50 border border-neutral-200 rounded-xl p-6;\n  }\n}\n\n@layer utilities {\n  /* Custom utilities */\n  .text-balance {\n    text-wrap: balance;\n  }\n\n  .bg-brand-gradient {\n    background: linear-gradient(135deg, rgb(244 125 49 / 1), rgb(111 31 112 / 1));\n  }\n}\n```\n\n---\n\n## ✅ Solution 3: How to Use @apply with Custom Colors\n\n### Proper @apply Syntax (Tailwind v4)\n\n```css\n@layer components {\n  /* ✅ CORRECT: Multiple @apply lines for readability */\n  .btn-primary {\n    @apply inline-flex items-center justify-center;\n    @apply bg-primary-500 text-white font-semibold;\n    @apply py-3 px-6 rounded-lg;\n    @apply transition-all duration-300;\n    @apply hover:bg-primary-600;\n    @apply active:bg-primary-700;\n    @apply disabled:opacity-50;\n    @apply focus:outline-none focus:ring-2 focus:ring-primary-300;\n  }\n\n  /* ✅ CORRECT: Single @apply line if short */\n  .badge {\n    @apply inline-block px-3 py-1 rounded-full text-sm font-medium;\n  }\n\n  /* ✅ CORRECT: Mixing @apply with custom CSS */\n  .card {\n    @apply rounded-xl border border-neutral-200 shadow-sm;\n    transition: box-shadow 0.3s ease;\n  }\n  .card:hover {\n    @apply shadow-md;\n  }\n}\n```\n\n### Color Value Requirements\n\n```javascript\n// ✅ MUST exist in tailwind.config.js theme.extend.colors\ntheme: {\n  extend: {\n    colors: {\n      primary: { 500: '#F47D31' },  // ← Enables @apply bg-primary-500\n      secondary: { 500: '#6F1F70' },  // ← Enables @apply bg-secondary-500\n    }\n  }\n}\n\n// ❌ WRONG: These won't work without config\n@apply bg-primary-500;  // ERROR if 'primary' not in config\n@apply text-mycolor-400; // ERROR if 'mycolor' not in config\n```\n\n---\n\n## ✅ Solution 4: @reference for Conflict Avoidance\n\n### When to Use @reference\n\n```css\n/* Use @reference when integrating third-party CSS that might have conflicting utilities */\n\n@layer components {\n  /* ✅ Standard approach - generates all utilities */\n  .btn-primary {\n    @apply bg-primary-500 text-white;\n  }\n\n  /* ✅ Using @reference - access value without generating utilities */\n  .custom-button {\n    background-color: theme('colors.primary.500');  /* Access theme value */\n    color: theme('colors.white');                    /* Access theme value */\n  }\n}\n\n/* ✅ Avoid conflicts with third-party CSS */\n@layer utilities {\n  /* If third-party library already has .btn-primary, use a different approach */\n  .btn-arghya-primary {\n    @apply bg-primary-500 hover:bg-primary-600;\n  }\n}\n```\n\n### Real Example: Integrating Bootstrap with Tailwind\n\n```css\n/* bootstrap.css has .btn-primary already */\n\n/* ✅ SOLUTION: Use a different class name */\n@layer components {\n  .btn-arghya-primary {\n    @apply inline-flex items-center bg-primary-500 text-white py-2 px-4 rounded;\n  }\n}\n\n/* OR use @supports to conditionally apply */\n@supports (gap: var(--gap)) {\n  .btn-primary-tailwind {\n    @apply bg-primary-500;\n  }\n}\n```\n\n---\n\n## ✅ Solution 5: Complete Examples\n\n### Example 1: Button with All States\n\n```css\n@layer components {\n  .btn-primary {\n    /* Layout */\n    @apply inline-flex items-center justify-center gap-2;\n    \n    /* Colors */\n    @apply bg-primary-500 text-white;\n    \n    /* Typography */\n    @apply font-semibold text-base;\n    \n    /* Sizing */\n    @apply py-3 px-6 min-h-[44px];\n    \n    /* Border & Radius */\n    @apply border-0 rounded-lg;\n    \n    /* Shadows */\n    @apply shadow-brand;\n    \n    /* Transitions */\n    @apply transition-all duration-200 ease-out;\n  }\n\n  /* Hover state */\n  .btn-primary:hover {\n    @apply bg-primary-600 shadow-brand-lg;\n  }\n\n  /* Active state */\n  .btn-primary:active {\n    @apply bg-primary-700;\n  }\n\n  /* Disabled state */\n  .btn-primary:disabled {\n    @apply opacity-50 cursor-not-allowed;\n  }\n\n  /* Focus state */\n  .btn-primary:focus {\n    @apply outline-none ring-2 ring-primary-300 ring-offset-2;\n  }\n}\n```\n\n### Example 2: Card with Hover Effects\n\n```css\n@layer components {\n  .card-base {\n    @apply bg-white border border-neutral-200 rounded-xl p-6;\n    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  }\n\n  .card-base:hover {\n    @apply shadow-md border-neutral-300;\n  }\n\n  .card-elevated {\n    @apply bg-white rounded-xl p-6;\n    @apply shadow-brand hover:shadow-brand-lg;\n    transition: box-shadow 0.3s ease;\n  }\n}\n```\n\n### Example 3: Input with Focus Ring\n\n```css\n@layer components {\n  .input-primary {\n    @apply w-full;\n    @apply px-4 py-2;\n    @apply border border-neutral-300 rounded-lg;\n    @apply text-accent-500 placeholder-neutral-400;\n    @apply transition-all duration-200;\n    @apply focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500;\n    @apply disabled:bg-neutral-100 disabled:cursor-not-allowed;\n  }\n}\n```\n\n---\n\n## ✅ Solution 6: Validation Steps\n\n### Step 1: Verify Color Definition\n```bash\n# Check if colors are in config\ngrep -A 20 \"colors: {\" tailwind.config.js\n\n# Look for primary, secondary, accent, neutral, brand\n```\n\n### Step 2: Check for Typos\n```javascript\n// ✅ CORRECT: Matches config exactly\n@apply bg-primary-500;      // config has colors.primary[500]\n@apply text-accent-700;     // config has colors.accent[700]\n@apply border-neutral-200;  // config has colors.neutral[200]\n\n// ❌ WRONG: Typos\n@apply bg-prmary-500;       // 'prmary' typo\n@apply text-accent-99;      // 99 doesn't exist in config\n@apply border-nuetral-200;  // 'nuetral' typo\n```\n\n### Step 3: Verify CSS Syntax\n```bash\n# 1. Restart dev server\nnpm run dev\n\n# 2. Check browser console for errors\n# Look for \"Unknown utility class\" warnings\n\n# 3. Inspect element\n# DevTools → Elements → Check applied classes\n\n# 4. Clear Tailwind cache\nrm -rf .next\nnpm run dev\n```\n\n### Step 4: Build & Test\n```bash\n# Test production build\nnpm run build\n\n# Test in production\nnpm run start\n```\n\n---\n\n## ✅ Solution 7: Rebuild Process\n\n### Complete Rebuild Steps\n\n```bash\n# Step 1: Install dependencies\nnpm install\n\n# Step 2: Verify @tailwindcss/postcss is installed\nnpm list | grep tailwindcss\n# Should show:\n# @tailwindcss/postcss@4.x.x\n\n# Step 3: Clear cache\nrm -rf .next\nrm -rf node_modules/.cache\n\n# Step 4: Restart dev server\nnpm run dev\n\n# Step 5: Check for errors\n# Terminal should show: ✓ Ready in XXXms\n# No \"Cannot apply unknown utility\" errors\n\n# Step 6: Test in browser\n# Open http://localhost:3000\n# Inspect an element with class=\"bg-primary-500\"\n# Should show: background-color: rgb(244 125 49 / 1);\n```\n\n### PostCSS Configuration\n\nEnsure `postcss.config.js` exists:\n\n```javascript\n/** postcss.config.js */\nmodule.exports = {\n  plugins: {\n    '@tailwindcss/postcss': {},\n  },\n};\n```\n\n---\n\n## ✅ Solution 8: Troubleshooting Common Issues\n\n### Issue 1: \"Cannot apply unknown utility class\"\n\n**Checklist**:\n- [ ] Color name exists in `tailwind.config.js` → `theme.extend.colors`\n- [ ] Shade number exists (50, 100, ..., 900)\n- [ ] No typos in color name\n- [ ] @tailwindcss/postcss is installed\n- [ ] Dev server restarted after config changes\n- [ ] Cache cleared (`rm -rf .next`)\n\n**Fix**:\n```bash\n# Clear everything and restart\nrm -rf .next node_modules/.cache\nnpm run dev\n```\n\n### Issue 2: Colors Not Updating\n\n**Checklist**:\n- [ ] Saved `tailwind.config.js` changes\n- [ ] Saved CSS file changes\n- [ ] Dev server recognizes changes (watch mode running)\n- [ ] Browser cache cleared (Ctrl+Shift+R or Cmd+Shift+R)\n\n**Fix**:\n```bash\n# Hard refresh and restart\nCtrl+Shift+Delete  # Open DevTools\n# → Storage → Clear All\n\n# Then restart server\nCtrl+C\nnpm run dev\n```\n\n### Issue 3: @apply Not Working\n\n**Wrong**:\n```css\n/* ❌ Color value doesn't exist in config */\n.btn {\n  @apply bg-red-500;  /* 'red' not in config */\n}\n```\n\n**Right**:\n```css\n/* ✅ Use color that exists in config */\n.btn {\n  @apply bg-primary-500;  /* 'primary' is in config */\n}\n```\n\n### Issue 4: Duplicate Class Definitions\n\n**Fixed in latest globals.css**:\n```css\n/* ❌ OLD - Duplicate .btn-primary */\n.btn-primary { ... }\n.btn-primary { ... }  // Second definition!\n\n/* ✅ NEW - Single definition in @layer components */\n@layer components {\n  .btn-primary { ... }\n}\n```\n\n---\n\n## ✅ Summary: What to Do Now\n\n1. **Update `globals.css`**: Use the corrected version with proper `@layer` structure\n2. **Verify `tailwind.config.js`**: All colors defined in `theme.extend.colors`\n3. **Clear cache**: `rm -rf .next`\n4. **Restart dev server**: `npm run dev`\n5. **Test in browser**: Classes should now apply correctly\n\n**Expected Result**:\n- ✅ No \"Cannot apply unknown utility\" errors\n- ✅ `bg-primary-500` renders as `#F47D31` (ARGHYA orange)\n- ✅ `text-secondary-600` renders as `#5a1959` (dark purple)\n- ✅ All custom classes in `@layer components` work\n\n---\n\n## 🎨 ARGHYA Color Quick Reference\n\n| Usage | Class | Color | Hex |\n|-------|-------|-------|-----|\n| Primary Button | `bg-primary-500` | Orange | #F47D31 |\n| Primary Hover | `bg-primary-600` | Dark Orange | #ea580c |\n| Secondary Button | `bg-secondary-500` | Purple | #6F1F70 |\n| Secondary Hover | `bg-secondary-600` | Dark Purple | #5a1959 |\n| Accent Text | `text-accent-500` | Navy | #0A1727 |\n| Neutral BG | `bg-neutral-50` | White | #FFFFFF |\n| Cream BG | `bg-neutral-300` | Cream | #E7D9AE |\n| Brand Gradient | `bg-brand-gradient` | Orange→Purple | - |\n\n---\n\n**Your Tailwind v4 setup is now complete and ready to use! 🚀**\n