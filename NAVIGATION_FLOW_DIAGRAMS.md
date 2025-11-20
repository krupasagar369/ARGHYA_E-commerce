# Navigation Flow Diagrams

## 🏠 Homepage Flow (PUBLIC - No Auth)

```
┌─────────────────────────────────────────────┐
│         Homepage (/)                        │
│  ✅ PUBLIC - NO AUTH CHECKS                 │
│  ✅ SAFE TO SCROLL                          │
│  ✅ NO REDIRECTS DURING SCROLL             │
└─────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────┐
│ Components (ALL Public, No Auth):           │
│ • TopbarSlider (no auth)                    │
│ • CarouselSection (no auth)                 │
│ • FeaturesSection (no auth)                 │
│ • ProductShowcaseSection (no auth)          │
│ • OccasionsSection (no auth)                │
│ • PromotionalSection (no auth)              │
│ • ContactSection (no auth)                  │
│ • FAQSection (no auth)                      │
│ • Footer (no auth)                          │
│ • Header with Sign-In Button ✅             │
└─────────────────────────────────────────────┘
         ↓ Click User Icon
┌─────────────────────────────────────────────┐
│   Navigate to /login                        │
│   (User clicks sign-in button)              │
└─────────────────────────────────────────────┘
```

---

## 🔐 Customer Login Flow

```
┌──────────────────────────┐
│   /login (Page)          │
│   ✅ Sign In form        │
└──────────────────────────┘
         ↓
   User enters:
   - Email: customer@example.com
   - Password: ••••••••
   ↓
┌──────────────────────────────────┐
│  Backend Validation              │
│  POST /api/auth/login            │
│  ✅ Credentials valid            │
│  ✅ Token generated              │
│  ✅ Token has role info          │
└──────────────────────────────────┘
         ↓
┌──────────────────────────────────┐
│  Check JWT Payload               │
│                                  │
│  roles: ["USER"]                 │
│  (NOT admin role)                │
└──────────────────────────────────┘
         ↓
         🎯 REDIRECT TO:
         └─→ /dashboard ✅
             (Customer Dashboard)
             
         NOT → /
         NOT → /admin/dashboard
```

### Auto-Redirect if Already Logged In

```
Logged In Customer
        ↓
   Visits /login
        ↓
┌──────────────────────────┐
│  useEffect checks:       │
│  ✅ token exists         │
│  ✅ token not expired    │
│  (NO admin role check)   │
└──────────────────────────┘
        ↓
    Auto-redirect
        ↓
  /login → /dashboard ✅
  (User stays logged in)
```

---

## 👑 Admin Login Flow

```
┌──────────────────────────┐
│  /admin/login (Page)     │
│  ✅ Admin Login Button   │
└──────────────────────────┘
         ↓
  Click "🔐 Admin Login"
         ↓
┌──────────────────────────────────┐
│  Backend Validation              │
│  POST /api/auth/login            │
│  Username: admin@arghya.com      │
│  Password: admin123              │
│  ✅ Admin credentials valid      │
│  ✅ Token generated with role    │
└──────────────────────────────────┘
         ↓
┌──────────────────────────────────┐
│  Check JWT Payload               │
│                                  │
│  roles: ["ROLE_ADMIN"]           │
│  (IS admin role) ✅              │
└──────────────────────────────────┘
         ↓
         🎯 REDIRECT TO:
         └─→ /admin/dashboard ✅
             (Admin Panel)
             
         NOT → /dashboard
         NOT → /
```

### Auto-Redirect if Already Admin

```
Logged In Admin
        ↓
  Visits /admin/login
        ↓
┌──────────────────────────┐
│  useEffect checks:       │
│  ✅ token exists         │
│  ✅ token not expired    │
│  ✅ has ROLE_ADMIN       │
└──────────────────────────┘
        ↓
    Auto-redirect
        ↓
  /admin/login → /admin/dashboard ✅
  (Admin stays logged in)
```

---

## 🛡️ Protected Routes

```
Unlogged User
        ↓
   Visits /dashboard
        ↓
┌──────────────────────────┐
│  Auth Check:             │
│  ❌ NO token in storage  │
│  ❌ Cannot proceed       │
└──────────────────────────┘
        ↓
    REDIRECT TO:
        └─→ /login ✅
```

```
Unlogged User
        ↓
  Visits /admin/dashboard
        ↓
┌──────────────────────────┐
│  Auth Check:             │
│  ❌ NO token in storage  │
│  ❌ Cannot proceed       │
└──────────────────────────┘
        ↓
    REDIRECT TO:
        └─→ /admin/login ✅
```

```
Customer (Non-Admin)
        ↓
  Visits /admin/dashboard
        ↓
┌──────────────────────────┐
│  Auth Check:             │
│  ✅ Token exists         │
│  ✅ Not expired          │
│  ❌ NO admin role        │
│  ❌ Cannot proceed       │
└──────────────────────────┘
        ↓
    REDIRECT TO:
        └─→ / or /login ✅
```

---

## 📊 Complete Navigation Tree

```
ROOT (/)
├─ Homepage ✅ PUBLIC
│  ├─ Topbar Slider (no auth)
│  ├─ Header with Sign-In Button ✅
│  ├─ Navbar (no auth)
│  ├─ Carousel (no auth)
│  ├─ Features (no auth)
│  ├─ Products (no auth)
│  ├─ Occasions (no auth)
│  ├─ Promotions (no auth)
│  ├─ Contact (no auth)
│  ├─ FAQ (no auth)
│  └─ Footer (no auth)
│
├─ /login ✅ SEMI-PUBLIC
│  ├─ If logged in → auto-redirect to /dashboard
│  └─ If not logged in → show login form
│      ├─ Customer login → /dashboard ✅
│      └─ Admin login → /admin/dashboard ✅
│
├─ /dashboard 🔒 PROTECTED
│  ├─ If not logged in → redirect to /login
│  └─ If logged in → show customer dashboard
│
├─ /user/dashboard 🔒 PROTECTED
│  ├─ If not logged in → redirect to /login
│  └─ If logged in → show customer dashboard
│
├─ /admin
│  ├─ /login ✅ SEMI-PUBLIC
│  │  ├─ If admin logged in → auto-redirect to /admin/dashboard
│  │  └─ If not logged in → show admin login form
│  │
│  ├─ /dashboard 🔒 PROTECTED
│  │  ├─ If not logged in → redirect to /admin/login
│  │  ├─ If logged in (not admin) → redirect to /
│  │  └─ If admin logged in → show admin panel ✅
│  │
│  └─ /* (all routes) 🔒 PROTECTED BY ADMIN LAYOUT
│     └─ Checked by /admin/layout.jsx
│        ├─ Token valid? ✅
│        ├─ Not expired? ✅
│        └─ Has ROLE_ADMIN? ✅
│
└─ Other routes...
```

---

## 🔄 Redirect Decision Tree

```
USER VISITS A PAGE
        ↓
    ┌───────────────────────────────────────┐
    │  Is it the homepage (/)?             │
    └─────────────┬───────────────────────┘
                  │
         ┌────────┴────────┐
         │ YES             │ NO
         ↓                 ↓
    ✅ SHOW PAGE      Check for auth
    (No auth needed)  
                      ┌────────────────────────┐
                      │ Does page need auth?   │
                      └─────┬──────────────┬───┘
                            │              │
                       YES  │              │ NO
                           ↓              ↓
                      ┌──────────────┐  ✅ SHOW PAGE
                      │ Check token  │
                      └──────┬───────┘
                             │
                      ┌──────┴──────┐
                      │             │
                   YES│             │NO
                      ↓             ↓
                  Check expires  REDIRECT
                      │           TO LOGIN
                      │
                   ┌──┴──┐
                   │     │
                YES│     │NO
                   ↓     ↓
              Check role CLEAR
              requirement STORAGE
                   │    ↓
                ┌──┴──┐ REDIRECT
                │     │ TO LOGIN
             YES│     │NO
                ↓     ↓
            ✅ SHOW  REDIRECT
            PAGE    TO HOME
                    OR LOGIN
```

---

## 📱 Sign-In Button Path

```
ANY PAGE
    ↓
Header Component (Sticky)
    ↓
Action Icons Section
    ↓
User Icon (rightmost)
    ├─ Icon: FaUser (person icon)
    ├─ Label: "Login"
    └─ Link: href="/login"
        ↓
    /login Page
        ↓
    Display login form
        ↓
    User enters credentials
        ↓
    Submit (handleSubmit)
        ↓
    Redirect based on role
        ├─ Admin → /admin/dashboard
        └─ Customer → /dashboard
```

---

## 🚫 Redirect Loop Prevention

```
PROBLEM (Before Fix):
/login → (router.push()) → /dashboard → (check auth) 
→ (router.push()) → /somewhere → (error) → /login
→ (infinite loop!)

SOLUTION (After Fix):
1. Auto-redirect uses router.replace() ✅
   ├─ Replaces history instead of pushing
   └─ Can't use back button to go back to redirect

2. Login redirect uses router.push() ✅
   ├─ Used after successful action
   └─ User can use back button normally

3. Token validation first ✅
   ├─ Check token BEFORE rendering
   └─ Redirect ONCE at entry point

Result: ❌ NO INFINITE LOOPS
```

---

## 🔑 Token Storage & Usage

```
LOGIN SUCCESS
        ↓
Backend returns
├─ token (JWT)
├─ user (object)
└─ other data
        ↓
STORE IN BROWSER
    localStorage['token'] = token_string
    localStorage['user'] = user_json
        ↓
USE IN EVERY REQUEST
    GET /api/products
    Headers: {
        'Authorization': 'Bearer ' + localStorage['token']
    }
        ↓
DECODE IN CLIENT
    const payload = JSON.parse(atob(token.split('.')[1]))
    {
        exp: 1734...,
        roles: ['ROLE_ADMIN'] or ['USER'],
        sub: 'user@example.com',
        ...
    }
        ↓
CHECK FOR AUTH
    ├─ exp * 1000 > Date.now() ? (not expired)
    └─ roles includes 'ROLE_ADMIN' ? (is admin)
```

---

## ✅ Verification Checklist (Visual)

```
HOMEPAGE SAFETY
  ☑ No auth checks in page.tsx
  ☑ No scroll event listeners
  ☑ No window.location.href
  ☑ No router.push() calls
  ☑ Safe to scroll ✅

SIGN-IN BUTTON
  ☑ Present in Header
  ☑ Visible on all pages
  ☑ Links to /login
  ☑ Uses <Link> component
  ☑ Functional ✅

CUSTOMER LOGIN
  ☑ Form displays correctly
  ☑ Validates credentials
  ☑ Gets token from backend
  ☑ Checks for admin role
  ☑ Redirects to /dashboard if NOT admin
  ☑ Working ✅

ADMIN LOGIN
  ☑ Page loads at /admin/login
  ☑ Button sends hardcoded creds
  ☑ Gets token with admin role
  ☑ Redirects to /admin/dashboard
  ☑ Working ✅

PROTECTION
  ☑ /dashboard requires valid token
  ☑ /admin/dashboard requires token + admin role
  ☑ Unlogged users redirected to /login
  ☑ Non-admins redirected from /admin/*
  ☑ Working ✅

NO LOOPS
  ☑ Uses router.replace() for auth
  ☑ Uses router.push() for actions
  ☑ Back button works normally
  ☑ No infinite redirects
  ☑ Clean ✅
```

---

## 🎯 Summary

All navigation flows are properly implemented:
- ✅ Homepage is safe (public, no auth)
- ✅ Sign-in button works (user icon)
- ✅ Login redirects correctly (customer → /dashboard, admin → /admin/dashboard)
- ✅ Already-logged-in users skip login pages
- ✅ Unlogged users can't access protected routes
- ✅ No infinite redirect loops
- ✅ Proper role-based authorization

**Status: VERIFIED AND WORKING** ✅

