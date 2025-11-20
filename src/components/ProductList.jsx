"use client"
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

// Base API URL comes from environment variable
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

/**
 * ProductList
 * - Fetches products from GET `${API_URL}/api/products`
 * - Reads JWT token from localStorage and adds Authorization header when present
 * - Shows loading state while fetching
 * - Handles errors including 403 (redirect to /login) and network errors
 * - Detailed console logs for debugging
 */
export default function ProductList() {
  const router = useRouter()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [errorDetails, setErrorDetails] = useState(null)
  const [requestHeaders, setRequestHeaders] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchProducts() {
      setLoading(true)
      setError('')

      // Read token from localStorage (if available)
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
      console.log('🔐 Token present:', !!token)

      // Build headers
      const headers = {
        Accept: 'application/json',
      }
      if (token) {
        headers.Authorization = `Bearer ${token}`
      }

      // Store headers for UI debugging (safe: we do not log token value directly here)
      setRequestHeaders({ ...headers, Authorization: headers.Authorization ? 'Bearer [REDACTED]' : undefined })

      const url = `${API_URL}/api/products`
      console.log('🔗 Fetching products from:', url)
      console.log('📋 Request headers:', headers)

      try {
        // Use axios for the request
        const resp = await axios.get(url, {
          headers,
          timeout: 10000, // 10s timeout for network issues
        })

        console.log('📥 Response status:', resp.status)
        console.log('📥 Response data:', resp.data)

        if (!cancelled) {
          // Expecting an array or { data: [...] } depending on backend
          const payload = Array.isArray(resp.data) ? resp.data : (resp.data?.data ?? [])
          setProducts(payload)
        }
      } catch (err) {
        console.error('❗ Error while fetching products:', err)
        // Capture detailed error info for UI debugging
        if (axios.isAxiosError(err) && err.response) {
          setErrorDetails({ status: err.response.status, data: err.response.data })
        } else if (axios.isAxiosError(err) && err.request) {
          setErrorDetails({ request: err.request })
        } else {
          setErrorDetails({ message: err.message })
        }

        // Axios-specific checks
        if (axios.isAxiosError(err)) {
          if (err.response) {
            // Server responded with a status code outside 2xx
            console.error('❗ Response error status:', err.response.status)
            console.error('❗ Response error data:', err.response.data)

            if (err.response.status === 403) {
              // Access denied - notify user and redirect to login
              setError('Access denied. Please login.')
              console.warn('🔒 403 detected - redirecting to /login')
              // Redirect after a short delay so user sees message
              setTimeout(() => router.push('/login'), 200)
            } else {
              // Other server errors
              const serverMsg = err.response.data?.message || `Server error: ${err.response.status}`
              setError(serverMsg)
            }
          } else if (err.request) {
            // Request was made but no response received
            console.error('❗ No response received. Request:', err.request)
            setError('Cannot connect to server.')
          } else {
            // Something happened when setting up the request
            console.error('❗ Request setup error:', err.message)
            setError(`Request error: ${err.message}`)
          }
        } else {
          // Non-Axios unexpected error
          console.error('❗ Unexpected error:', err)
          setError('An unexpected error occurred.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchProducts()

    return () => {
      cancelled = true
    }
  }, [router])

  return (
    <div>
      <h2>Products</h2>

      {loading && (
        <div style={{ padding: 12, color: '#0c4a6e' }}>Loading products…</div>
      )}

      {error && (
        <div style={{ padding: 12, color: '#991b1b' }}>
          <div>{error}</div>
          {errorDetails && (
            <pre style={{ whiteSpace: 'pre-wrap', marginTop: 8, color: '#7f1d1d' }}>{JSON.stringify(errorDetails, null, 2)}</pre>
          )}
        </div>
      )}

      {/* Debugging: show the sanitized request headers that were used */}
      {requestHeaders && (
        <div style={{ padding: 8, color: '#065f46' }}>
          <strong>Request headers (sanitized):</strong>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(requestHeaders, null, 2)}</pre>
        </div>
      )}

      {!loading && !error && (
        <div>
          {products.length === 0 ? (
            <div style={{ padding: 12, color: '#6b7280' }}>No products found.</div>
          ) : (
            <ul>
              {products.map((p) => (
                <li key={p.id ?? p._id ?? JSON.stringify(p)} style={{ marginBottom: 8 }}>
                  <strong>{p.name ?? p.title ?? 'Unnamed product'}</strong>
                  {p.price != null && <span> — ${p.price}</span>}
                  {p.description && <div style={{ color: '#374151' }}>{p.description}</div>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
