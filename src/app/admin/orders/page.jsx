'use client'
import { useState, useEffect } from 'react'
import {
  Search,
  EyeFill,
  CheckCircleFill,
  XCircleFill,
  ClockFill,
  Truck,
  BoxSeamFill,
  Download,
  PersonFill,
  EnvelopeFill,
  TelephoneFill,
  GeoAltFill
} from 'react-bootstrap-icons'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

const statusOptions = ['All', 'PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED']

const statusColors = {
  PENDING: { bg: '#fef3c7', text: '#92400e' },
  PROCESSING: { bg: '#dbeafe', text: '#1e40af' },
  SHIPPED: { bg: '#e0e7ff', text: '#4338ca' },
  DELIVERED: { bg: '#d1fae5', text: '#065f46' },
  CANCELLED: { bg: '#fee2e2', text: '#991b1b' }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([])
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [updating, setUpdating] = useState(false)
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [pageSize] = useState(10)

  // Fetch orders on mount and when page/status changes
  useEffect(() => {
    if (selectedStatus === 'All') {
      fetchOrders()
    } else {
      fetchOrdersByStatus(selectedStatus)
    }
  }, [currentPage, selectedStatus])

const fetchOrders = async () => {
  try {
    setLoading(true)
    const token = localStorage.getItem('token')
    
    if (!token) {
      console.error('No token found')
      window.location.href = '/login'
      return
    }

    const response = await fetch(
      `${API_URL}/api/admin/orders?page=${currentPage}&size=${pageSize}&sort=createdAt,desc`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    )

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
      setOrders(data.content || [])
      setTotalPages(data.totalPages || 0)
    } else {
      const errorText = await response.text()
      console.error('Failed to fetch orders:', response.status, errorText)
      alert(`Failed to fetch orders: ${response.status}`)
    }
  } catch (error) {
    console.error('Error fetching orders:', error)
    alert('Error connecting to server. Please check if backend is running.')
  } finally {
    setLoading(false)
  }
}


  const fetchOrdersByStatus = async (status) => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      const response = await fetch(
        `${API_URL}/api/admin/orders/status/${status}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      )

      if (response.ok) {
        const data = await response.json()
        setOrders(data)
        setTotalPages(0) // No pagination for status filter
      }
    } catch (error) {
      console.error('Error fetching orders by status:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchOrderDetails = async (orderId) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/orders/${orderId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setSelectedOrder(data)
      }
    } catch (error) {
      console.error('Error fetching order details:', error)
    }
  }

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      setUpdating(true)
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      })

      if (response.ok) {
        const updatedOrder = await response.json()
        setOrders(orders.map(order =>
          order.id === orderId ? updatedOrder : order
        ))
        setSelectedOrder(updatedOrder)
        alert('Order status updated successfully!')
      } else {
        alert('Failed to update order status')
      }
    } catch (error) {
      console.error('Error updating order:', error)
      alert('Error updating order status')
    } finally {
      setUpdating(false)
    }
  }

  const filteredOrders = orders.filter(order => {
    if (!searchQuery) return true
    
    const searchLower = searchQuery.toLowerCase()
    return (
      order.orderId?.toLowerCase().includes(searchLower) ||
      order.customerName?.toLowerCase().includes(searchLower) ||
      order.customerEmail?.toLowerCase().includes(searchLower) ||
      order.user?.fullName?.toLowerCase().includes(searchLower) ||
      order.user?.email?.toLowerCase().includes(searchLower)
    )
  })

  const getStatusIcon = (status) => {
    switch(status) {
      case 'PENDING': return <ClockFill size={16} />
      case 'PROCESSING': return <BoxSeamFill size={16} />
      case 'SHIPPED': return <Truck size={16} />
      case 'DELIVERED': return <CheckCircleFill size={16} />
      case 'CANCELLED': return <XCircleFill size={16} />
      default: return null
    }
  }

  const exportOrders = () => {
    const headers = ['Order ID', 'Customer', 'Email', 'Total', 'Status', 'Date']
    const rows = filteredOrders.map(order => [
      order.orderId,
      order.customerName || order.user?.fullName,
      order.customerEmail || order.user?.email,
      order.totalAmount,
      order.status,
      new Date(order.createdAt).toLocaleDateString()
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `orders-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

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
              Orders Management
            </h1>
            <p style={{ color: '#666' }}>
              {filteredOrders.length} orders found
            </p>
          </div>
          <button
            onClick={exportOrders}
            style={{
              background: '#10b981',
              color: 'white',
              border: 'none',
              padding: '0.875rem 1.5rem',
              borderRadius: '12px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            <Download size={18} />
            Export Orders
          </button>
        </div>

        {/* Filters & Search */}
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
                placeholder="Search by Order ID, Customer Name or Email..."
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
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {statusOptions.map(status => (
                <button
                  key={status}
                  onClick={() => {
                    setSelectedStatus(status)
                    setCurrentPage(0)
                  }}
                  style={{
                    padding: '0.625rem 1.25rem',
                    background: selectedStatus === status ? '#F47D31' : 'white',
                    color: selectedStatus === status ? 'white' : '#666',
                    border: selectedStatus === status ? 'none' : '1px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedStatus !== status) {
                      e.target.style.background = '#f3f4f6'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedStatus !== status) {
                      e.target.style.background = 'white'
                    }
                  }}
                >
                  {status === 'All' ? 'All' : status.charAt(0) + status.slice(1).toLowerCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          overflow: 'hidden'
        }}>
          {loading ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#999' }}>
              Loading orders...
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
                    }}>Order ID</th>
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
                    }}>Items</th>
                    <th style={{
                      padding: '1rem',
                      textAlign: 'left',
                      fontWeight: '600',
                      color: '#666',
                      fontSize: '0.875rem',
                      borderBottom: '2px solid #e5e7eb'
                    }}>Total</th>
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
                    }}>Date</th>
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
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{
                        padding: '3rem',
                        textAlign: 'center',
                        color: '#999'
                      }}>
                        No orders found
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr
                        key={order.id}
                        style={{
                          borderBottom: '1px solid #f0f0f0',
                          transition: 'background 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#f9fafb'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                      >
                        <td style={{ padding: '1rem', fontWeight: '600', color: '#F47D31' }}>
                          {order.orderId}
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <div style={{ fontWeight: '600', color: '#333', marginBottom: '0.25rem' }}>
                            {order.customerName || order.user?.fullName || 'N/A'}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#999' }}>
                            {order.customerEmail || order.user?.email || 'N/A'}
                          </div>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <div style={{ fontSize: '0.875rem', color: '#666' }}>
                            {order.orderItems?.length || 0} item{order.orderItems?.length > 1 ? 's' : ''}
                          </div>
                        </td>
                        <td style={{ padding: '1rem', fontWeight: '700', color: '#333' }}>
                          ₹{order.totalAmount?.toLocaleString('en-IN')}
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.375rem',
                            padding: '0.375rem 0.75rem',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            fontWeight: '600',
                            background: statusColors[order.status]?.bg,
                            color: statusColors[order.status]?.text
                          }}>
                            {getStatusIcon(order.status)}
                            {order.status?.charAt(0) + order.status?.slice(1).toLowerCase()}
                          </span>
                        </td>
                        <td style={{ padding: '1rem', color: '#666', fontSize: '0.875rem' }}>
                          {new Date(order.createdAt).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <button
                            onClick={() => fetchOrderDetails(order.id)}
                            style={{
                              background: '#e0f2fe',
                              color: '#0369a1',
                              border: 'none',
                              padding: '0.5rem 1rem',
                              borderRadius: '8px',
                              fontSize: '0.875rem',
                              fontWeight: '600',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.375rem',
                              transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.target.style.background = '#bae6fd'}
                            onMouseLeave={(e) => e.target.style.background = '#e0f2fe'}
                          >
                            <EyeFill size={14} />
                            View
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {selectedStatus === 'All' && totalPages > 1 && (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1.5rem',
              borderTop: '1px solid #f0f0f0'
            }}>
              <button
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
                style={{
                  padding: '0.5rem 1rem',
                  background: currentPage === 0 ? '#f3f4f6' : '#F47D31',
                  color: currentPage === 0 ? '#999' : 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: currentPage === 0 ? 'not-allowed' : 'pointer',
                  fontWeight: '600'
                }}
              >
                Previous
              </button>
              <span style={{ padding: '0 1rem', color: '#666' }}>
                Page {currentPage + 1} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage >= totalPages - 1}
                style={{
                  padding: '0.5rem 1rem',
                  background: currentPage >= totalPages - 1 ? '#f3f4f6' : '#F47D31',
                  color: currentPage >= totalPages - 1 ? '#999' : 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: currentPage >= totalPages - 1 ? 'not-allowed' : 'pointer',
                  fontWeight: '600'
                }}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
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
          onClick={() => setSelectedOrder(null)}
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
                  Order Details
                </h2>
                <p style={{ color: '#666', fontSize: '0.95rem' }}>
                  {selectedOrder.orderId}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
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
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: '700',
                color: '#333',
                marginBottom: '1rem'
              }}>
                Customer Information
              </h3>
              <div style={{
                background: '#f9fafb',
                padding: '1.25rem',
                borderRadius: '12px',
                display: 'grid',
                gap: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <PersonFill size={20} style={{ color: '#F47D31' }} />
                  <div>
                    <div style={{ fontSize: '0.875rem', color: '#666' }}>Name</div>
                    <div style={{ fontWeight: '600', color: '#333' }}>
                      {selectedOrder.customerName || selectedOrder.user?.fullName || 'N/A'}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <EnvelopeFill size={20} style={{ color: '#F47D31' }} />
                  <div>
                    <div style={{ fontSize: '0.875rem', color: '#666' }}>Email</div>
                    <div style={{ fontWeight: '600', color: '#333' }}>
                      {selectedOrder.customerEmail || selectedOrder.user?.email || 'N/A'}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <TelephoneFill size={20} style={{ color: '#F47D31' }} />
                  <div>
                    <div style={{ fontSize: '0.875rem', color: '#666' }}>Phone</div>
                    <div style={{ fontWeight: '600', color: '#333' }}>
                      {selectedOrder.phoneNumber || 'N/A'}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <GeoAltFill size={20} style={{ color: '#F47D31' }} />
                  <div>
                    <div style={{ fontSize: '0.875rem', color: '#666' }}>Address</div>
                    <div style={{ fontWeight: '600', color: '#333' }}>
                      {selectedOrder.shippingAddress || 'N/A'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Products */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: '700',
                color: '#333',
                marginBottom: '1rem'
              }}>
                Order Items
              </h3>
              {selectedOrder.orderItems?.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '1rem',
                    background: '#f9fafb',
                    borderRadius: '12px',
                    marginBottom: '0.75rem'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: '600', color: '#333', marginBottom: '0.25rem' }}>
                      {item.productTitle || item.productName || 'Product'}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#666' }}>
                      Qty: {item.quantity} × ₹{item.price?.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div style={{ fontWeight: '700', color: '#F47D31' }}>
                    ₹{((item.quantity || 0) * (item.price || 0)).toLocaleString('en-IN')}
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div style={{
              padding: '1.25rem',
              background: '#f9fafb',
              borderRadius: '12px',
              marginBottom: '2rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.75rem'
              }}>
                <span style={{ color: '#666' }}>Payment Method:</span>
                <span style={{ fontWeight: '600', color: '#333' }}>
                  {selectedOrder.paymentMethod || 'Online'}
                </span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.75rem'
              }}>
                <span style={{ color: '#666' }}>Order Date:</span>
                <span style={{ fontWeight: '600', color: '#333' }}>
                  {new Date(selectedOrder.createdAt).toLocaleString('en-IN')}
                </span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '0.75rem',
                borderTop: '2px solid #e5e7eb'
              }}>
                <span style={{ fontSize: '1.1rem', fontWeight: '700' }}>Total Amount:</span>
                <span style={{ fontSize: '1.25rem', fontWeight: '700', color: '#F47D31' }}>
                  ₹{selectedOrder.totalAmount?.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Update Status */}
            <div>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: '700',
                color: '#333',
                marginBottom: '1rem'
              }}>
                Update Order Status
              </h3>
              <div style={{
                display: 'flex',
                gap: '0.75rem',
                flexWrap: 'wrap'
              }}>
                {['PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map(status => (
                  <button
                    key={status}
                    onClick={() => updateOrderStatus(selectedOrder.id, status)}
                    disabled={selectedOrder.status === status || updating}
                    style={{
                      flex: '1',
                      minWidth: '120px',
                      padding: '0.75rem',
                      background: selectedOrder.status === status ? statusColors[status]?.bg : 'white',
                      color: selectedOrder.status === status ? statusColors[status]?.text : '#666',
                      border: `2px solid ${selectedOrder.status === status ? 'transparent' : '#e0e0e0'}`,
                      borderRadius: '10px',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      cursor: (selectedOrder.status === status || updating) ? 'not-allowed' : 'pointer',
                      opacity: selectedOrder.status === status ? 1 : 0.8,
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (selectedOrder.status !== status && !updating) {
                        e.target.style.borderColor = '#F47D31'
                        e.target.style.opacity = '1'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (selectedOrder.status !== status && !updating) {
                        e.target.style.borderColor = '#e0e0e0'
                        e.target.style.opacity = '0.8'
                      }
                    }}
                  >
                    {updating ? 'Updating...' : status.charAt(0) + status.slice(1).toLowerCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
