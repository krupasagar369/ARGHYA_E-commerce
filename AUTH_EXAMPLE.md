'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PersonFill, LockFill } from 'react-bootstrap-icons'

/**
 * Example Login Page with Authentication Logic
 * Shows how to:
 * 1. Handle login form submission
 * 2. Store authentication tokens
 * 3. Set user role cookies
 * 4. Redirect based on user type
 */

export default function LoginExamplePage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // 1. Call your backend API to validate credentials
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        throw new Error('Invalid email or password')
      }

      const data = await response.json()
      const { token, user } = data

      // 2. Store authentication token in cookies
      // In production, use httpOnly cookies via backend
      document.cookie = `authToken=${token}; path=/; max-age=86400`
      
      // 3. Store user role for middleware
      document.cookie = `userRole=${user.role}; path=/; max-age=86400`
      
      // Optional: Store user info
      localStorage.setItem('user', JSON.stringify(user))

      // 4. Redirect based on user role
      if (user.role === 'admin') {
        router.push('/admin/dashboard')
      } else {
        router.push('/user/dashboard')
      }
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-neutral-50 to-neutral-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-heading text-center text-accent-500 mb-8">
          Sign In to ARGHYA
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="grid gap-6">
          {/* Email Input */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-medium text-accent-500">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-neutral-300 pl-12 pr-4 py-3 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary-500 text-base"
                placeholder="you@email.com"
                required
              />
              <PersonFill className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500" size={20} />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col">
            <label className="mb-2 text-sm font-medium text-accent-500">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-neutral-300 pl-12 pr-4 py-3 bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary-500 text-base"
                placeholder="Your password"
                required
              />
              <LockFill className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-500" size={20} />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>

          {/* Links */}
          <div className="flex items-center justify-between text-sm">
            <a href="/auth/forgot-password" className="font-medium text-secondary-500 hover:underline">
              Forgot Password?
            </a>
            <a href="/auth/register" className="text-primary-500 hover:underline">
              Create Account
            </a>
          </div>
        </form>

        {/* Demo Credentials */}
        <div className="mt-8 pt-6 border-t border-neutral-300">
          <p className="text-xs text-neutral-600 mb-2 font-medium">Demo Credentials:</p>
          <div className="space-y-1 text-xs bg-neutral-50 p-3 rounded">
            <p><strong>Admin:</strong> admin@arghya.com / admin123</p>
            <p><strong>User:</strong> user@arghya.com / user123</p>
          </div>
        </div>
      </div>
    </div>
  )
}
