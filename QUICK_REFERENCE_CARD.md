# ARGHYA Tailwind v4 - Quick Reference Card

## ✅ STATUS: READY TO USE

Dev server running at `http://localhost:3000` with no errors.

---

## Color Palette (All Working!)

### Primary (Orange)
```
bg-primary-500  #F47D31 (main)
bg-primary-600  #f59347 (hover)
bg-primary-700  #e06a1f (active)
```

### Secondary (Purple)
```
bg-secondary-500  #6F1F70 (main)
bg-secondary-600  #7f2a7f (hover)
bg-secondary-700  #5f1860 (active)
```

### Accent (Navy)
```
bg-accent-500  #0A1727 (text, headers)
text-accent-500
```

### Neutral (Cream)
```
bg-neutral-300  #E7D9AE (cream)
bg-neutral-50   #f9fafb (light)
```

All colors have 50-900 shades automatically!

---

## Component Classes (Copy & Paste)

### Buttons
```html
<button class="btn-primary">Orange Button</button>
<button class="btn-secondary">Purple Button</button>
<button class="btn-outline">Outline Button</button>
```

### Cards
```html
<div class="card-light">Light Card</div>
<div class="card-cream">Cream Card</div>
<div class="card-elevated">Elevated Card</div>
```

### Inputs
```html
<input class="input-primary" type="text" />
```

### Badges
```html
<span class="badge-primary">Badge</span>
<span class="badge-secondary">Badge</span>
```

### Gradients
```html
<div class="bg-brand-gradient">Brand Gradient</div>
<h1 class="text-gradient">Gradient Text</h1>
```

---

## Common Patterns

### Full-Width Button
```html
<button class="btn-primary w-full">Submit</button>
```

### Button Group
```html
<div class="flex gap-2">
  <button class="btn-primary">Save</button>
  <button class="btn-outline">Cancel</button>
</div>
```

### Form Group
```html
<div class="mb-6">
  <label class="block text-sm font-medium text-accent-500 mb-2">
    Label
  </label>
  <input class="input-primary" type="text" />
</div>
```

### Hero Section
```html
<section class="bg-brand-gradient py-16 text-white">
  <div class="max-w-4xl mx-auto px-4">
    <h1 class="text-4xl font-bold mb-4">Title</h1>
    <button class="btn-primary">CTA</button>
  </div>
</section>
```

### Product Card
```html
<div class="card-elevated max-w-sm">
  <img src="..." class="w-full rounded-t-lg" />
  <div class="p-4">
    <h3 class="text-lg font-bold text-accent-500">Product</h3>
    <p class="text-sm text-neutral-600 mb-4">Description</p>
    <button class="btn-primary w-full">Add to Cart</button>
  </div>
</div>
```

---

## Color Cheat Sheet

| Use Case | Class | Color | Hex |
|----------|-------|-------|-----|
| Main CTA | `.btn-primary` | Orange | #F47D31 |
| Secondary | `.btn-secondary` | Purple | #6F1F70 |
| Headers | `text-accent-500` | Navy | #0A1727 |
| Backgrounds | `bg-neutral-50` | Cream | #E7D9AE |
| Borders | `border-primary-300` | Light Orange | Auto |

---

## Tailwind Utilities Reference

```html
<!-- Spacing -->
<div class="p-4 m-2 gap-3">Content</div>

<!-- Text -->
<p class="text-lg font-bold text-accent-500">Bold Navy Text</p>

<!-- Display -->
<div class="flex items-center justify-between">Content</div>

<!-- Responsive -->
<div class="block md:hidden">Mobile only</div>
<div class="hidden md:block">Desktop only</div>

<!-- Transitions -->
<button class="transition-all duration-300 hover:scale-105">Hover</button>

<!-- Borders -->
<div class="border border-primary-300 rounded-lg">Content</div>

<!-- Shadows -->
<div class="shadow-sm hover:shadow-md transition-shadow">Hover me</div>
```

---

## CSS Variables (for custom CSS)

```css
background-color: var(--brand-orange);   /* #F47D31 */
color: var(--brand-navy);                /* #0A1727 */
border: 1px solid var(--brand-cream);    /* #E7D9AE */
```

---

## Troubleshooting

### Colors not showing?
```bash
# Hard refresh browser
Ctrl+Shift+R   (Windows/Linux)
Cmd+Shift+R    (Mac)

# Or restart dev server
rm -rf .next
npm run dev
```

### Class not recognized?
- ✅ Use defined classes: `.btn-primary`, `.card-light`, etc.
- ✅ Use Tailwind utilities: `.bg-primary-500`, `.text-white`, etc.
- ❌ Don't create custom classes unless in components layer

### Dev server crashed?
```bash
npm run dev
```

---

## File Structure

```
src/app/
├── globals.css     ← Tailwind styles (updated ✅)
├── layout.tsx
└── page.tsx

tailwind.config.js  ← Color config (verified ✅)
postcss.config.js   ← PostCSS setup (verified ✅)
```

---

## Documentation Reference

- **Quick Start:** `TAILWIND_V4_SETUP_QUICK_START.md`
- **Validation:** `TAILWIND_V4_FIX_VALIDATION.md`
- **Implementation:** `TAILWIND_V4_IMPLEMENTATION_GUIDE.md`
- **Complete Details:** `TAILWIND_V4_MIGRATION_COMPLETE.md`

---

## Key Differences: v3 vs v4

| Feature | v3 | v4 |
|---------|----|----|
| CSS init | `@tailwind base` | `@layer base { }` |
| Component | `@apply` in utilities | Standard CSS in components |
| PostCSS | Optional | **Required** |
| Reset | Automatic | In @layer base |

---

## Pro Tips

1. **For consistency:** Always use `.btn-primary` instead of custom button styles
2. **For colors:** Check `tailwind.config.js` for available shades
3. **For gradients:** Use `.bg-brand-gradient` for ARGHYA brand
4. **For responsive:** Use `md:` prefix for medium+ screens
5. **For states:** Hover/focus states built into component classes

---

## Current System Status

✅ Dev Server: Running at http://localhost:3000
✅ Colors: All 4 palettes ready
✅ Components: 10+ pre-built classes
✅ Utilities: All Tailwind utilities available
✅ Documentation: Comprehensive guides ready

---

## Start Using Right Now!

```html
<!-- This works! -->
<button class="btn-primary">Click Me</button>

<!-- This works! -->
<div class="bg-primary-500 text-white p-4">Orange Box</div>

<!-- This works! -->
<div class="card-light max-w-md">
  <h2 class="text-accent-500 font-bold">Title</h2>
  <p class="text-sm text-neutral-600">Content</p>
</div>
```

---

**All colors. All components. Ready to build. 🚀**

For questions, see documentation files or check the Tailwind v4 docs at tailwindcss.com
