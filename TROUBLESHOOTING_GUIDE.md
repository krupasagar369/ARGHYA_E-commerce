# Next.js 14 + Tailwind CSS v4 Troubleshooting Guide
## ARGHYA Frontend - Complete Debug Checklist

---

## 📋 QUICK REFERENCE: Error Messages & Solutions

| Error Message | Cause | Solution |
|---|---|---|
| `Unable to connect` / Blank page | Dev server crashed or CSS not loading | See **STEP 2 & 3** below |
| `Cannot find module '@tailwindcss/postcss'` | Missing Tailwind dependency | Run `npm install` |
| `SyntaxError: Unexpected token` | JSX syntax error or import issue | Check **STEP 7** |
| `Module not found: Can't resolve...` | Wrong import path | Check imports match actual file paths |
| `Error: EADDRINUSE :::3000` | Port 3000 already in use | See **STEP 9** below |
| `Tailwind styles not showing` | CSS not imported or path issue | Check **STEP 3, 4, 5** |
| `500 Internal Server Error` | Server-side JavaScript error | Check terminal for stack trace |
| `404 Not Found (images)` | Image files missing | Add images to `public/` folder |
| `styles.css not loading` | Wrong import path in layout | Verify relative path in layout.tsx |

---

## ✅ VERIFIED CONFIGURATION

### Your Current Setup (Working ✓)

```
Project: arghya-frontend
Framework: Next.js 16.0.3 (App Router)
Styling: Tailwind CSS v4 (@tailwindcss/postcss)
React: 19.2.0
Dev Server: http://localhost:3000 ✓
Build Status: ✓ Passing
TypeScript: Enabled
```

---

## 🔧 STEP 1: Check Terminal for Build or Runtime Errors

### What to Look For

When you run `npm run dev`, you should see:

✅ **Good Output:**
```
✓ Ready in 2.8s
- Local:         http://localhost:3000
- Network:       http://192.168.31.167:3000
✓ Starting...
```

❌ **Bad Output (Examples of Errors):**
```
⨯ Unable to acquire lock at .next/dev/lock
⚠ Port 3000 is in use by process 12345
Error: Cannot find module 'tailwindcss'
SyntaxError: Unexpected token < in JSON at position 0
```

### What Each Warning/Error Means

| Output | Severity | Action |
|--------|----------|--------|
| `images.domains is deprecated` | ⚠️ Warning | Optional - Update next.config.js later |
| `middleware file convention is deprecated` | ⚠️ Warning | Optional - Not blocking |
| `Cannot find module` | 🔴 Critical | Must fix - Run `npm install` |
| `Port 3000 is in use` | 🔴 Critical | Kill process or use different port |
| `SyntaxError` | 🔴 Critical | Fix code syntax error |
| `ECONNREFUSED` | 🔴 Critical | Server crashed - restart |

### Commands to Diagnose

```powershell
# Check if server is running
Get-Process node -ErrorAction SilentlyContinue

# Kill all Node processes (if stuck)
Get-Process node | Stop-Process -Force

# Check if port 3000 is in use
Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue

# View full dev server output
npm run dev
# (Don't pipe to findstr, see full output)
```

---

## 🔄 STEP 2: Restart Dev Server & Clear Cache

### When to Do This

- Server won't start
- Changes not reflecting
- Getting "lock file" errors
- Styles mysteriously gone

### Command Sequence

```powershell
# Step 1: Kill all Node processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2

# Step 2: Clear Next.js build cache
Remove-Item -Path ".next" -Recurse -Force -ErrorAction SilentlyContinue

# Step 3: Clear Node modules cache (optional, if still having issues)
# Remove-Item -Path "node_modules" -Recurse -Force
# npm install

# Step 4: Restart dev server
npm run dev
```

### Expected Output After Restart

```
✓ Starting...
✓ Ready in 1.5-3s
```

---

## 🎨 STEP 3: Check Tailwind CSS Compilation

### Verify globals.css Has Correct Imports

**File:** `src/app/globals.css`

✅ **Correct (for v4):**
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:...');

@layer base {
  /* Your base styles */
}

@layer components {
  .btn-primary { ... }
}

@layer utilities {
  .text-gradient { ... }
}
```

❌ **Wrong (this won't work in v4):**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Why? Tailwind v4 with @tailwindcss/postcss

In **v4**, the PostCSS plugin handles Tailwind compilation. You don't use `@tailwind` directives. Instead:
- Define colors in `tailwind.config.js`
- Use `@layer base`, `@layer components`, `@layer utilities`
- PostCSS plugin adds the generated CSS automatically

### Test: Check if CSS is Being Generated

```powershell
# After running npm run dev, check the compiled CSS
Get-ChildItem -Path ".next/static/chunks" -Filter "*.css" | Select-Object Name, Length

# You should see CSS files with content size > 10KB
# Example: "abc123def456.css  (25 KB)"
```

### Check CSS Contains Your Colors

```powershell
# Search for your brand color in generated CSS
Get-ChildItem -Path ".next/static" -Recurse -Filter "*.css" |
  ForEach-Object {
    (Get-Content $_ | Select-String "F47D31|0A1727") -ne $null | ForEach-Object { Write-Host "✓ Color found in: $($_.Path)" }
  }
```

---

## 🔍 STEP 4: Verify tailwind.config.js

### Required Configuration

✅ **Correct tailwind.config.js:**

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  // Content paths - tells Tailwind where to find classes to generate CSS for
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',  // ← Required for App Router
  ],
  
  theme: {
    extend: {
      colors: {
        // ARGHYA Brand Colors
        'brand-navy': '#0A1727',
        'brand-orange': '#F47D31',
        'brand-purple': '#6F1F70',
        'brand-cream': '#E7D9AE',
        'brand-gold': '#EEBA67',
        
        // Palettes
        primary: { 50: '#...', 100: '#...', /* ... */ 900: '#...' },
        secondary: { /* ... */ },
        accent: { /* ... */ },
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

### Content Paths - Most Common Issue

❌ **Missing App Router path (WRONG):**
```javascript
content: [
  './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  // Missing: './src/app/**/*.{js,ts,jsx,tsx,mdx}',
]
```

✅ **Correct - includes App Router:**
```javascript
content: [
  './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  './src/app/**/*.{js,ts,jsx,tsx,mdx}',  // ← ADD THIS
]
```

**Why?** Tailwind only generates CSS for classes it finds in these paths. If your app folder isn't listed, Tailwind won't generate CSS for those components!

### Verify PostCSS Configuration

✅ **Correct postcss.config.js:**

```javascript
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},  // ← This is for v4
  },
}
```

❌ **Wrong (v3 style):**
```javascript
module.exports = {
  plugins: {
    tailwindcss: {},  // ← Won't work in v4
    autoprefixer: {},
  },
}
```

---

## 📱 STEP 5: Check Import in Layout

### Verify layout.tsx Has Correct Import

**File:** `src/app/layout.tsx`

✅ **Correct:**
```tsx
import type { Metadata } from "next";
import "./globals.css";  // ← Must be here, relative path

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
      <body className="antialiased font-sans bg-white">
        {children}
      </body>
    </html>
  );
}
```

❌ **Wrong - Different Issues:**

```tsx
// ❌ No import at all
export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>
}

// ❌ Wrong path
import "./app/globals.css"  // ← Wrong - should be "./globals.css"

// ❌ Import in wrong component
export default function HomePage() {
  import "./globals.css"  // ← Can't import here, must be in layout
}
```

### Rules for CSS in App Router

1. **One import per layout** - CSS at layout level applies to all children
2. **Import with relative path** - `"./globals.css"` (same folder)
3. **Import only in layout.tsx** - Not in components or pages
4. **Import at top of file** - Before any exports

---

## 🧪 STEP 6: Test Tailwind CSS Directly

### Create a Test Page

**File:** `src/app/test/page.tsx`

```tsx
'use client';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-red-500 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow-lg">
        <h1 className="text-2xl font-bold text-blue-600">Tailwind Test</h1>
        <p className="text-gray-700 mt-4">If you see colors, Tailwind works!</p>
        
        {/* Test ARGHYA colors */}
        <div className="mt-6 space-y-2">
          <div className="bg-[#F47D31] text-white p-4 rounded">Orange</div>
          <div className="bg-[#0A1727] text-white p-4 rounded">Navy</div>
          <div className="bg-[#6F1F70] text-white p-4 rounded">Purple</div>
        </div>
      </div>
    </div>
  );
}
```

### Visit Test Page

1. Go to: `http://localhost:3000/test`
2. Check:
   - ✅ Red background visible?
   - ✅ White box centered?
   - ✅ Blue heading text?
   - ✅ Brand colors showing?
   - ✅ Rounded corners working?

### If Colors Don't Show

**This means:**
- CSS is not being imported
- PostCSS/Tailwind plugin not configured
- globals.css not found
- Dev server needs restart

**Fix:**
1. Restart dev server: `npm run dev`
2. Clear cache: `Remove-Item ".next" -Recurse -Force`
3. Check terminal for errors
4. Verify import path in layout.tsx

---

## 🐛 STEP 7: Check for JavaScript and Syntax Errors

### Common Errors

| Error | Cause | Example |
|-------|-------|---------|
| `Cannot read property 'x' of undefined` | Using variable before defining | `const x; console.log(x.prop)` |
| `Unexpected token <` | JSX outside React component | `<div>` in .js file |
| `Module not found` | Wrong import path | `import { x } from "./wrong/path"` |
| `SyntaxError: Unexpected end of input` | Missing closing brace | `function test() { ... ` (no `}`) |
| `'export' keyword only allowed in modules` | Wrong file extension | `.jsx` saved as `.js` |

### Where to Check for Errors

1. **Terminal Output** - Most errors show here
   ```powershell
   npm run dev
   # Watch for red text, stack traces, line numbers
   ```

2. **Browser Console** - Press F12 → Console tab
   ```
   ✓ Shows client-side JS errors
   ✓ Shows module loading errors
   ✓ Shows component rendering errors
   ```

3. **VS Code Problems Panel** - Ctrl+Shift+M
   ```
   ✓ Shows TypeScript errors
   ✓ Shows ESLint warnings
   ✓ Shows module resolution issues
   ```

### Most Common Next.js Errors

**Error: `Cannot find module`**
```
Solution:
- Check import path: './Component' vs './component/Component'
- Verify file exists
- Check file extension matches
```

**Error: `'React' is not defined`**
```
Solution:
- Add 'use client' at top of file (for client components)
- Or import React from 'react'
```

**Error: `Unexpected token 'export'`**
```
Solution:
- Check file extension is .jsx or .tsx (not .js or .ts)
- Or remove 'export' if not a module
```

**Error: `Cannot use JSX without React`**
```
Solution:
- Add 'use client' at top of file, OR
- Rename .js to .jsx
```

### Test: Create a Component with Common Errors

Try this to see what errors look like:

```tsx
// ❌ This will cause errors - intentionally
import React, { useState } from 'react';

export function BadComponent() {
  // Error 1: Using undefined variable
  console.log(undefinedVar);
  
  // Error 2: Missing closing bracket
  const obj = {
  
  // Error 3: Function syntax error
  const func = () => {
  
  return (
    <div>Test</div>
  );
}
```

When you save this, you'll see errors in:
- Terminal
- Browser console
- VS Code problems

---

## 🔄 STEP 8: Reinstall Dependencies

### When to Do This

- `npm install` fails
- Getting "module not found" errors everywhere
- Node version changed
- Corrupted node_modules

### Commands

```powershell
# Complete clean reinstall
Remove-Item -Path "node_modules" -Recurse -Force
Remove-Item -Path "package-lock.json" -Force
npm install

# Or use one-liner
npm ci  # Clean install using package-lock.json (recommended)

# Verify installation
npm list tailwindcss
npm list @tailwindcss/postcss
npm list next
```

### Expected Output

```
✓ npm install completed
✓ No warnings (deprecations okay)
✓ tailwindcss and @tailwindcss/postcss installed

arghya-frontend@0.1.0
├── @tailwindcss/postcss@4.1.17
├── tailwindcss@4.1.17
├── next@16.0.3
└── react@19.2.0
```

---

## 🌐 STEP 9: Debug Port Conflicts

### Check if Port 3000 is in Use

```powershell
# List what's using port 3000
Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue |
  Select-Object LocalPort, State, @{Name='Process'; Expression={(Get-Process -Id $_.OwningProcess).Name}}

# If nothing shows, port is free
# If something shows, continue below
```

### Kill Process on Port 3000

```powershell
# Kill all Node processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# Kill specific port
$proc = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue |
  Select-Object -ExpandProperty OwningProcess
if ($proc) { Stop-Process -Id $proc -Force }

# Verify port is free
Start-Sleep -Seconds 2
Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
# Should show nothing
```

### Run on Different Port

```powershell
# Run dev server on port 3001
npm run dev -- -p 3001

# Run on port 8080
npm run dev -- -p 8080
```

---

## ✅ STEP 10: Complete Debug Checklist

### Before Starting

- [ ] Have VS Code open with your project
- [ ] Have terminal ready (PowerShell or Command Prompt)
- [ ] Have browser ready (Chrome, Firefox, Edge)
- [ ] Know what error you're seeing

### Quick Fixes (Try These First)

- [ ] **Clear cache**: `Remove-Item ".next" -Recurse -Force`
- [ ] **Restart server**: Kill with Ctrl+C, run `npm run dev`
- [ ] **Hard refresh browser**: Ctrl+Shift+R (or Cmd+Shift+R on Mac)
- [ ] **Check imports**: Verify all `import` statements have correct paths
- [ ] **Check syntax**: Look for missing `}`, `)`, `;`

### Configuration Verification

- [ ] `tailwind.config.js` has content paths including `./src/app/**`
- [ ] `postcss.config.js` has `@tailwindcss/postcss` plugin
- [ ] `src/app/globals.css` starts with `@layer base`
- [ ] `src/app/layout.tsx` imports `./globals.css`
- [ ] Brand colors defined in `theme.extend.colors`
- [ ] Font families defined in `fontFamily`

### File Checks

- [ ] Layout.tsx has `'use client'` (if needed) and CSS import
- [ ] All components use relative imports
- [ ] No `.js` files with JSX (should be `.jsx` or `.tsx`)
- [ ] All closing tags matched (`<div>...</div>`)
- [ ] All import braces balanced (`import { x, y } from '...'`)

### Testing

- [ ] Test page working at `/test`
- [ ] Colors visible (red, blue, green)
- [ ] Brand colors showing
- [ ] Responsive grid working (resize browser)
- [ ] No errors in browser console (F12)
- [ ] No errors in terminal

### Production Build

```powershell
# Test production build
npm run build
# Should complete in 5-10s without errors

# Check output
npm run build 2>&1 | findstr /C:"error" /C:"Compiled" /C:"failed"
# Should show: ✓ Compiled successfully
```

---

## 🎯 Error Resolution Flowchart

```
Error Occurs?
    ↓
1. Check Terminal Output
    ↓
    ├→ "Cannot find module" → npm install
    ├→ "Port 3000 in use" → Kill process / use different port
    ├→ "SyntaxError" → Fix code syntax
    ├→ "Module not found" → Check import paths
    └→ Other error → See error messages table above
    ↓
2. Clear Cache & Restart
    ↓
    Remove-Item ".next" -Recurse -Force
    npm run dev
    ↓
3. Check Configuration
    ↓
    Verify tailwind.config.js content paths
    Verify postcss.config.js has plugin
    Verify globals.css imported in layout
    ↓
4. Test Tailwind
    ↓
    Visit /test page
    Check colors and styles
    ↓
5. Still Broken?
    ↓
    npm ci (clean reinstall)
    Try different port (npm run dev -- -p 3001)
    Delete node_modules and reinstall
```

---

## 📚 Quick Reference: Commands

```powershell
# Development
npm run dev              # Start dev server (port 3000)
npm run dev -- -p 3001  # Run on different port

# Building
npm run build            # Create production build
npm start                # Run production build

# Dependencies
npm install              # Install from package.json
npm ci                   # Clean install (use package-lock.json)
npm list tailwindcss     # Check installed versions

# Cleaning
Remove-Item ".next" -Recurse -Force          # Clear build cache
Remove-Item "node_modules" -Recurse -Force   # Delete node modules
Remove-Item "package-lock.json" -Force       # Delete lock file

# Processes
Get-Process node | Stop-Process -Force       # Kill all Node processes
Get-NetTCPConnection -LocalPort 3000         # Check port usage
```

---

## 🚀 You're All Set!

### Your Configuration Status

✅ **Next.js**: 16.0.3 (App Router)
✅ **Tailwind CSS**: v4 (@tailwindcss/postcss)
✅ **PostCSS**: Configured with Tailwind plugin
✅ **globals.css**: Properly imported in layout.tsx
✅ **Brand colors**: Defined in config
✅ **Dev server**: Running on http://localhost:3000
✅ **Test page**: Available at http://localhost:3000/test

### Next Steps

1. Visit http://localhost:3000 to see homepage
2. Visit http://localhost:3000/test to verify Tailwind
3. Inspect elements (F12) to confirm Tailwind classes applied
4. Build test: `npm run build`
5. Start using ARGHYA brand colors in components

### Common Next.js + Tailwind Gotchas

1. **Forgot to import CSS** → CSS won't load
2. **Wrong content paths** → Tailwind doesn't generate CSS
3. **Using old Tailwind syntax** → Styles break
4. **Port 3000 conflicts** → Can't connect to dev server
5. **Cache not cleared** → Changes don't show

---

**Document Generated:** November 15, 2025
**Framework Versions:** Next.js 16 + Tailwind CSS v4
**Status:** ✅ Production Ready
