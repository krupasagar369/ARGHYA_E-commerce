# 🔴 ERROR MESSAGES DECODER - What Does Your Error Mean?

## Browser Shows "Unable to Connect"

### Cause 1: Dev Server Crashed
```
Terminal shows: (nothing, or error message)
Dev server stopped running
```

**Fix:**
```powershell
npm run dev
# If it fails, look at error message and go to that section below
```

### Cause 2: Wrong Port
```
You're visiting http://localhost:3000 but server on 3001
```

**Fix:**
```powershell
# Check where server is running
npm run dev  # Look at output, shows which port
# Visit that URL instead
```

### Cause 3: Firewall/Network
```
Server running but can't connect
```

**Fix:**
```powershell
# Try localhost
http://localhost:3000

# If still blocked, try different port
npm run dev -- -p 8080
http://localhost:8080
```

---

## Terminal Shows: "Cannot find module '@tailwindcss/postcss'"

### What It Means
Tailwind plugin not installed

### How to Fix
```powershell
npm install @tailwindcss/postcss

# If that doesn't work, clean install
npm ci
```

### Prevention
Keep package.json and package-lock.json in git

---

## Terminal Shows: "EADDRINUSE :::3000"

### What It Means
Port 3000 already in use by another process

### How to Fix

**Option 1: Kill the process**
```powershell
Get-Process node | Stop-Process -Force
npm run dev
```

**Option 2: Use different port**
```powershell
npm run dev -- -p 3001
# Visit http://localhost:3001
```

**Option 3: Find what's using port 3000**
```powershell
Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue |
  Select-Object -ExpandProperty OwningProcess |
  ForEach-Object { Get-Process -Id $_ }
# Kill it: Stop-Process -Id <PID> -Force
```

---

## Terminal Shows: "SyntaxError: Unexpected token"

### What It Means
You have a code syntax error (broken JavaScript)

### Examples

**Example 1: Missing closing brace**
```jsx
// ❌ WRONG
function Component() {
  return (
    <div>Hello</div>
  )
  // Missing closing }

// ✅ CORRECT
function Component() {
  return (
    <div>Hello</div>
  )
}
```

**Example 2: Missing closing parenthesis**
```jsx
// ❌ WRONG
export default function App(
  return <div>App</div>
)

// ✅ CORRECT
export default function App() {
  return <div>App</div>
}
```

**Example 3: Invalid import**
```jsx
// ❌ WRONG
import { Component, } from './Component'  // Trailing comma
import { Component from './Component'      // Missing closing brace

// ✅ CORRECT
import { Component } from './Component'
```

### How to Fix
1. Look at terminal - it shows file name and line number
2. Go to that file and look at that line
3. Check for missing: `}`, `)`, `]`, `;`
4. Save file and dev server auto-reloads

---

## Browser Shows Blank Page / No Content

### Cause 1: Component Not Returning JSX
```jsx
// ❌ WRONG
export default function Home() {
  const title = "Hello"
  // Forgot return statement!
}

// ✅ CORRECT
export default function Home() {
  const title = "Hello"
  return <h1>{title}</h1>
}
```

### Cause 2: Render Error (Wrong Component)
```jsx
// ❌ WRONG
import Component from './component.jsx'  // File is 'Component.jsx'

// ✅ CORRECT
import Component from './Component'  // Match exact case
```

### Cause 3: Layout Issue
```
layout.tsx doesn't have {children}
```

```tsx
// ❌ WRONG
export default function RootLayout() {
  return <html><body></body></html>
  // Forgot {children}
}

// ✅ CORRECT
export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>
}
```

### How to Fix
1. Open browser console: F12 → Console
2. Look for red error messages
3. Fix the error shown
4. Page will auto-refresh

---

## Browser Shows Colored Error Box (React Error)

### Example
```
Error: Cannot read property 'map' of undefined
  in ProductList (components/ProductList.jsx:42)
```

### What It Means
JavaScript error in your component

### Common Causes

**Cause 1: Using undefined variable**
```jsx
// ❌ WRONG
export function ProductList() {
  return (
    <ul>
      {products.map(p => <li key={p.id}>{p.name}</li>)}
    </ul>
  )
  // 'products' not defined!
}

// ✅ CORRECT
export function ProductList({ products }) {
  return (
    <ul>
      {products.map(p => <li key={p.id}>{p.name}</li>)}
    </ul>
  )
}
```

**Cause 2: Trying to use method on wrong type**
```jsx
// ❌ WRONG
const data = "hello"
data.map(x => x)  // Can't map a string

// ✅ CORRECT
const data = ["hello", "world"]
data.map(x => x)  // Can map an array
```

**Cause 3: Missing dependency in useEffect**
```jsx
// ❌ WRONG
useEffect(() => {
  console.log(count)
}, [])  // count not in dependencies!

// ✅ CORRECT
useEffect(() => {
  console.log(count)
}, [count])  // Add to dependencies
```

### How to Fix
1. Read the error message carefully
2. Go to the file/line shown
3. Check if variable is defined
4. Check if you're calling method on right type
5. Fix and save

---

## Terminal Shows: "Module not found: Can't resolve..."

### What It Means
Import path is wrong

### Examples

**Example 1: Wrong path**
```jsx
// ❌ WRONG - file is in different folder
import Component from './Component'  // Looking in wrong place

// ✅ CORRECT
import Component from '../components/Component'
```

**Example 2: Case sensitivity**
```jsx
// ❌ WRONG
import { Component } from './component'  // File is Component.jsx

// ✅ CORRECT
import { Component } from './Component'
```

**Example 3: Missing file extension in export**
```jsx
// ❌ WRONG - no default export
export const Component = () => <div>Hi</div>

// In another file:
import Component from './Component'  // Won't work!

// ✅ CORRECT
export default Component
// or
export const Component = () => <div>Hi</div>
// and import it as:
import { Component } from './Component'
```

### How to Fix
1. Terminal shows exact path it's looking for
2. Check if file exists at that path
3. Check file name matches (case-sensitive!)
4. Check file extension
5. Check folder structure

---

## Browser Console Shows: "Failed to fetch ..."

### What It Means
API call failed or resource not found

### Common Causes

**Cause 1: Wrong API URL**
```jsx
// ❌ WRONG
fetch('/api/products')  // API not at this URL

// ✅ CORRECT
fetch('http://localhost:3000/api/products')
// or
fetch('/api/v1/products')  // Correct path
```

**Cause 2: CORS Error**
```
No 'Access-Control-Allow-Origin' header
```

This happens when your frontend and backend are on different domains.
Check your backend configuration.

**Cause 3: Resource Missing**
```
404 Not Found: /banner.jpg
```

File doesn't exist at that path.
```powershell
# Add file to public folder
public/banner.jpg  # Now accessible as /banner.jpg
```

### How to Fix
1. Check browser console for exact error
2. Check API URL is correct
3. Check file path is correct
4. Verify backend is running
5. Check CORS settings if calling external API

---

## Dev Server Shows: "⨯ Unable to acquire lock"

### What It Means
Another instance of Next.js is running

### How to Fix
```powershell
# Kill all Node processes
Get-Process node | Stop-Process -Force
Start-Sleep -Seconds 2

# Try again
npm run dev
```

---

## Build Command Returns: "Error: Build failed"

### What It Means
Production build failed (code has errors)

### How to Fix
```powershell
# Look at the error message, it tells you what's wrong
npm run build

# Fix the error shown
# Try again
npm run build
```

Common errors:
- TypeScript type errors
- Missing components/imports
- JSX syntax errors

All need to be fixed before build works.

---

## Tailwind Styles Not Showing

### Cause 1: CSS not imported in layout.tsx

**Check:**
```tsx
// Top of src/app/layout.tsx
import "./globals.css";  // ← MUST be here

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  )
}
```

**If missing:**
```powershell
# Add the import line
# Save file
# Dev server auto-reloads
```

### Cause 2: Content paths wrong

**Check tailwind.config.js:**
```javascript
content: [
  './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  './src/app/**/*.{js,ts,jsx,tsx,mdx}',  // ← Must include /app
]
```

**If /app missing:**
```powershell
# Add it
# Clear cache
Remove-Item ".next" -Recurse -Force
# Restart
npm run dev
```

### Cause 3: Cache not cleared

**Fix:**
```powershell
Remove-Item ".next" -Recurse -Force
npm run dev

# Hard refresh in browser
Ctrl+Shift+R
```

### Cause 4: Dev server not restarted

**Fix:**
```powershell
# Ctrl+C to stop server
# npm run dev to restart
```

---

## Color Reference Quick Check

### If ARGHYA Colors Not Showing

**Check 1: Hex codes correct**
```jsx
// ✓ Correct
<div className="bg-[#F47D31]">Orange</div>

// ✗ Wrong
<div className="bg-[F47D31]">Orange</div>  // Missing #
<div className="bg-[#F47D3]">Orange</div>   // Typo
```

**Check 2: Are other colors showing?**
```jsx
// If these work, Tailwind is fine
<div className="bg-red-500">Red</div>
<div className="bg-blue-500">Blue</div>

// If these don't work, Tailwind not loading
// See "Tailwind Styles Not Showing" above
```

**Check 3: Custom colors defined?**
```javascript
// In tailwind.config.js
colors: {
  'brand-orange': '#F47D31',  // ← Added?
  'brand-navy': '#0A1727',
}
```

If not there, add them!

---

## Error Happens Only in Production Build

### What It Means
Problem doesn't show in dev, but npm run build fails

### Common Causes

**Cause 1: TypeScript errors**
```
Dev ignores some TypeScript errors
Build doesn't - it's strict
```

**Cause 2: Missing components**
```
Importing component that doesn't exist
Works in dev if file is open, fails in build
```

**Cause 3: Runtime errors**
```
Code works in dev, breaks in build with optimization
```

### How to Fix
```powershell
# Run build locally to see errors
npm run build

# Read error message carefully
# It shows file and line number

# Fix the error
# Try building again
npm run build
```

---

## Quick Error Decision Tree

```
Error Occurs?
  │
  ├─ "Cannot find module"
  │   └─ Wrong import path → Fix path or rename file
  │
  ├─ "Cannot read property X of undefined"
  │   └─ Variable not defined → Add variable or check spelling
  │
  ├─ "SyntaxError: Unexpected token"
  │   └─ Code syntax error → Find missing }, ), ], or ;
  │
  ├─ "EADDRINUSE"
  │   └─ Port in use → Kill process or use different port
  │
  ├─ Blank page
  │   └─ Component not returning JSX → Add return statement
  │
  ├─ Colors not showing
  │   └─ CSS not loaded → Check import or clear cache
  │
  ├─ 404 on image
  │   └─ File missing → Add to public/ folder
  │
  └─ Can't figure it out
      └─ Read the error message!
         It tells you what's wrong and where
```

---

## 🆘 Still Stuck?

### Step 1: Read the Error Carefully
Most errors tell you exactly what's wrong and where.

### Step 2: Check These Files
1. Terminal output (red text = error)
2. Browser console (F12 → Console tab)
3. Browser network tab (F12 → Network tab)
4. VS Code problems panel (Ctrl+Shift+M)

### Step 3: Search for Exact Error
Copy the error message and search:
- Stack Overflow
- Next.js GitHub issues
- Tailwind CSS docs

### Step 4: Check Documentation
- TROUBLESHOOTING_GUIDE.md (comprehensive)
- MINIMAL_CONFIG_REFERENCE.md (quick ref)
- QUICK_START_CARD.md (commands)

### Step 5: Clean Install
```powershell
Get-Process node | Stop-Process -Force
Remove-Item ".next" -Recurse -Force
Remove-Item "node_modules" -Recurse -Force
Remove-Item "package-lock.json" -Force
npm install
npm run dev
```

---

**Version:** Tailwind CSS v4 + Next.js 16 (App Router)
**Last Updated:** November 15, 2025
