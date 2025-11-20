# Navigation Fixes - Complete Testing Guide

## Quick Start
- Dev server running at: `http://localhost:3000`
- All files compiled without errors ✅
- Ready for testing ✅

---

## Test Scenarios

### Scenario 1: Customer Login Redirect ✅
**Goal:** Verify customer login redirects to `/dashboard` (not `/`)

**Steps:**
1. Clear browser localStorage: `localStorage.clear()`
2. Visit `http://localhost:3000/login`
3. Switch to "Sign In" tab
4. Enter any email/password
5. Click "Sign In"

**Expected:**
- ✅ Redirects to `http://localhost:3000/dashboard`
- ✅ Page shows "Welcome, User!" 
- ✅ Reload page stays on dashboard
- ✅ No redirect loops

**Browser Console Commands:**
```javascript
// Check token was stored
console.log(localStorage.getItem('token'))  // Should show JWT token
console.log(localStorage.getItem('user'))   // Should show user object

// Verify token payload
const token = localStorage.getItem('token')
const payload = JSON.parse(atob(token.split('.')[1]))
console.log('Token expires:', new Date(payload.exp * 1000))
console.log('User roles:', payload.roles)
```

---

### Scenario 2: Admin Login Redirect ✅
**Goal:** Verify admin login redirects to `/admin/dashboard`

**Steps:**
1. Clear localStorage: `localStorage.clear()`
2. Visit `http://localhost:3000/admin/login`
3. Click "🔐 Admin Login" button (hardcoded credentials)
4. System sends: `admin@arghya.com` / `admin123`

**Expected:**
- ✅ Redirects to `http://localhost:3000/admin/dashboard`
- ✅ Admin panel shows with sidebar
- ✅ Page shows "Dashboard Overview"
- ✅ Reload page stays on admin dashboard
- ✅ No redirect loops

**Browser Console:**
```javascript
const token = localStorage.getItem('token')
const payload = JSON.parse(atob(token.split('.')[1]))
console.log('User roles:', payload.roles)  // Should include ROLE_ADMIN or ADMIN
```

---

### Scenario 3: Already Logged In - Redirect from Login Page ✅
**Goal:** If user is already logged in, they shouldn't see login page

**Steps:**
1. Complete Scenario 1 (login as customer)
2. Visit `http://localhost:3000/login`

**Expected:**
- ✅ Auto-redirects to `http://localhost:3000/dashboard`
- ✅ Does NOT show login form
- ✅ No loading delay or flashing

**Same for Admin:**
1. Complete Scenario 2 (login as admin)
2. Visit `http://localhost:3000/admin/login`

**Expected:**
- ✅ Auto-redirects to `http://localhost:3000/admin/dashboard`
- ✅ Does NOT show admin login form

---

### Scenario 4: Homepage Always Public ✅
**Goal:** Verify homepage never checks auth or redirects

**Steps:**
1. Clear localStorage: `localStorage.clear()` (logout)
2. Visit `http://localhost:3000/`

**Expected:**
- ✅ Shows homepage immediately
- ✅ No loading spinner
- ✅ No redirect
- ✅ Can see products, features, promotions
- ✅ Can click "Login" to go to `/login`

**Then:**
3. Complete Scenario 1 (login as customer)
4. Visit `http://localhost:3000/` again (while logged in)

**Expected:**
- ✅ Shows homepage (does NOT redirect to dashboard)
- ✅ Can view products while logged in
- ✅ Login button still available in header

---

### Scenario 5: Protected Routes Redirect ✅
**Goal:** Verify unauthorized access redirects correctly

**Steps - Part A (No Token):**
1. Clear localStorage: `localStorage.clear()`
2. Visit `http://localhost:3000/dashboard`

**Expected:**
- ✅ Redirects to `http://localhost:3000/login`
- ✅ Shows login page
- ✅ Does NOT show dashboard

**Steps - Part B (Admin Access):**
1. Clear localStorage: `localStorage.clear()`
2. Visit `http://localhost:3000/admin/dashboard`

**Expected:**
- ✅ Redirects to `http://localhost:3000/admin/login`
- ✅ Shows admin login page
- ✅ Does NOT show admin dashboard

---

### Scenario 6: Role-Based Access ✅
**Goal:** Verify admins can't access user routes as users

**Steps:**
1. Login as admin (Scenario 2)
2. Visit `http://localhost:3000/dashboard` (user dashboard)

**Expected:**
- ✅ Redirects to `http://localhost:3000/` (home)
- ✅ Admin dashboard not accessible to regular user route

**Reverse:**
3. Login as customer (Scenario 1)
4. Visit `http://localhost:3000/admin/dashboard`

**Expected:**
- ✅ Redirects to `http://localhost:3000/` (home)
- ✅ User dashboard not accessible to admin route

---

### Scenario 7: Token Expiry Handling ✅
**Goal:** Verify expired tokens are rejected

**Steps:**
1. Login as customer (Scenario 1)
2. Open browser DevTools Console
3. Run:
   ```javascript
   const token = localStorage.getItem('token')
   const parts = token.split('.')
   const payload = JSON.parse(atob(parts[1]))
   payload.exp = Math.floor(Date.now() / 1000) - 3600  // Expire 1 hour ago
   const newPayload = btoa(JSON.stringify(payload))
   const newToken = parts[0] + '.' + newPayload + '.' + parts[2]
   localStorage.setItem('token', newToken)
   ```
4. Reload page

**Expected:**
- ✅ Redirects to `http://localhost:3000/login`
- ✅ localStorage is cleared

---

## Browser DevTools Verification

### localStorage Contents - Logged In
```javascript
localStorage.getItem('token')    // JWT token starting with "eyJ..."
localStorage.getItem('user')     // JSON with user info
```

### localStorage Contents - Logged Out
```javascript
localStorage.getItem('token')    // null
localStorage.getItem('user')     // null
```

---

## Expected Results Summary

| Route | No Token | Logged In (User) | Logged In (Admin) |
|-------|----------|------------------|-------------------|
| `/` | Show home | Show home | Show home |
| `/login` | Show login | → `/dashboard` | → `/dashboard` |
| `/dashboard` | → `/login` | Show dashboard | → `/` |
| `/admin/login` | Show login | → `/dashboard` | → `/admin/dashboard` |
| `/admin/dashboard` | → `/admin/login` | → `/` | Show dashboard |

---

## Status: Ready for Testing! 🚀
