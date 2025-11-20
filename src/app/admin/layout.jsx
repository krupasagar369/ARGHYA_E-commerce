'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {
  HouseFill, BoxFill, ClipboardCheckFill, PeopleFill,
  GearFill, CollectionFill, BoxArrowRight, ListUl
} from 'react-bootstrap-icons'

const menuItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: HouseFill },
  { label: 'Products', href: '/admin/products', icon: BoxFill },
  { label: 'Categories', href: '/admin/categories', icon: CollectionFill },
  { label: 'Orders', href: '/admin/orders', icon: ClipboardCheckFill },
  { label: 'Customers', href: '/admin/customers', icon: PeopleFill },
  { label: 'Settings', href: '/admin/settings', icon: GearFill }
]

export default function AdminLayout({ children }) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isAuthorized, setIsAuthorized] = useState(false)

  // AUTH CHECK: Verify admin user is logged in and has admin role
  // This layout protects all /admin/* routes
  useEffect(() => {
    // Check for token (both admin and regular users store their token here)
    const token = localStorage.getItem('token')
    if (!token) {
      router.replace('/admin/login')
      return
    }
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      // Check if token is expired
      if (payload.exp * 1000 < Date.now()) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        router.replace('/admin/login')
        return
      }
      // Check if user has admin role
      const roles = payload.roles || []
      const isAdmin = roles.includes('ROLE_ADMIN') || roles.includes('ADMIN')
      if (!isAdmin) {
        // User is logged in but not an admin, send to home
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        router.replace('/')
        return
      }
      // Parse user info from localStorage, fallback to token
      let adminUser = null
      try {
        adminUser = JSON.parse(localStorage.getItem('user')) || {}
      } catch {
        adminUser = {}
      }
      setUser({
        name: adminUser.name || payload.sub || 'Admin',
        email: adminUser.email || payload.sub || 'admin@arghya.com'
      })
      setIsAuthorized(true)
    } catch (e) {
      console.warn('Auth error in admin layout:', e)
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      router.replace('/admin/login')
      return
    } finally {
      setIsLoading(false)
    }
  }, [router])

  // Logout handler
  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      document.cookie = 'authToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      document.cookie = 'userRole=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      router.replace('/admin/login')
    }
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-orange mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading Admin Panel...</p>
        </div>
      </div>
    )
  }

  // Not authorized
  if (!isAuthorized) {
    return null
  }

  // Responsive sidebar overlay for mobile
  const mobileOverlay = isSidebarOpen ? (
    <div
      className="fixed inset-0 z-[999] bg-black bg-opacity-40 md:hidden"
      onClick={() => setIsSidebarOpen(false)}
      aria-hidden="true"
    />
  ) : null

  return (
    <div className="flex min-h-screen relative">
      {mobileOverlay}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-[1000] h-full bg-gradient-to-b from-brand-navy to-[#132232] shadow-lg ease-in-out duration-300
        ${isSidebarOpen ? 'w-64' : 'w-20'}
        `}
      >
        {/* Top: Brand & User */}
        <div className={`flex ${isSidebarOpen ? 'justify-start px-6' : 'justify-center px-0'} items-center gap-3 py-8 border-b border-white/10 ease-in-out duration-300`}>
          <Image
            src="https://ik.imagekit.io/iq6dnzo5f/logoag.jpg?updatedAt=1763318830599"
            alt="ARGHYA Logo"
            width={36}
            height={36}
            className="rounded"
            priority
          />
          {isSidebarOpen &&
            <div>
              <div className="text-xl font-bold text-[#e9bf67] leading-tight">ARGHYA Admin</div>
              <div className="text-xs text-white/60 truncate">{user?.name || "Admin"}</div>
            </div>
          }
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-2">
          {menuItems.map(({ label, href, icon: Icon }) => {
            const isActive = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={`
                  flex items-center gap-4 py-3 px-6 cursor-pointer
                  transition
                  ${isActive ?
                    'bg-[#F47D31]/20 text-brand-orange font-semibold border-l-4 border-brand-orange'
                    : 'text-white/80 hover:bg-white/10 border-l-4 border-transparent'}
                  ${isSidebarOpen ? 'justify-start' : 'justify-center'}
                `}
              >
                <Icon size={20} />
                {isSidebarOpen && <span className="whitespace-nowrap">{label}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Sidebar Toggle + Logout */}
        <div className="flex flex-col gap-3 p-4 border-t border-white/10">
          <button
            onClick={() => setIsSidebarOpen(s => !s)}
            className="w-10 h-10 rounded-lg bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition"
            aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            <ListUl size={20} />
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 py-2.5 px-5 bg-red-600 hover:bg-red-700 rounded-lg text-white font-semibold justify-center"
            aria-label="Logout"
          >
            <BoxArrowRight size={20} />
            {isSidebarOpen && 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={`flex-1 min-h-screen ml-20 md:ml-64 transition-all duration-300 bg-gray-50`}
        style={{ paddingLeft: isSidebarOpen ? '256px' : '80px', transition: 'padding-left 0.3s' }}
      >
        {/* Top bar */}
        <div className="sticky top-0 bg-white shadow flex items-center justify-between px-8 py-4 z-20">
          <h1 className="text-2xl font-bold text-brand-navy">
            {menuItems.find(item => item.href === pathname)?.label || 'Admin Panel'}
          </h1>
          <div className="flex items-center gap-3 bg-gray-100 p-2 rounded-full">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-brand-orange to-brand-purple text-white font-bold">{user?.name?.charAt(0)?.toUpperCase() || 'A'}</div>
            <div className="hidden md:block text-sm text-gray-700 whitespace-nowrap font-semibold">{user?.email}</div>
          </div>
        </div>
        <div className="px-8 py-6">{children}</div>
      </main>
    </div>
  )
}
