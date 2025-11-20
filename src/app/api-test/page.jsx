'use client'

import { useState, useRef, useEffect } from 'react'
import {
  authAPI,
  carouselAPI,
  productsAPI,
  categoriesAPI,
  cartAPI,
  wishlistAPI,
  ordersAPI,
  userAPI,
  adminAPI,
  tokenManager,
  apiBatch
} from '@/lib/api-client'

const TestEndpoint = ({ name, fn, params = {} }) => {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [expanded, setExpanded] = useState(false)

  const handleTest = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fn()
      setResult(result)
      setExpanded(true)
    } catch (err) {
      setError(err.message || String(err))
      setExpanded(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.endpoint}>
      <div style={styles.endpointHeader}>
        <button onClick={handleTest} disabled={loading} style={styles.testBtn}>
          {loading ? '⏳ Testing...' : '▶ Test'}
        </button>
        <span style={styles.endpointName}>{name}</span>
        <button
          onClick={() => setExpanded(!expanded)}
          style={styles.expandBtn}
        >
          {expanded ? '▼' : '▶'}
        </button>
      </div>
      {expanded && (
        <div style={styles.result}>
          {error && (
            <div style={styles.errorBox}>
              <strong>❌ Error:</strong>
              <pre>{error}</pre>
            </div>
          )}
          {result && (
            <div style={styles.successBox}>
              <strong>✅ Success:</strong>
              <pre>{JSON.stringify(result, null, 2)}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function APITestPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [email, setEmail] = useState('admin@arghyacg.com')
  const [password, setPassword] = useState('Adminarghya@123')
  const [loginError, setLoginError] = useState('')
  const [activeTab, setActiveTab] = useState('auth')

  useEffect(() => {
    setIsAuthenticated(tokenManager.isTokenValid())
  }, [])

  const handleLogin = async () => {
    setLoginError('')
    try {
      const response = await authAPI.login(email, password)
      tokenManager.setToken(response.token)
      setIsAuthenticated(true)
      alert('✅ Login successful! Token stored.')
    } catch (err) {
      setLoginError(err.message || 'Login failed')
    }
  }

  const handleLogout = () => {
    authAPI.logout()
    setIsAuthenticated(false)
    alert('Logged out')
  }

  const tabs = {
    auth: {
      label: 'Auth',
      endpoints: [
        { name: 'POST /auth/login', fn: () => authAPI.login(email, password) },
        { name: 'POST /auth/register', fn: () => authAPI.register('newuser@test.com', 'Pass@123', 'New User') }
      ]
    },
    home: {
      label: 'Home Page',
      endpoints: [
        { name: 'GET /carousel/active', fn: carouselAPI.getActive },
        { name: 'GET /products/featured', fn: productsAPI.getFeatured },
        { name: 'GET /products/latest?limit=10', fn: () => productsAPI.getLatest(10) },
        { name: 'GET /categories', fn: categoriesAPI.getAll }
      ]
    },
    products: {
      label: 'Products',
      endpoints: [
        { name: 'GET /products (all)', fn: () => productsAPI.getAll(1, 20) },
        { name: 'GET /products/{id}', fn: () => productsAPI.getById(1) },
        { name: 'GET /products/search?q=test', fn: () => productsAPI.search('test') }
      ]
    },
    cart: {
      label: 'Cart',
      endpoints: [
        { name: 'GET /cart', fn: cartAPI.get },
        { name: 'POST /cart/add', fn: () => cartAPI.add(1, 2) },
        { name: 'PUT /cart/items/{itemId}', fn: () => cartAPI.updateItem(1, 5) },
        { name: 'DELETE /cart/items/{itemId}', fn: () => cartAPI.removeItem(1) },
        { name: 'DELETE /cart/clear', fn: cartAPI.clear }
      ]
    },
    wishlist: {
      label: 'Wishlist',
      endpoints: [
        { name: 'GET /wishlist', fn: wishlistAPI.get },
        { name: 'POST /wishlist/add', fn: () => wishlistAPI.add(1) },
        { name: 'GET /wishlist/check/{productId}', fn: () => wishlistAPI.check(1) },
        { name: 'DELETE /wishlist/items/{itemId}', fn: () => wishlistAPI.removeItem(1) }
      ]
    },
    orders: {
      label: 'Orders',
      endpoints: [
        { name: 'GET /orders', fn: () => ordersAPI.getAll(1, 10) },
        { name: 'GET /orders/{orderId}', fn: () => ordersAPI.getById(1) },
        {
          name: 'POST /orders (create)',
          fn: () => ordersAPI.create({
            items: [{ productId: 1, quantity: 2 }],
            shippingAddress: '123 Main St',
            paymentMethod: 'card'
          })
        }
      ]
    },
    user: {
      label: 'User Profile',
      endpoints: [
        { name: 'GET /users/profile', fn: userAPI.getProfile },
        {
          name: 'PUT /users/profile',
          fn: () => userAPI.updateProfile({ firstName: 'John', lastName: 'Doe' })
        }
      ]
    },
    admin: {
      label: 'Admin',
      endpoints: [
        { name: 'GET /admin/dashboard', fn: adminAPI.getDashboard },
        { name: 'GET /admin/users', fn: () => adminAPI.getAllUsers(1, 20) },
        { name: 'GET /admin/orders', fn: () => adminAPI.getAllOrders(1, 20) },
        {
          name: 'POST /admin/products',
          fn: () => adminAPI.createProduct({
            name: 'Test Product',
            price: 99.99,
            description: 'Test'
          })
        }
      ]
    },
    batch: {
      label: 'Batch Calls',
      endpoints: [
        { name: 'GET /homepage (all data)', fn: apiBatch.getHomepageData },
        { name: 'GET /dashboard (all user data)', fn: apiBatch.getUserDashboard }
      ]
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>🔧 ARGHYA API Test Suite</h1>
        <p>Test all API endpoints from the frontend</p>
      </div>

      {/* Auth Section */}
      <div style={styles.authSection}>
        <h2>🔐 Authentication</h2>
        <div style={styles.authBox}>
          <div>
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>
          <div>
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>
          <button onClick={handleLogin} style={styles.loginBtn}>
            {isAuthenticated ? '✅ Logged In' : '🔓 Login'}
          </button>
          {isAuthenticated && (
            <button onClick={handleLogout} style={{ ...styles.loginBtn, background: '#e74c3c' }}>
              Logout
            </button>
          )}
          {loginError && <div style={styles.errorBox}>{loginError}</div>}
          <div style={styles.tokenInfo}>
            {isAuthenticated ? '✅ Token Valid' : '❌ Not Authenticated'}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        {Object.entries(tabs).map(([key, tab]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            style={{
              ...styles.tab,
              background: activeTab === key ? '#F47D31' : '#e0e0e0'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Endpoints */}
      <div style={styles.endpointsContainer}>
        {tabs[activeTab].endpoints.map((endpoint, idx) => (
          <TestEndpoint
            key={idx}
            name={endpoint.name}
            fn={endpoint.fn}
          />
        ))}
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <p>💡 Tip: Login first to test protected endpoints (Cart, Wishlist, Orders, Profile, Admin)</p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
    fontFamily: 'Arial, sans-serif',
    background: '#f5f5f5',
    minHeight: '100vh'
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
    background: 'linear-gradient(135deg, #F47D31, #e06520)',
    color: 'white',
    padding: '2rem',
    borderRadius: '10px'
  },
  authSection: {
    background: 'white',
    padding: '2rem',
    borderRadius: '10px',
    marginBottom: '2rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  authBox: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginTop: '1rem'
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '5px',
    marginTop: '0.5rem',
    fontSize: '0.9rem'
  },
  loginBtn: {
    padding: '0.75rem 1.5rem',
    background: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '0.5rem'
  },
  tokenInfo: {
    padding: '0.75rem',
    background: '#ecf0f1',
    borderRadius: '5px',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  tabs: {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '2rem',
    flexWrap: 'wrap'
  },
  tab: {
    padding: '0.75rem 1.5rem',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s'
  },
  endpointsContainer: {
    display: 'grid',
    gap: '1rem'
  },
  endpoint: {
    background: 'white',
    padding: '1rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  endpointHeader: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    cursor: 'pointer'
  },
  testBtn: {
    padding: '0.5rem 1rem',
    background: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '0.9rem'
  },
  expandBtn: {
    background: 'none',
    border: 'none',
    fontSize: '1.2rem',
    cursor: 'pointer',
    marginLeft: 'auto'
  },
  endpointName: {
    fontWeight: 'bold',
    fontSize: '1rem',
    color: '#333'
  },
  result: {
    marginTop: '1rem',
    padding: '1rem',
    background: '#f9f9f9',
    borderRadius: '5px',
    borderLeft: '4px solid #3498db',
    maxHeight: '400px',
    overflowY: 'auto'
  },
  successBox: {
    background: '#d4edda',
    border: '1px solid #c3e6cb',
    color: '#155724',
    padding: '1rem',
    borderRadius: '5px',
    marginTop: '0.5rem'
  },
  errorBox: {
    background: '#f8d7da',
    border: '1px solid #f5c6cb',
    color: '#721c24',
    padding: '1rem',
    borderRadius: '5px',
    marginTop: '0.5rem'
  },
  footer: {
    marginTop: '3rem',
    padding: '2rem',
    background: '#fff3cd',
    border: '1px solid #ffeaa7',
    borderRadius: '10px',
    textAlign: 'center',
    color: '#856404'
  }
}
