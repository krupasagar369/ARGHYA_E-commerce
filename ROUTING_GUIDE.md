# ARGHYA Next.js 13+ App Router - Complete Routing Guide

## Problem Solved: Route Conflict Resolution

### Original Issue
```
❌ You cannot have two parallel pages that resolve to the same path
❌ /(admin)/dashboard and /(user)/dashboard both resolve to /dashboard
```

### Solution Implemented
Using **explicit route segments** instead of route groups to avoid conflicts:
- `/admin/*` - All admin pages
- `/user/*` - All user pages  
- `/shop/*` - Shop pages
- `/` - Root/public pages

---

## Folder Structure

```
src/app/
├── page.jsx                    # Home page (/)
├── layout.tsx                  # Root layout
├── globals.css                 # Global styles
├── proxy.ts               # Route protection middleware
│
├── admin/                      # ✅ ADMIN ROUTES (no route group)
│   ├── layout.jsx              # Admin layout with sidebar
│   ├── dashboard/
│   │   └── page.jsx            # /admin/dashboard
│   ├── products/
│   │   └── page.jsx            # /admin/products
│   ├── categories/
│   │   └── page.jsx            # /admin/categories
│   └── orders/
│       └── page.jsx            # /admin/orders
│
├── user/                       # ✅ USER ROUTES (no route group)
│   ├── layout.jsx              # User layout
│   ├── dashboard/
│   │   └── page.jsx            # /user/dashboard
│   ├── profile/
│   │   └── page.jsx            # /user/profile
│   ├── orders/
│   │   └── page.jsx            # /user/orders
│   └── wishlist/
│       └── page.jsx            # /user/wishlist
│
├── shop/                       # ✅ SHOP ROUTES
│   ├── products/
│   │   ├── page.jsx            # /shop/products
│   │   └── [id]/
│   │       └── page.jsx        # /shop/products/[id]
│   ├── cart/
│   │   └── page.jsx            # /shop/cart
│   ├── checkout/
│   │   └── page.jsx            # /shop/checkout
│   └── categories/
│       └── [slug]/
│           └── page.jsx        # /shop/categories/[slug]
│
├── auth/                       # ✅ AUTH ROUTES
│   ├── login/
│   │   └── page.jsx            # /auth/login
│   ├── register/
│   │   └── page.jsx            # /auth/register
│   └── forgot-password/
│       └── page.jsx            # /auth/forgot-password
│
├── about/
│   └── page.jsx                # /about
├── contact/
│   └── page.jsx                # /contact
├── bulk-gifting/
│   └── page.jsx                # /bulk-gifting
├── case-studies/
│   └── page.jsx                # /case-studies
├── promotional-gifts/
│   └── page.jsx                # /promotional-gifts
├── corporate-gifts/
│   └── page.jsx                # /corporate-gifts
└── bulk-enquiry/
    └── page.jsx                # /bulk-enquiry
```

---

## Key Routing Concepts

### 1. **No Parallel Route Groups Needed**
❌ **BAD** - Creates conflicts:
```
app/
├── (admin)/dashboard/page.jsx   → /dashboard
├── (user)/dashboard/page.jsx    → /dashboard (CONFLICT!)
```

✅ **GOOD** - Unique paths:
```
app/
├── admin/dashboard/page.jsx     → /admin/dashboard
├── user/dashboard/page.jsx      → /user/dashboard
```

### 2. **Route Groups Still Useful (When Needed)**
Route groups `(name)` can group related layouts without affecting URL:
```
app/
├── (marketing)/
│   ├── layout.jsx              # Only affects /about, /contact
│   ├── about/page.jsx          → /about
│   └── contact/page.jsx        → /contact
```

### 3. **Dynamic Routes**
```
app/
├── shop/products/[id]/page.jsx  → /shop/products/123
├── categories/[slug]/page.jsx   → /categories/electronics
```

---

## URL Mapping

| Folder Path | URL | Purpose |
|---|---|---|
| `admin/dashboard/page.jsx` | `/admin/dashboard` | Admin statistics & overview |
| `admin/products/page.jsx` | `/admin/products` | Manage all products |
| `admin/categories/page.jsx` | `/admin/categories` | Manage categories |
| `admin/orders/page.jsx` | `/admin/orders` | View all orders |
| `user/dashboard/page.jsx` | `/user/dashboard` | User profile & stats |
| `user/orders/page.jsx` | `/user/orders` | User's order history |
| `user/profile/page.jsx` | `/user/profile` | Edit profile |
| `user/wishlist/page.jsx` | `/user/wishlist` | View wishlist |
| `shop/products/page.jsx` | `/shop/products` | Browse all products |
| `shop/cart/page.jsx` | `/shop/cart` | Shopping cart |
| `auth/login/page.jsx` | `/auth/login` | Login page |
| `auth/register/page.jsx` | `/auth/register` | Registration page |

---

## Middleware Route Protection

### File: `src/middleware.js`

The middleware protects routes based on:
1. **Authentication Token** - Check if user is logged in
2. **User Role** - Admin or User
3. **Route Type** - Admin routes vs User routes

### Protected Routes:
- ✅ `/admin/*` - Requires token + admin role
- ✅ `/user/*` - Requires token + (user or admin role)
- ✅ `/shop/cart`, `/shop/checkout` - Requires token
- ✅ `/shop/products`, `/about`, `/contact` - Public routes

### How It Works:
```javascript
// 1. Check for token in cookies
const token = request.cookies.get('authToken')?.value

// 2. Check user role
const userRole = request.cookies.get('userRole')?.value

// 3. Admin route?
if (pathname.startsWith('/admin')) {
  if (!token || userRole !== 'admin') {
    redirect to /login
  }
}

// 4. User route?
if (pathname.startsWith('/user')) {
  if (!token) {
    redirect to /login
  }
}
```

---

## Creating Layout Files

### Admin Layout
File: `src/app/admin/layout.jsx`
```jsx
import Sidebar from '@/components/layout/AdminSidebar'

export default function AdminLayout({ children }) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}
```

### User Layout
File: `src/app/user/layout.jsx`
```jsx
import Header from '@/components/layout/Header'
import Navbar from '@/components/layout/Navbar'

export default function UserLayout({ children }) {
  return (
    <>
      <Header />
      <Navbar />
      <main>
        {children}
      </main>
    </>
  )
}
```

---

## Best Practices

### 1. **Keep Routes Flat and Simple**
✅ **GOOD**: `/admin/dashboard`
❌ **AVOID**: `/dashboard/(admin)/overview/detailed/view`

### 2. **Use Consistent Naming**
✅ **GOOD**: 
- `/admin/dashboard`
- `/user/dashboard`

❌ **AVOID**: 
- `/admin-dashboard`
- `/user_dashboard`

### 3. **Separate Concerns**
- Use different folder structures for different user types
- Don't mix admin and user logic in same folder

### 4. **Protect Sensitive Routes**
- Use middleware for all authenticated routes
- Store token in HTTP-only cookies (not localStorage)
- Always verify user role on backend

### 5. **Use Server Components by Default**
```jsx
// ✅ Server Component (default)
export default function Page() {
  return <div>Server rendered</div>
}

// ❌ Client Component (only when needed)
'use client'
export default function Page() {
  return <div>Client rendered</div>
}
```

---

## Testing Routes

### Local Development
```bash
npm run dev
```

Navigate to:
- `http://localhost:3000` - Home
- `http://localhost:3000/admin/dashboard` - Admin (requires auth)
- `http://localhost:3000/user/dashboard` - User (requires auth)
- `http://localhost:3000/shop/products` - Products (public)

### Without Authentication
All protected routes should redirect to `/auth/login`

### With Authentication
Set cookies (in dev tools):
- `authToken` = any valid JWT token
- `userRole` = `admin` or `user`

---

## Troubleshooting

### Issue: Duplicate Page Error
```
You cannot have two parallel pages that resolve to the same path
```
**Solution**: Use explicit route segments (`/admin`, `/user`) instead of route groups.

### Issue: Route Not Accessible
```
404 Not Found
```
**Check**:
1. File path matches URL pattern
2. Page file is named `page.jsx` or `page.tsx`
3. Folder structure is correct

### Issue: Middleware Not Protecting Routes
```
Unauthorized user can access /admin/dashboard
```
**Check**:
1. Middleware is in `src/middleware.js`
2. Route is in `config.matcher`
3. Cookies are being set correctly

### Issue: Layout Not Applying
```
Styles/components from layout not showing
```
**Check**:
1. Layout file is in correct folder
2. Layout filename is `layout.jsx` or `layout.tsx`
3. `{children}` is rendered in layout

---

## Migration from Route Groups to Explicit Routes

If upgrading from old route group structure:

### Before (❌ Conflicting):
```
app/
├── (admin)/dashboard/page.jsx
├── (user)/dashboard/page.jsx
```

### After (✅ Fixed):
```
app/
├── admin/dashboard/page.jsx
├── user/dashboard/page.jsx
```

Simply:
1. Remove parentheses from folder names
2. Update any links/redirects
3. Restart dev server
4. Update middleware matcher if needed

---

## Related Files

- **Middleware**: `src/middleware.js` - Route protection logic
- **Admin Layout**: `src/app/admin/layout.jsx`
- **User Layout**: `src/app/user/layout.jsx`
- **Config**: `next.config.js` - Next.js configuration
- **Tailwind**: `tailwind.config.js` - Style configuration

---

## Summary

✅ **Use explicit route segments** instead of route groups for different user types
✅ **Implement middleware** for authentication and authorization
✅ **Create separate layouts** for admin and user sections
✅ **Keep routes simple and consistent**
✅ **Store auth tokens securely** in HTTP-only cookies
✅ **Test all protected routes** to ensure security

This structure ensures:
- No route conflicts
- Clean URL hierarchy
- Secure route protection
- Maintainable codebase
- Clear separation of concerns
