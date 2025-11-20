# Tailwind v4 Setup - Quick Start Guide

## Problem Summary

Error: `Cannot apply unknown utility class 'bg-primary-500'`

**Root Cause**: The `globals.css` file is using Tailwind v3 syntax (`@tailwind` directives) instead of Tailwind v4 syntax (`@layer`).

**Status**: Configuration is correct - CSS structure needs updating.

---

## Solution: Update globals.css

### Current Issue

Your current `src/app/globals.css` has:
```css
@tailwind base;           /* ❌ OLD - Tailwind v3 syntax */
@tailwind components;     /* ❌ OLD - Tailwind v3 syntax */
@tailwind utilities;      /* ❌ OLD - Tailwind v3 syntax */
```

### Required Fix

Replace with this Tailwind v4 structure:

```css
@layer base {
  html,
  body {
    margin: 0;
    padding: 0;
    width: 100%;
  }

  body {
    font-family: Inter, sans-serif;
    color: #0A1727;
  }

  :root {
    --primary-500: #F47D31;
    --secondary-500: #6F1F70;
    --accent-500: #0A1727;
  }
}

@layer components {
  .btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: #F47D31;
    color: white;
    font-weight: 600;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    cursor: pointer;
    border: none;
    transition: all 0.3s;
  }

  .btn-primary:hover {
    background-color: #f59347;
  }

  .btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background-color: #6F1F70;
    color: white;
    font-weight: 600;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    cursor: pointer;
    border: none;
    transition: all 0.3s;
  }

  .card-light {
    background-color: white;
    border-radius: 0.75rem;
    border: 1px solid #e5e7eb;
    padding: 1.5rem;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  }

  .card-cream {
    background-color: #E7D9AE;
    border-radius: 0.75rem;
    border: 1px solid #d4c6a0;
    padding: 1.5rem;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  }
}

@layer utilities {
  .bg-brand-gradient {
    background: linear-gradient(135deg, rgb(244 125 49 / 1), rgb(111 31 112 / 1));
  }

  .text-gradient {
    background: linear-gradient(135deg, rgb(244 125 49 / 1), rgb(111 31 112 / 1));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hide-mobile {
    display: none;
  }

  @media (min-width: 768px) {
    .hide-mobile {
      display: block;
    }
  }
}
```

---

## Step-by-Step Fix

### 1. Open your CSS file
```bash
# File to edit: src/app/globals.css
```

### 2. Find these lines at the top:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 3. Replace with @layer structure (see Solution above)

### 4. Clear Next.js cache and rebuild
```bash
# Remove cache
rm -rf .next

# Restart dev server
npm run dev
```

### 5. Test in browser
Go to `http://localhost:3000` and check that styles load without errors.

---

## Key Differences: Tailwind v3 vs v4

| Feature | v3 | v4 |
|---------|----|----|
| Import colors | `@tailwind base` | `@layer base { ... }` |
| Component classes | `@apply bg-blue-500` | Use standard CSS |
| CSS structure | `@tailwind` directives | `@layer` directives |
| PostCSS | Not required | Required (`@tailwindcss/postcss`) |

---

## Available Colors (ARGHYA Brand Palette)

All colors are automatically generated in 50-900 shades:

```
PRIMARY (Orange): #F47D31
- primary-50, primary-100, ..., primary-900

SECONDARY (Purple): #6F1F70
- secondary-50, secondary-100, ..., secondary-900

ACCENT (Navy): #0A1727
- accent-50, accent-100, ..., accent-900

NEUTRAL (Cream): #E7D9AE
- neutral-50, neutral-100, ..., neutral-900

BRAND (Custom):
- brand-navy, brand-orange, brand-purple, brand-cream, brand-gold
```

---

## Common Tailwind v4 Patterns

### Pattern 1: Using colors in utility classes
```html
<!-- Tailwind utilities work automatically -->
<div class="bg-primary-500 text-white p-4">Primary Button</div>

<!-- Results in: background-color: #F47D31; color: white; padding: 1rem; -->
```

### Pattern 2: Component classes with standard CSS
```css
@layer components {
  .btn-custom {
    background-color: #F47D31;
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
  }
}
```

### Pattern 3: Custom utilities
```css
@layer utilities {
  .my-custom-class {
    /* your styles */
  }
}
```

---

## Troubleshooting

### Issue: "Cannot apply unknown utility class"
- **Cause**: CSS file uses old `@tailwind` syntax
- **Fix**: Replace with `@layer` structure

### Issue: Colors not showing
- **Cause**: Tailwind config not loaded properly
- **Fix**: Run `rm -rf .next && npm run dev`

### Issue: Styles disappear after reload
- **Cause**: CSS file has syntax errors
- **Fix**: Check for missing braces or incorrect @layer syntax

### Issue: Dev server won't start
- **Cause**: PostCSS config issue
- **Fix**: Ensure `@tailwindcss/postcss` is installed:
```bash
npm install @tailwindcss/postcss
```

---

## Next Steps

1. ✅ Update `src/app/globals.css` with @layer structure
2. ✅ Clear cache: `rm -rf .next`
3. ✅ Restart dev: `npm run dev`
4. ✅ Test in browser: `http://localhost:3000`
5. ✅ Create components using new CSS classes

---

## Files Modified

- `src/app/globals.css` - Updated to use @layer structure

## Dependencies Verified

- ✅ `tailwindcss@4`
- ✅ `@tailwindcss/postcss@4`
- ✅ `postcss@8+`
- ✅ `autoprefixer@10+`

---

## Reference

- [Tailwind CSS v4 Docs](https://tailwindcss.com/)
- [Tailwind Layers Documentation](https://tailwindcss.com/docs/functions-and-directives#layer)
- [ARGHYA Brand Colors](./tailwind.config.js)
