'use client'
import { useState, useEffect } from 'react'
import {
  Search,
  PeopleFill,
  EyeFill,
  Trash3Fill,
  CheckCircleFill,
  XCircleFill,
  EnvelopeFill,
  TelephoneFill,
  GeoAltFill,
  CalendarCheckFill,
  BoxSeamFill,
  CurrencyDollar
} from 'react-bootstrap-icons'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [loading, setLoading] = useState(false)
  const [filterStatus, setFilterStatus] = useState('All')

  // Fetch customers on mount
  useEffect(() => {
    fetchCustomers()
  }, [])

const fetchCustomers = async () => {
  try {
    setLoading(true)
    const token = localStorage.getItem('token')
    
    if (!token) {
      console.error('No token found')
      window.location.href = '/login'
      return
    }

    const response = await fetch(`${API_URL}/api/admin/customers`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })

    if (response.status === 401) {
      console.error('Unauthorized - redirecting to login')
      localStorage.removeItem('token')
      window.location.href = '/login'
      return
    }

    if (response.status === 403) {
      alert('Access forbidden. Admin privileges required.')
      return
    }

    if (response.ok) {
      const data = await response.json()
      setCustomers(data)
    } else {
      const errorText = await response.text()
      console.error('Failed to fetch customers:', response.status, errorText)
      alert(`Failed to fetch customers: ${response.status}`)
    }
  } catch (error) {
    console.error('Error connecting to server:', error)
    alert('Error connecting to server. Please check if backend is running.')
  } finally {
    setLoading(false)
  }
}


  const fetchCustomerDetails = async (customerId) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/customers/${customerId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setSelectedCustomer(data)
      }
    } catch (error) {
      console.error('Error fetching customer details:', error)
    }
  }

  const deleteCustomer = async (customerId) => {
    if (!confirm('Are you sure you want to delete this customer? This action cannot be undone.')) return

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/customers/${customerId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        setCustomers(customers.filter(c => c.id !== customerId))
        alert('Customer deleted successfully!')
      } else {
        alert('Failed to delete customer')
      }
    } catch (error) {
      console.error('Error deleting customer:', error)
      alert('Error deleting customer')
    }
  }

  const toggleCustomerStatus = async (customer) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/customers/${customer.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          isActive: !customer.isActive
        })
      })

      if (response.ok) {
        const updated = await response.json()
        setCustomers(customers.map(c => c.id === customer.id ? updated : c))
        alert(`Customer ${updated.isActive ? 'activated' : 'deactivated'} successfully!`)
      }
    } catch (error) {
      console.error('Error toggling customer status:', error)
    }
  }

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phoneNumber?.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = 
      filterStatus === 'All' ||
      (filterStatus === 'Active' && customer.isActive) ||
      (filterStatus === 'Inactive' && !customer.isActive)
    
    return matchesSearch && matchesStatus
  })

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      background: '#f8f9fa',
      padding: '2rem'
    }}>
      <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <h1 style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: '#333',
              marginBottom: '0.5rem'
            }}>
              Customers Management
            </h1>
            <p style={{ color: '#666' }}>
              {filteredCustomers.length} customers found
            </p>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            background: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
          }}>
            <PeopleFill size={32} style={{ color: '#F47D31' }} />
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#333' }}>
                {customers.length}
              </div>
              <div style={{ fontSize: '0.875rem', color: '#666' }}>
                Total Customers
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '1.5rem',
          marginBottom: '2rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}>
          <div style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            {/* Search */}
            <div style={{
              flex: '1',
              minWidth: '300px',
              position: 'relative'
            }}>
              <input
                type="text"
                placeholder="Search by name, email, username or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem 0.875rem 3rem',
                  border: '1px solid #e0e0e0',
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  outline: 'none'
                }}
              />
              <div style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#999'
              }}>
                <Search size={18} />
              </div>
            </div>

            {/* Status Filter */}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {['All', 'Active', 'Inactive'].map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  style={{
                    padding: '0.625rem 1.25rem',
                    background: filterStatus === status ? '#F47D31' : 'white',
                    color: filterStatus === status ? 'white' : '#666',
                    border: filterStatus === status ? 'none' : '1px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Customers Table */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          overflow: 'hidden'
        }}>
          {loading ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#999' }}>
              Loading customers...
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse'
              }}>
                <thead style={{ background: '#f9fafb' }}>
                  <tr>
                    <th style={{
                      padding: '1rem',
                      textAlign: 'left',
                      fontWeight: '600',
                      color: '#666',
                      fontSize: '0.875rem',
                      borderBottom: '2px solid #e5e7eb'
                    }}>Customer</th>
                    <th style={{
                      padding: '1rem',
                      textAlign: 'left',
                      fontWeight: '600',
                      color: '#666',
                      fontSize: '0.875rem',
                      borderBottom: '2px solid #e5e7eb'
                    }}>Contact</th>
                    <th style={{
                      padding: '1rem',
                      textAlign: 'left',
                      fontWeight: '600',
                      color: '#666',
                      fontSize: '0.875rem',
                      borderBottom: '2px solid #e5e7eb'
                    }}>Orders</th>
                    <th style={{
                      padding: '1rem',
                      textAlign: 'left',
                      fontWeight: '600',
                      color: '#666',
                      fontSize: '0.875rem',
                      borderBottom: '2px solid #e5e7eb'
                    }}>Total Spent</th>
                    <th style={{
                      padding: '1rem',
                      textAlign: 'left',
                      fontWeight: '600',
                      color: '#666',
                      fontSize: '0.875rem',
                      borderBottom: '2px solid #e5e7eb'
                    }}>Status</th>
                    <th style={{
                      padding: '1rem',
                      textAlign: 'left',
                      fontWeight: '600',
                      color: '#666',
                      fontSize: '0.875rem',
                      borderBottom: '2px solid #e5e7eb'
                    }}>Joined</th>
                    <th style={{
                      padding: '1rem',
                      textAlign: 'center',
                      fontWeight: '600',
                      color: '#666',
                      fontSize: '0.875rem',
                      borderBottom: '2px solid #e5e7eb'
                    }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{
                        padding: '3rem',
                        textAlign: 'center',
                        color: '#999'
                      }}>
                        No customers found
                      </td>
                    </tr>
                  ) : (
                    filteredCustomers.map((customer) => (
                      <tr
                        key={customer.id}
                        style={{
                          borderBottom: '1px solid #f0f0f0',
                          transition: 'background 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#f9fafb'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                      >
                        <td style={{ padding: '1rem' }}>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem'
                          }}>
                            <div style={{
                              width: '48px',
                              height: '48px',
                              borderRadius: '50%',
                              background: '#F47D31',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'white',
                              fontWeight: '700',
                              fontSize: '1.125rem'
                            }}>
                              {customer.fullName?.charAt(0).toUpperCase() || 'U'}
                            </div>
                            <div>
                              <div style={{ fontWeight: '600', color: '#333', marginBottom: '0.25rem' }}>
                                {customer.fullName || 'N/A'}
                              </div>
                              <div style={{ fontSize: '0.8rem', color: '#999' }}>
                                @{customer.username}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <div style={{ fontSize: '0.875rem', color: '#666', marginBottom: '0.25rem' }}>
                            {customer.email}
                          </div>
                          <div style={{ fontSize: '0.875rem', color: '#999' }}>
                            {customer.phoneNumber || 'N/A'}
                          </div>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.375rem',
                            padding: '0.375rem 0.75rem',
                            borderRadius: '20px',
                            background: '#e0f2fe',
                            color: '#0369a1',
                            fontSize: '0.875rem',
                            fontWeight: '600'
                          }}>
                            <BoxSeamFill size={14} />
                            {customer.orderCount || 0}
                          </div>
                        </td>
                        <td style={{ padding: '1rem', fontWeight: '700', color: '#10b981' }}>
                          ₹{(customer.totalSpent || 0).toLocaleString('en-IN')}
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <button
                            onClick={() => toggleCustomerStatus(customer)}
                            style={{
                              padding: '0.375rem 0.75rem',
                              borderRadius: '20px',
                              fontSize: '0.8rem',
                              fontWeight: '600',
                              border: 'none',
                              cursor: 'pointer',
                              background: customer.isActive ? '#d1fae5' : '#fee2e2',
                              color: customer.isActive ? '#065f46' : '#991b1b',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.375rem',
                              transition: 'all 0.3s ease'
                            }}
                          >
                            {customer.isActive ? <CheckCircleFill size={14} /> : <XCircleFill size={14} />}
                            {customer.isActive ? 'Active' : 'Inactive'}
                          </button>
                        </td>
                        <td style={{ padding: '1rem', color: '#666', fontSize: '0.875rem' }}>
                          {new Date(customer.createdAt).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <div style={{
                            display: 'flex',
                            gap: '0.5rem',
                            justifyContent: 'center'
                          }}>
                            <button
                              onClick={() => fetchCustomerDetails(customer.id)}
                              style={{
                                background: '#e0f2fe',
                                color: '#0369a1',
                                border: 'none',
                                padding: '0.5rem',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseEnter={(e) => e.target.style.background = '#bae6fd'}
                              onMouseLeave={(e) => e.target.style.background = '#e0f2fe'}
                            >
                              <EyeFill size={16} />
                            </button>
                            <button
                              onClick={() => deleteCustomer(customer.id)}
                              style={{
                                background: '#fee2e2',
                                color: '#dc2626',
                                border: 'none',
                                padding: '0.5rem',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseEnter={(e) => e.target.style.background = '#fecaca'}
                              onMouseLeave={(e) => e.target.style.background = '#fee2e2'}
                            >
                              <Trash3Fill size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem'
          }}
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            style={{
              background: 'white',
              borderRadius: '20px',
              padding: '2rem',
              maxWidth: '700px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem',
              paddingBottom: '1rem',
              borderBottom: '2px solid #f0f0f0'
            }}>
              <div>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#333',
                  marginBottom: '0.25rem'
                }}>
                  Customer Details
                </h2>
                <p style={{ color: '#666', fontSize: '0.95rem' }}>
                  @{selectedCustomer.username}
                </p>
              </div>
              <button
                onClick={() => setSelectedCustomer(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '2rem',
                  color: '#999',
                  cursor: 'pointer',
                  lineHeight: 1
                }}
              >
                ×
              </button>
            </div>

            {/* Customer Info */}
            <div style={{
              display: 'grid',
              gap: '1.5rem'
            }}>
              {/* Profile */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                padding: '1.5rem',
                background: '#f9fafb',
                borderRadius: '12px'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: '#F47D31',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: '700',
                  fontSize: '2rem'
                }}>
                  {selectedCustomer.fullName?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: '#333',
                    marginBottom: '0.5rem'
                  }}>
                    {selectedCustomer.fullName}
                  </h3>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                    padding: '0.375rem 0.75rem',
                    borderRadius: '20px',
                    background: selectedCustomer.isActive ? '#d1fae5' : '#fee2e2',
                    color: selectedCustomer.isActive ? '#065f46' : '#991b1b',
                    fontSize: '0.875rem',
                    fontWeight: '600'
                  }}>
                    {selectedCustomer.isActive ? 'Active' : 'Inactive'}
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div>
                <h3 style={{
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  color: '#333',
                  marginBottom: '1rem'
                }}>
                  Contact Information
                </h3>
                <div style={{
                  background: '#f9fafb',
                  padding: '1.25rem',
                  borderRadius: '12px',
                  display: 'grid',
                  gap: '1rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <EnvelopeFill size={20} style={{ color: '#F47D31' }} />
                    <div>
                      <div style={{ fontSize: '0.875rem', color: '#666' }}>Email</div>
                      <div style={{ fontWeight: '600', color: '#333' }}>{selectedCustomer.email}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <TelephoneFill size={20} style={{ color: '#F47D31' }} />
                    <div>
                      <div style={{ fontSize: '0.875rem', color: '#666' }}>Phone</div>
                      <div style={{ fontWeight: '600', color: '#333' }}>
                        {selectedCustomer.phoneNumber || 'Not provided'}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <GeoAltFill size={20} style={{ color: '#F47D31' }} />
                    <div>
                      <div style={{ fontSize: '0.875rem', color: '#666' }}>Address</div>
                      <div style={{ fontWeight: '600', color: '#333' }}>
                        {selectedCustomer.address || 'Not provided'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div>
                <h3 style={{
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  color: '#333',
                  marginBottom: '1rem'
                }}>
                  Statistics
                </h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: '1rem'
                }}>
                  <div style={{
                    padding: '1.25rem',
                    background: '#e0f2fe',
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}>
                    <BoxSeamFill size={24} style={{ color: '#0369a1', marginBottom: '0.5rem' }} />
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#333' }}>
                      {selectedCustomer.orderCount || 0}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#666' }}>Orders</div>
                  </div>
                  <div style={{
                    padding: '1.25rem',
                    background: '#d1fae5',
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}>
                    <CurrencyDollar size={24} style={{ color: '#10b981', marginBottom: '0.5rem' }} />
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#333' }}>
                      ₹{(selectedCustomer.totalSpent || 0).toLocaleString('en-IN')}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#666' }}>Total Spent</div>
                  </div>
                  <div style={{
                    padding: '1.25rem',
                    background: '#fef3c7',
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}>
                    <CalendarCheckFill size={24} style={{ color: '#f59e0b', marginBottom: '0.5rem' }} />
                    <div style={{ fontSize: '1rem', fontWeight: '700', color: '#333' }}>
                      {new Date(selectedCustomer.createdAt).toLocaleDateString('en-IN', {
                        month: 'short',
                        year: 'numeric'
                      })}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#666' }}>Joined</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
