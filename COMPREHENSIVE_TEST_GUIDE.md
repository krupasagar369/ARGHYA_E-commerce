# Comprehensive Test Guide - ARGHYA Frontend

## ✅ Navigation & Scrolling Test Suite

### 1. **Homepage Scrolling Tests** (Critical)

#### Test 1.1: Scroll Homepage Without Issues
- **Location**: http://localhost:3000/
- **Steps**:
  1. Open browser to http://localhost:3000/
  2. Scroll down through all sections (Hero → Features → Products → Occasions → Promotions → Contact → FAQ)
  3. Scroll back up to top
  4. Verify no unexpected redirects occur
- **Expected Result**: 
  - ✅ Page scrolls smoothly
  - ✅ No redirects triggered
  - ✅ No "Access Denied" messages
  - ✅ All sections visible with proper styling
  - ✅ No login page appears

#### Test 1.2: Click Sign-In Button from Homepage Header
- **Location**: http://localhost:3000/
- **Steps**:
  1. Look at top-right header icons
  2. Click the user icon (rightmost icon in header)
  3. Browser should navigate to /login
- **Expected Result**:
  - ✅ Redirects to http://localhost:3000/login
  - ✅ Login form displayed
  - ✅ No infinite redirect loops
  - ✅ Page loads in < 2 seconds

#### Test 1.3: Verify All Homepage Sections Load
- **Location**: http://localhost:3000/
- **Sections to Check**:
  1. TopbarSlider (rotating slogans at top) - ✅
  2. Header (logo, search, icons) - ✅
  3. Navbar (menu with dropdowns) - ✅
  4. CarouselSection (banner images) - ✅
  5. FeaturesSection (6 feature cards) - ✅
  6. ProductShowcaseSection (product grid) - ✅
  7. OccasionsSection (occasion cards) - ✅
  8. PromotionalSection (category cards) - ✅
  9. ContactSection (contact form) - ✅
  10. FAQSection - ✅
  11. Footer - ✅
- **Expected Result**:
  - ✅ All sections render without errors
  - ✅ No console errors (except image 404s which are expected)
  - ✅ Proper spacing and styling
  - ✅ All buttons clickable

---

### 2. **Customer Login Flow Tests**

#### Test 2.1: Login as Customer (Regular User)
- **Location**: http://localhost:3000/login
- **Credentials**: Use any valid customer account or test credentials
- **Steps**:
  1. Navigate to /login page
  2. Enter customer email and password
  3. Click "Sign In"
  4. Wait for redirect
- **Expected Result**:
  - ✅ Login succeeds
  - ✅ Redirects to `http://localhost:3000/dashboard`
  - ✅ NOT to `/` (homepage)
  - ✅ NOT to `/admin/dashboard` (admin panel)
  - ✅ Token stored in localStorage under key 'token'
  - ✅ User info stored in localStorage under key 'user'

#### Test 2.2: Already Logged In - Visit /login
- **Prerequisite**: Must be logged in as customer
- **Location**: http://localhost:3000/dashboard
- **Steps**:
  1. Ensure you're logged in (visit /dashboard first)
  2. Manually navigate to http://localhost:3000/login in address bar
  3. Page should auto-redirect
- **Expected Result**:
  - ✅ Auto-redirects from /login to /dashboard
  - ✅ No login form visible
  - ✅ Redirect happens instantly (< 500ms)

#### Test 2.3: Customer Dashboard Access
- **Location**: http://localhost:3000/dashboard
- **Prerequisite**: Must be logged in as customer
- **Steps**:
  1. Login as customer (Test 2.1)
  2. Should automatically be on /dashboard
  3. Verify dashboard content loads
  4. Refresh page (F5)
- **Expected Result**:
  - ✅ Dashboard shows customer content
  - ✅ Page persists after refresh
  - ✅ Auth check passes
  - ✅ No redirect to /login
  - ✅ Token still valid in localStorage

---

### 3. **Admin Login Flow Tests**

#### Test 3.1: Login as Admin
- **Location**: http://localhost:3000/admin/login
- **Credentials**: 
  - Email: `admin@arghya.com`
  - Password: `admin123`
- **Steps**:
  1. Navigate to http://localhost:3000/admin/login
  2. Click "🔐 Admin Login" button
  3. Wait for authentication
  4. Should redirect to admin dashboard
- **Expected Result**:
  - ✅ Login succeeds
  - ✅ Redirects to `http://localhost:3000/admin/dashboard`
  - ✅ NOT to `/dashboard` (customer dashboard)
  - ✅ Token stored with ROLE_ADMIN in payload
  - ✅ Admin panel visible with sidebar menu

#### Test 3.2: Admin Already Logged In - Visit /admin/login
- **Prerequisite**: Must be logged in as admin
- **Steps**:
  1. Login as admin (Test 3.1)
  2. Manually navigate to http://localhost:3000/admin/login
  3. Page should auto-redirect
- **Expected Result**:
  - ✅ Auto-redirects from /admin/login to /admin/dashboard
  - ✅ No login form visible
  - ✅ Redirect happens instantly

#### Test 3.3: Admin Dashboard Access
- **Location**: http://localhost:3000/admin/dashboard
- **Prerequisite**: Must be logged in as admin
- **Steps**:
  1. Login as admin (Test 3.1)
  2. Should be on /admin/dashboard
  3. Verify admin dashboard content
  4. Refresh page
- **Expected Result**:
  - ✅ Admin dashboard shows stats and controls
  - ✅ Sidebar menu visible with all admin options
  - ✅ Page persists after refresh
  - ✅ No redirect to /login

---

### 4. **Security & Protection Tests**

#### Test 4.1: Access Dashboard Without Login
- **Steps**:
  1. Open new private/incognito window
  2. Navigate directly to http://localhost:3000/dashboard
  3. NO login in localStorage
- **Expected Result**:
  - ✅ Auto-redirects to /login
  - ✅ Login form displayed
  - ✅ Cannot access dashboard content

#### Test 4.2: Access Admin Dashboard Without Login
- **Steps**:
  1. Open new private/incognito window
  2. Navigate directly to http://localhost:3000/admin/dashboard
  3. NO login in localStorage
- **Expected Result**:
  - ✅ Auto-redirects to /admin/login
  - ✅ Cannot access admin panel

#### Test 4.3: Access Admin as Non-Admin Customer
- **Steps**:
  1. Login as regular customer
  2. Manually navigate to http://localhost:3000/admin/dashboard
  3. Try to access /admin/* routes
- **Expected Result**:
  - ✅ Access denied / redirects to / or /login
  - ✅ Cannot access admin panel
  - ✅ No error messages shown (graceful redirect)

#### Test 4.4: Expired Token Handling
- **Prerequisites**: Have a token in localStorage
- **Steps**:
  1. Login as customer/admin
  2. Open DevTools Console
  3. Manually modify localStorage token to expire: `localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE2MDAwMDAwMDB9.test')`
  4. Refresh page
  5. Try to access dashboard
- **Expected Result**:
  - ✅ Token rejected as expired
  - ✅ Redirects to /login
  - ✅ localStorage cleared of invalid token

---

### 5. **No Redirect Loop Tests**

#### Test 5.1: Homepage Doesn't Redirect to Login
- **Location**: http://localhost:3000/
- **Steps**:
  1. Open http://localhost:3000/
  2. Open DevTools → Network tab
  3. Verify homepage loads without redirect chains
- **Expected Result**:
  - ✅ Only 1 request to `/` 
  - ✅ Status: 200 OK
  - ✅ No redirect chains (301, 302, etc.)

#### Test 5.2: Browser Back Button Works
- **Steps**:
  1. Login to dashboard
  2. Click back button multiple times
  3. Should show previous pages (not get stuck)
- **Expected Result**:
  - ✅ Back button works normally
  - ✅ Can navigate through history
  - ✅ No infinite redirect loops

#### Test 5.3: Logout and Redirect
- **Steps**:
  1. Login to dashboard/admin
  2. Find and click Logout button
  3. Should redirect to login page
  4. Verify localStorage is cleared
- **Expected Result**:
  - ✅ Logout works
  - ✅ Redirects appropriately
  - ✅ Token/user removed from localStorage
  - ✅ Cannot access dashboard after logout

---

### 6. **Sign-In Button Functionality Tests**

#### Test 6.1: Header User Icon Links to Login
- **Location**: http://localhost:3000/
- **Steps**:
  1. On homepage, look at top-right header
  2. Click user icon (rightmost icon)
  3. Should navigate to login
- **Expected Result**:
  - ✅ Navigates to /login
  - ✅ Link works from any page
  - ✅ Loading time < 1s

#### Test 6.2: Login Form Displays Correctly
- **Location**: http://localhost:3000/login
- **Steps**:
  1. Navigate to /login
  2. Verify form elements visible:
     - Email input
     - Password input
     - Sign In button
     - Sign Up toggle
- **Expected Result**:
  - ✅ All form elements visible
  - ✅ Input fields functional
  - ✅ Proper styling applied

#### Test 6.3: Sign-Up Form Works
- **Location**: http://localhost:3000/login
- **Steps**:
  1. Navigate to /login
  2. Click "Sign Up" tab
  3. Fill in required fields (name, email, password, confirm password)
  4. Click Sign Up
- **Expected Result**:
  - ✅ Sign up form displays
  - ✅ Password validation works
  - ✅ Registration succeeds
  - ✅ Redirects to /dashboard after signup

---

### 7. **Route Structure Tests**

#### Test 7.1: /dashboard Route Redirect
- **Location**: http://localhost:3000/dashboard
- **Prerequisites**: Logged in as customer
- **Steps**:
  1. Login as customer
  2. Navigate to /dashboard directly
  3. Should redirect to /user/dashboard OR show dashboard content
- **Expected Result**:
  - ✅ Either:
    - ✅ Redirects to /user/dashboard, OR
    - ✅ Shows customer dashboard at /dashboard
  - ✅ No 404 errors

#### Test 7.2: /user/dashboard Route
- **Location**: http://localhost:3000/user/dashboard
- **Prerequisites**: Logged in as customer
- **Steps**:
  1. Login as customer
  2. Navigate to /user/dashboard
  3. Should show customer dashboard
- **Expected Result**:
  - ✅ Displays customer dashboard
  - ✅ Auth check passes
  - ✅ No redirect to /login

---

### 8. **Browser Console Tests**

#### Test 8.1: Check Console for Errors
- **Steps**:
  1. Open DevTools → Console tab
  2. Login and navigate through pages
  3. Check for error messages
- **Expected Result**:
  - ✅ No "Cannot find module" errors
  - ✅ No "token undefined" errors  
  - ✅ No redirect loop warnings
  - ✅ (Image 404s are OK - not critical)

#### Test 8.2: Verify Token in localStorage
- **Steps**:
  1. Login as customer/admin
  2. Open DevTools → Console
  3. Run: `localStorage.getItem('token')`
  4. Should print JWT token
- **Expected Result**:
  - ✅ Returns long JWT token string
  - ✅ Token has 3 parts (separated by dots)
  - ✅ Can decode payload: `atob(token.split('.')[1])`

#### Test 8.3: Decode JWT Payload
- **Steps**:
  1. After login, open DevTools → Console
  2. Run this:
     ```javascript
     const token = localStorage.getItem('token')
     const payload = JSON.parse(atob(token.split('.')[1]))
     console.log(payload)
     ```
  3. Check the output
- **Expected Result**:
  - ✅ Shows JSON object with:
    - `exp` (expiry timestamp)
    - `roles` (array with ROLE_ADMIN for admins, or user role for customers)
    - `sub` (subject/user ID)
    - Other user claims

---

## 📋 Component Files Status

### Home Page Components (No Auth Checks)
- ✅ `src/app/page.tsx` - PUBLIC, no redirects
- ✅ `src/components/home/TopbarSlider.jsx` - No auth
- ✅ `src/components/home/CarouselSection.jsx` - No auth
- ✅ `src/components/home/FeaturesSection.jsx` - No auth
- ✅ `src/components/home/ProductShowcaseSection.jsx` - No auth
- ✅ `src/components/home/OccasionsSection.jsx` - No auth
- ✅ `src/components/home/PromotionalSection.jsx` - No auth
- ✅ `src/components/home/ContactSection.jsx` - No auth
- ✅ `src/components/layout/Header.jsx` - Sign-in button works
- ✅ `src/components/layout/Navbar.jsx` - Menu navigation

### Login Pages (With Auth Checks)
- ✅ `src/app/login/page.jsx` - Auto-redirect if logged in
- ✅ `src/app/admin/login/page.jsx` - Auto-redirect if admin logged in

### Protected Pages (With Auth Checks)
- ✅ `src/app/user/dashboard/page.jsx` - Auth required
- ✅ `src/app/admin/dashboard/page.jsx` - Admin only
- ✅ `src/app/admin/layout.jsx` - Protects all /admin/* routes

### Utility Components (Not Used on Main Routes)
- ℹ️ `src/components/ProtectedRoute.jsx` - Not in use
- ℹ️ `src/components/ProductList.jsx` - Not in use (has old logic)

---

## 🔍 What to Look For

### ✅ Good Signs
- Pages load without errors
- Redirects happen smoothly
- Login works for both customer and admin
- Already-logged-in users can't revisit login page
- Scrolling homepage doesn't trigger redirects
- Browser back button works normally
- localStorage has correct token and user data

### ❌ Problems to Avoid
- Infinite redirect loops
- Getting stuck on login page
- Redirecting to / after login (should be to /dashboard or /admin/dashboard)
- Scrolling triggering page redirects
- 403 errors on homepage
- Token validation errors in console
- Multiple redirect chains

---

## 📊 Summary

**Total Tests**: 24 test scenarios
- Homepage & Scrolling: 3 tests
- Customer Login: 3 tests
- Admin Login: 3 tests
- Security: 4 tests
- No Redirect Loops: 3 tests
- Sign-In Button: 3 tests
- Route Structure: 2 tests
- Console Verification: 3 tests

**Expected Result**: ALL tests should PASS ✅

---

## 🚀 Quick Test Checklist

- [ ] Homepage scrolls without redirects
- [ ] Sign-in button works from homepage header
- [ ] Customer login redirects to /dashboard (not /)
- [ ] Admin login redirects to /admin/dashboard
- [ ] Already logged-in users can't access login pages
- [ ] Unlogged users get redirected from /dashboard
- [ ] Token is stored in localStorage with key 'token'
- [ ] No console errors (except image 404s)
- [ ] Back button works normally
- [ ] No infinite redirect loops

---

## 🎯 Final Status

**Dev Server**: Running on http://localhost:3000
**All Code Changes**: ✅ DEPLOYED
**Ready for Testing**: ✅ YES

