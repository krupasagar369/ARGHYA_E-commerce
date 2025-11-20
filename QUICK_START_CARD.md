# 🚀 ARGHYA Frontend - Quick Start & Troubleshooting Card

## ✅ YOUR SETUP IS WORKING

```
Status: ✓ Production Ready
Server: http://localhost:3000 (Running)
Build:  ✓ Compiling successfully (6.1s)
Errors: ✓ ZERO
```

---

## 📍 Key Files & Their Purpose

| File | Purpose | Status |
|------|---------|--------|
| `tailwind.config.js` | Tailwind config with brand colors | ✅ Correct |
| `postcss.config.js` | PostCSS plugin (@tailwindcss/postcss) | ✅ Correct |
| `src/app/globals.css` | Global styles with @layer directives | ✅ Correct |
| `src/app/layout.tsx` | Root layout with CSS import | ✅ Correct |
| `src/app/page.tsx` | Homepage (your content) | ✅ Ready |
| `src/app/test/page.tsx` | Test page (verify Tailwind) | ✅ Created |

---

## 🎨 ARGHYA Brand Colors (Copy-Paste Ready)

### In HTML/JSX

```jsx
// Primary button
<button className="bg-[#F47D31] text-white px-6 py-3 rounded">
  Click Me
</button>

// Navy header
<h1 className="text-[#0A1727] text-3xl font-bold">
  Title
</h1>

// Cream background
<div className="bg-[#E7D9AE] p-8 rounded">
  Content
</div>

// Purple secondary
<button className="bg-[#6F1F70] text-white px-6 py-3 rounded">
  Secondary
</button>

// Gold accent
<span className="text-[#EEBA67] font-bold">
  Special
</span>
```

### Color Reference

```
Brand Navy:   #0A1727  (Headers, primary text)
Brand Orange: #F47D31  (CTA buttons)
Brand Purple: #6F1F70  (Secondary buttons)
Brand Cream:  #E7D9AE  (Light backgrounds)
Brand Gold:   #EEBA67  (Highlights/badges)
```

---

## ⚡ Most Common Issues & Fixes

### Issue 1: Styles Not Showing

**Symptoms:** Page loads but no colors/styling visible

**Fix:**
```powershell
# Option 1: Hard refresh browser
Ctrl+Shift+R  (Windows/Linux)
Cmd+Shift+R   (Mac)

# Option 2: Clear cache
Remove-Item ".next" -Recurse -Force
npm run dev

# Option 3: Restart server
# Ctrl+C in terminal to stop
npm run dev
```

### Issue 2: "Port 3000 in use" Error

**Symptoms:** `Error: EADDRINUSE :::3000`

**Fix:**
```powershell
# Kill all Node processes
Get-Process node | Stop-Process -Force
Start-Sleep -Seconds 2

# Restart server
npm run dev

# Or use different port
npm run dev -- -p 3001
```

### Issue 3: Dev Server Won't Start

**Symptoms:** Terminal shows errors, page blank

**Fix:**
```powershell
# 1. Kill processes
Get-Process node | Stop-Process -Force

# 2. Clear cache
Remove-Item ".next" -Recurse -Force
Remove-Item ".turbo" -Recurse -Force -ErrorAction SilentlyContinue

# 3. Fresh start
npm run dev
```

### Issue 4: "Cannot find module" Error

**Symptoms:** Import errors in terminal or browser console

**Fix:**
```
Check your import paths:
  ✓ './globals.css'  (relative path)
  ✗ 'src/app/globals.css'  (absolute path)
  ✗ './app/globals.css'  (wrong - one level up)

In layout.tsx:
  import "./globals.css"  ← Correct
```

### Issue 5: Styles Disappear After Changes

**Symptoms:** Work for a bit, then stop

**Fix:**
```powershell
# Tailwind probably cached
Remove-Item ".next" -Recurse -Force

# Hard refresh browser
Ctrl+Shift+R

# Restart server if needed
# Ctrl+C then npm run dev
```

---

## 🧪 Test Tailwind is Working

1. **Go to test page:** `http://localhost:3000/test`
2. **Should see:**
   - ✓ Red background
   - ✓ White box centered
   - ✓ Blue heading
   - ✓ All 4 brand colors (orange, navy, purple, cream)
   - ✓ Responsive grid
   - ✓ Buttons with hover effects

3. **If NOT seeing colors:**
   - Check browser console: Press F12 → Console
   - Check for red error messages
   - Restart dev server (see fixes above)

---

## 📚 Full Documentation

### For Comprehensive Guide
📖 **TROUBLESHOOTING_GUIDE.md**
- 10 complete troubleshooting steps
- 30+ error messages with solutions
- Debugging commands
- Configuration verification

### For Quick Reference
📖 **MINIMAL_CONFIG_REFERENCE.md**
- 1-page config reference
- 5 most common mistakes
- Quick fixes
- Brand color usage

---

## 🔧 Essential Commands (Copy-Paste)

```powershell
# Development
npm run dev              # Start dev server
npm run dev -- -p 3001  # Use port 3001

# Building
npm run build            # Build for production
npm start                # Run production build

# Troubleshooting
Get-Process node | Stop-Process -Force          # Kill Node
Remove-Item ".next" -Recurse -Force             # Clear build
npm ci                                          # Fresh install
npm list tailwindcss                            # Check version

# Utilities
npm run lint             # Check code
npm run test             # Run tests
```

---

## 🎯 Quick Decision Tree

```
Problem?
  │
  ├─ Styles not showing
  │   └─ Ctrl+Shift+R (refresh) OR
  │       Remove-Item ".next" -Recurse -Force
  │
  ├─ Server won't start
  │   └─ Get-Process node | Stop-Process -Force
  │       npm run dev
  │
  ├─ Port 3000 in use
  │   └─ npm run dev -- -p 3001
  │
  ├─ Import errors
  │   └─ Check import path matches file location
  │
  └─ Everything broken
      └─ npm ci (clean install)
          Remove-Item ".next" -Recurse -Force
          npm run dev
```

---

## ✨ You're Ready!

### What's Working
- ✅ Next.js 16 with App Router
- ✅ Tailwind CSS v4 with @tailwindcss/postcss
- ✅ ARGHYA brand colors configured
- ✅ Global styles imported
- ✅ Dev server running
- ✅ Test page available

### What to Do Next
1. Visit `http://localhost:3000`
2. Visit `http://localhost:3000/test` to verify styles
3. Start using ARGHYA colors in your components
4. Build: `npm run build`

### Need Help?
1. Check browser console (F12)
2. Check terminal output
3. Read TROUBLESHOOTING_GUIDE.md
4. Read MINIMAL_CONFIG_REFERENCE.md

---

## 📞 When All Else Fails

**Step 1:** Kill everything
```powershell
Get-Process node | Stop-Process -Force
Remove-Item ".next" -Recurse -Force
Remove-Item "node_modules" -Recurse -Force
Remove-Item "package-lock.json" -Force
```

**Step 2:** Fresh install
```powershell
npm install
```

**Step 3:** Rebuild
```powershell
npm run build
npm run dev
```

**Step 4:** Test
```
Open: http://localhost:3000/test
Check: Colors visible? Console errors?
```

---

**Version:** Tailwind CSS v4 + Next.js 16 (App Router)
**Status:** ✅ Production Ready
**Last Updated:** November 15, 2025
