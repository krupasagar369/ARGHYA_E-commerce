'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FaLock } from 'react-icons/fa'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export default function AdminLoginPage() {
  const router = useRouter()

  // REDIRECT: If already logged in as admin, go to admin dashboard
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        // Check if token is not expired and has admin role
        if (payload.exp * 1000 > Date.now()) {
          const roles = payload.roles || []
          const isAdmin = roles.includes('ROLE_ADMIN') || roles.includes('ADMIN')
          if (isAdmin) {
            router.replace('/admin/dashboard')
          }
        }
      } catch (e) {
        console.warn('Invalid token in localStorage')
      }
    }
  }, [])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const adminCredentials = {
    username: 'admin@arghya.com',
    password: 'admin123'
  }

  async function handleAdminLogin() {
    setLoading(true)
    setError('')
    try {
      console.log('Admin login request ->', `${API_URL}/api/auth/login`)
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(adminCredentials)
      })

      console.log('Response status:', res.status)
      const text = await res.text()
      let data = {}
      try { data = JSON.parse(text) } catch(e) { console.log('Non-JSON response') }
      console.log('Response body:', data)

      if (!res.ok) {
        setError(data?.message || `Login failed (${res.status})`)
        setLoading(false)
        return
      }

      const token = data.token
      if (token) {
        localStorage.setItem('token', token)
        if (data.user) localStorage.setItem('user', JSON.stringify(data.user))
        router.push('/admin/dashboard')
      } else {
        setError('Login succeeded but no token returned')
        setLoading(false)
      }
    } catch (err) {
      console.error('Admin login error:', err)
      setError('Unable to sign in. Check if backend is running.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <FaLock className="text-5xl text-orange-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900">Admin Access</h1>
          <p className="text-gray-600 mt-2">Authorized personnel only</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded mb-6 text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleAdminLogin}
          disabled={loading}
          className="w-full py-3 px-4 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-semibold rounded transition"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Authenticating...
            </span>
          ) : (
            '🔐 Admin Login'
          )}
        </button>

        <p className="text-xs text-gray-500 text-center mt-6">
          Are you a customer? <a href="/" className="text-orange-500 hover:underline">Return to homepage</a>
        </p>
      </div>
    </div>
  )
}
