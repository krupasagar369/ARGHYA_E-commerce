'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { EnvelopeFill, LockFill, EyeFill, EyeSlashFill } from 'react-bootstrap-icons'

const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api'

export default function LoginPage() {
  const router = useRouter()

  // REDIRECT: If already logged in, go to user dashboard
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        // Check if token is not expired
        if (payload.exp * 1000 > Date.now()) {
          router.replace('/dashboard')
        }
      } catch (e) {
        console.warn('Invalid token in localStorage')
      }
    }
  }, [])
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [focusedField, setFocusedField] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: 'admin@arghyacg.com',
    password: 'Adminarghya@123',
    confirmPassword: ''
  })

  const setCookie = (name, value, days = 7) => {
    const expires = new Date()
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000)
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`
  }

  const getInputStyle = (fieldName) => ({
    ...inputStyle,
    borderColor: focusedField === fieldName ? '#F47D31' : '#e0e0e0',
    background: focusedField === fieldName ? '#fff' : '#fafafa',
    boxShadow: focusedField === fieldName ? '0 0 0 3px rgba(244, 125, 49, 0.1)' : 'none'
  })

  const getInputStyleWithIcon = (fieldName) => ({
    ...getInputStyle(fieldName),
    paddingLeft: '3rem'
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      if (isLogin) {
        console.log('🔐 Attempting login...')
        const response = await fetch(`${API_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: formData.email,
            password: formData.password
          })
        })
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.message || 'Login failed. Please check your credentials.')
        }
        const data = await response.json()
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        setCookie('authToken', data.token, 7)
        setCookie('userRole', data.user.role?.toLowerCase() || 'user', 7)
        
        // REDIRECT: Check user role and redirect to appropriate dashboard
        try {
          const payload = JSON.parse(atob(data.token.split('.')[1]))
          const roles = payload.roles || []
          const isAdmin = roles.includes('ROLE_ADMIN') || roles.includes('ADMIN')
          if (isAdmin) {
            // Admin user: redirect to admin dashboard
            router.push('/admin/dashboard')
          } else {
            // Regular user: redirect to user dashboard
            router.push('/dashboard')
          }
        } catch (e) {
          // Fallback: redirect to user dashboard
          console.warn('Could not determine user role, redirecting to /dashboard')
          router.push('/dashboard')
        }
      } else {
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match')
          setIsLoading(false)
          return
        }
        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters long')
          setIsLoading(false)
          return
        }
        console.log('📝 Attempting registration...')
        const response = await fetch(`${API_URL}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: formData.email.split('@')[0],
            name: formData.name,
            email: formData.email,
            password: formData.password
          })
        })
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.message || 'Registration failed')
        }
        const data = await response.json()
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        setCookie('authToken', data.token, 7)
        setCookie('userRole', data.user.role?.toLowerCase() || 'user', 7)
        // REDIRECT: New registered users go to user dashboard
        router.push('/dashboard')
      }
    } catch (error) {
      console.error('❌ Auth error:', error)
      setError(error.message || 'Network error. Please check if backend is running.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0f4f8 0%, #ffffff 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Logo */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        opacity: 0.02,
        width: '700px',
        height: '700px',
        pointerEvents: 'none'
      }}>
        <Image
          src="https://ik.imagekit.io/iq6dnzo5f/logoag.jpg?updatedAt=1763318830599"
          alt=""
          width={700}
          height={700}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
        padding: '2.5rem 2rem',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Image
            src="https://ik.imagekit.io/iq6dnzo5f/logoag.jpg?updatedAt=1763318830599"
            alt="ARGHYA Logo"
            width={70}
            height={70}
            style={{ margin: '0 auto' }}
          />
          <h1 style={{
            fontSize: '1.75rem',
            fontWeight: '700',
            color: '#e9bf67',
            marginTop: '1rem',
            marginBottom: '0.25rem'
          }}>
            ARGHYA
          </h1>
          <p style={{ color: '#999', fontSize: '0.9rem' }}>
            {isLogin ? 'Sign in to your account' : 'Create your account'}
          </p>
        </div>
        {/* Error Message */}
        {error && (
          <div style={{
            background: '#fee2e2',
            border: '1px solid #fecaca',
            color: '#991b1b',
            padding: '0.875rem',
            borderRadius: '10px',
            marginBottom: '1.5rem',
            fontSize: '0.875rem',
            textAlign: 'center',
            fontWeight: '500'
          }}>
            ⚠️ {error}
          </div>
        )}
        {/* Test Credentials */}
        {isLogin && (
          <div style={{
            background: '#f0f9ff',
            border: '1px solid #bae6fd',
            borderRadius: '10px',
            padding: '0.875rem',
            marginBottom: '1.5rem',
            fontSize: '0.85rem'
          }}>
            <div style={{ fontWeight: '600', color: '#0369a1', marginBottom: '0.5rem' }}>
              🔐 Test Admin Login:
            </div>
            <div style={{ color: '#0284c7', fontFamily: 'monospace', fontSize: '0.8rem' }}>
              <div><strong>Email:</strong> admin@arghyacg.com</div>
              <div><strong>Password:</strong> Adminarghya@123</div>
            </div>
          </div>
        )}
        {/* Toggle Tabs */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '2rem',
          background: '#f5f5f5',
          padding: '0.375rem',
          borderRadius: '10px'
        }}>
          <button
            type="button"
            onClick={() => { setIsLogin(true); setError('') }}
            style={{
              flex: 1,
              padding: '0.625rem',
              background: isLogin ? 'white' : 'transparent',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '0.9rem',
              color: isLogin ? '#F47D31' : '#999',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: isLogin ? '0 2px 4px rgba(0,0,0,0.08)' : 'none'
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setIsLogin(false); setError('') }}
            style={{
              flex: 1,
              padding: '0.625rem',
              background: !isLogin ? 'white' : 'transparent',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: '0.9rem',
              color: !isLogin ? '#F47D31' : '#999',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: !isLogin ? '0 2px 4px rgba(0,0,0,0.08)' : 'none'
            }}
          >
            Sign Up
          </button>
        </div>
        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {!isLogin && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333', fontSize: '0.875rem' }}>
                Full Name
              </label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                placeholder="John Doe" 
                required={!isLogin} 
                style={getInputStyle('name')} 
              />
            </div>
          )}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333', fontSize: '0.875rem' }}>
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <div style={iconStyle}>
                <EnvelopeFill size={18} />
              </div>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                placeholder="john@company.com" 
                required 
                style={getInputStyleWithIcon('email')} 
              />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333', fontSize: '0.875rem' }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <div style={iconStyle}>
                <LockFill size={18} />
              </div>
              <input 
                type={showPassword ? 'text' : 'password'} 
                name="password" 
                value={formData.password} 
                onChange={handleChange}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                placeholder="••••••••" 
                required 
                style={{ ...getInputStyleWithIcon('password'), paddingRight: '3rem' }} 
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} style={showHideBtnStyle} aria-label="Toggle password visibility">
                {showPassword ? <EyeSlashFill size={18} /> : <EyeFill size={18} />}
              </button>
            </div>
          </div>
          {!isLogin && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333', fontSize: '0.875rem' }}>
                Confirm Password
              </label>
              <div style={{ position: 'relative' }}>
                <div style={iconStyle}>
                  <LockFill size={18} />
                </div>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  name="confirmPassword" 
                  value={formData.confirmPassword} 
                  onChange={handleChange}
                  onFocus={() => setFocusedField('confirmPassword')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••" 
                  required={!isLogin} 
                  style={getInputStyleWithIcon('confirmPassword')} 
                />
              </div>
            </div>
          )}
          {isLogin && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem', marginTop: '-0.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: '#666' }}>
                <input type="checkbox" style={{ cursor: 'pointer' }} /> Remember me
              </label>
              <Link href="/forgot-password" style={{ color: '#F47D31', fontWeight: '500', textDecoration: 'none' }}>Forgot Password?</Link>
            </div>
          )}
          <button type="submit" disabled={isLoading} style={submitBtnStyle}>
            {isLoading ? (
              <span style={spinnerStyle} aria-label="Loading..."></span>
            ) : (
              isLogin ? 'Sign In' : 'Create Account'
            )}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link href="/" style={{ color: '#999', fontSize: '0.875rem', textDecoration: 'none' }}>← Back to Home</Link>
        </div>
      </div>
      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

const inputStyle = {
  width: '100%',
  padding: '0.875rem 1rem',
  border: '2px solid #e0e0e0',
  borderRadius: '10px',
  fontSize: '0.95rem',
  outline: 'none',
  transition: 'all 0.3s ease',
  background: '#fafafa',
}

const iconStyle = {
  position: 'absolute',
  left: '1rem',
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#999',
  pointerEvents: 'none',
}

const inputStyleWithIcon = {
  ...inputStyle,
  paddingLeft: '3rem',
}

const showHideBtnStyle = {
  position: 'absolute',
  right: '1rem',
  top: '50%',
  transform: 'translateY(-50%)',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  color: '#999',
  padding: '0.25rem',
  display: 'flex',
  alignItems: 'center',
}

const submitBtnStyle = {
  width: '100%',
  padding: '0.875rem',
  background: 'linear-gradient(135deg, #F47D31 0%, #e06520 100%)',
  color: 'white',
  border: 'none',
  borderRadius: '10px',
  fontSize: '1rem',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  boxShadow: '0 4px 12px rgba(244, 125, 49, 0.3)',
  marginTop: '0.5rem',
}

const spinnerStyle = {
  display: 'inline-block',
  width: '16px',
  height: '16px',
  border: '2px solid white',
  borderTopColor: 'transparent',
  borderRadius: '50%',
  animation: 'spin 0.8s linear infinite',
}
