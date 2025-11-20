'use client'
import { useState, useEffect } from 'react'
import {
  GearFill,
  ShopWindow,
  Truck,
  CurrencyRupee,
  EnvelopeFill,
  ShieldLockFill,
  BellFill,
  PaletteFill,
  CheckCircleFill
} from 'react-bootstrap-icons'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('general')
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState({
    // General Settings
    siteName: 'ARGHYA',
    siteEmail: 'info@arghyacg.com',
    sitePhone: '+91 8688153065',
    siteAddress: 'India',
    
    // Shipping Settings
    freeShippingThreshold: 500,
    standardShippingCost: 50,
    expressShippingCost: 150,
    
    // Tax Settings
    gstRate: 18,
    enableGST: true,
    
    // Email Settings
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
    smtpUsername: '',
    smtpPassword: '',
    
    // Notification Settings
    orderNotifications: true,
    customerNotifications: true,
    lowStockAlerts: true,
    lowStockThreshold: 10,
    
    // Payment Settings
    enableCOD: true,
    enableOnlinePayment: true,
    
    // Theme Settings
    primaryColor: '#F47D31',
    secondaryColor: '#6F1F70',
    accentColor: '#e9bf67'
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/settings`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setSettings({ ...settings, ...data })
      }
    } catch (error) {
      console.error('Error fetching settings:', error)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(settings)
      })

      if (response.ok) {
        alert('Settings saved successfully!')
      } else {
        alert('Failed to save settings')
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      alert('Error saving settings')
    } finally {
      setSaving(false)
    }
  }

  const handleChange = (field, value) => {
    setSettings({ ...settings, [field]: value })
  }

  const tabs = [
    { id: 'general', label: 'General', icon: ShopWindow },
    { id: 'shipping', label: 'Shipping', icon: Truck },
    { id: 'tax', label: 'Tax', icon: CurrencyRupee },
    { id: 'email', label: 'Email', icon: EnvelopeFill },
    { id: 'notifications', label: 'Notifications', icon: BellFill },
    { id: 'payment', label: 'Payment', icon: ShieldLockFill },
    { id: 'theme', label: 'Theme', icon: PaletteFill }
  ]

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      background: '#f8f9fa',
      padding: '2rem'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
            <GearFill size={32} style={{ color: '#F47D31' }} />
            <h1 style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: '#333'
            }}>
              Settings
            </h1>
          </div>
          <p style={{ color: '#666' }}>
            Manage your store settings and preferences
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem' }}>
          {/* Sidebar Tabs */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '1.5rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            height: 'fit-content'
          }}>
            {tabs.map(tab => {
              const IconComponent = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    background: activeTab === tab.id ? '#FFF5EE' : 'transparent',
                    border: 'none',
                    borderRadius: '10px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '0.5rem',
                    transition: 'all 0.3s ease',
                    color: activeTab === tab.id ? '#F47D31' : '#666',
                    fontWeight: activeTab === tab.id ? '600' : '500'
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== tab.id) {
                      e.target.style.background = '#f9fafb'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab.id) {
                      e.target.style.background = 'transparent'
                    }
                  }}
                >
                  <IconComponent size={20} />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Content Area */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
          }}>
            {/* General Settings */}
            {activeTab === 'general' && (
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
                  General Settings
                </h2>
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      Site Name
                    </label>
                    <input
                      type="text"
                      value={settings.siteName}
                      onChange={(e) => handleChange('siteName', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={settings.siteEmail}
                      onChange={(e) => handleChange('siteEmail', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      Contact Phone
                    </label>
                    <input
                      type="tel"
                      value={settings.sitePhone}
                      onChange={(e) => handleChange('sitePhone', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      Business Address
                    </label>
                    <textarea
                      value={settings.siteAddress}
                      onChange={(e) => handleChange('siteAddress', e.target.value)}
                      rows={3}
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none',
                        resize: 'vertical'
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Shipping Settings */}
            {activeTab === 'shipping' && (
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
                  Shipping Settings
                </h2>
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      Free Shipping Threshold (₹)
                    </label>
                    <input
                      type="number"
                      value={settings.freeShippingThreshold}
                      onChange={(e) => handleChange('freeShippingThreshold', Number(e.target.value))}
                      min="0"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                    <p style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.5rem' }}>
                      Orders above this amount get free shipping
                    </p>
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      Standard Shipping Cost (₹)
                    </label>
                    <input
                      type="number"
                      value={settings.standardShippingCost}
                      onChange={(e) => handleChange('standardShippingCost', Number(e.target.value))}
                      min="0"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      Express Shipping Cost (₹)
                    </label>
                    <input
                      type="number"
                      value={settings.expressShippingCost}
                      onChange={(e) => handleChange('expressShippingCost', Number(e.target.value))}
                      min="0"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Tax Settings */}
            {activeTab === 'tax' && (
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
                  Tax Settings
                </h2>
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer'
                  }}>
                    <input
                      type="checkbox"
                      checked={settings.enableGST}
                      onChange={(e) => handleChange('enableGST', e.target.checked)}
                      style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                    />
                    <span style={{ fontWeight: '600', color: '#333' }}>Enable GST</span>
                  </label>
                  {settings.enableGST && (
                    <div>
                      <label style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                        fontWeight: '600',
                        color: '#333'
                      }}>
                        GST Rate (%)
                      </label>
                      <input
                        type="number"
                        value={settings.gstRate}
                        onChange={(e) => handleChange('gstRate', Number(e.target.value))}
                        min="0"
                        max="100"
                        step="0.1"
                        style={{
                          width: '100%',
                          padding: '0.875rem',
                          border: '1px solid #e0e0e0',
                          borderRadius: '10px',
                          fontSize: '0.95rem',
                          outline: 'none'
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Email Settings */}
            {activeTab === 'email' && (
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
                  Email Settings
                </h2>
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      SMTP Host
                    </label>
                    <input
                      type="text"
                      value={settings.smtpHost}
                      onChange={(e) => handleChange('smtpHost', e.target.value)}
                      placeholder="smtp.gmail.com"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      SMTP Port
                    </label>
                    <input
                      type="number"
                      value={settings.smtpPort}
                      onChange={(e) => handleChange('smtpPort', Number(e.target.value))}
                      placeholder="587"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      SMTP Username
                    </label>
                    <input
                      type="email"
                      value={settings.smtpUsername}
                      onChange={(e) => handleChange('smtpUsername', e.target.value)}
                      placeholder="your-email@gmail.com"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      SMTP Password
                    </label>
                    <input
                      type="password"
                      value={settings.smtpPassword}
                      onChange={(e) => handleChange('smtpPassword', e.target.value)}
                      placeholder="••••••••"
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
                  Notification Settings
                </h2>
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer'
                  }}>
                    <input
                      type="checkbox"
                      checked={settings.orderNotifications}
                      onChange={(e) => handleChange('orderNotifications', e.target.checked)}
                      style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                    />
                    <span style={{ fontWeight: '600', color: '#333' }}>Order Notifications</span>
                  </label>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer'
                  }}>
                    <input
                      type="checkbox"
                      checked={settings.customerNotifications}
                      onChange={(e) => handleChange('customerNotifications', e.target.checked)}
                      style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                    />
                    <span style={{ fontWeight: '600', color: '#333' }}>Customer Notifications</span>
                  </label>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer'
                  }}>
                    <input
                      type="checkbox"
                      checked={settings.lowStockAlerts}
                      onChange={(e) => handleChange('lowStockAlerts', e.target.checked)}
                      style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                    />
                    <span style={{ fontWeight: '600', color: '#333' }}>Low Stock Alerts</span>
                  </label>
                  {settings.lowStockAlerts && (
                    <div>
                      <label style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                        fontWeight: '600',
                        color: '#333'
                      }}>
                        Low Stock Threshold
                      </label>
                      <input
                        type="number"
                        value={settings.lowStockThreshold}
                        onChange={(e) => handleChange('lowStockThreshold', Number(e.target.value))}
                        min="0"
                        style={{
                          width: '100%',
                          padding: '0.875rem',
                          border: '1px solid #e0e0e0',
                          borderRadius: '10px',
                          fontSize: '0.95rem',
                          outline: 'none'
                        }}
                      />
                      <p style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.5rem' }}>
                        Get notified when stock falls below this number
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Payment Settings */}
            {activeTab === 'payment' && (
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
                  Payment Settings
                </h2>
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer'
                  }}>
                    <input
                      type="checkbox"
                      checked={settings.enableCOD}
                      onChange={(e) => handleChange('enableCOD', e.target.checked)}
                      style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                    />
                    <span style={{ fontWeight: '600', color: '#333' }}>Enable Cash on Delivery</span>
                  </label>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer'
                  }}>
                    <input
                      type="checkbox"
                      checked={settings.enableOnlinePayment}
                      onChange={(e) => handleChange('enableOnlinePayment', e.target.checked)}
                      style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                    />
                    <span style={{ fontWeight: '600', color: '#333' }}>Enable Online Payment</span>
                  </label>
                </div>
              </div>
            )}

            {/* Theme Settings */}
            {activeTab === 'theme' && (
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
                  Theme Settings
                </h2>
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      Primary Color
                    </label>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <input
                        type="color"
                        value={settings.primaryColor}
                        onChange={(e) => handleChange('primaryColor', e.target.value)}
                        style={{
                          width: '80px',
                          height: '50px',
                          border: '1px solid #e0e0e0',
                          borderRadius: '10px',
                          cursor: 'pointer'
                        }}
                      />
                      <input
                        type="text"
                        value={settings.primaryColor}
                        onChange={(e) => handleChange('primaryColor', e.target.value)}
                        style={{
                          flex: 1,
                          padding: '0.875rem',
                          border: '1px solid #e0e0e0',
                          borderRadius: '10px',
                          fontSize: '0.95rem',
                          outline: 'none'
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      Secondary Color
                    </label>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <input
                        type="color"
                        value={settings.secondaryColor}
                        onChange={(e) => handleChange('secondaryColor', e.target.value)}
                        style={{
                          width: '80px',
                          height: '50px',
                          border: '1px solid #e0e0e0',
                          borderRadius: '10px',
                          cursor: 'pointer'
                        }}
                      />
                      <input
                        type="text"
                        value={settings.secondaryColor}
                        onChange={(e) => handleChange('secondaryColor', e.target.value)}
                        style={{
                          flex: 1,
                          padding: '0.875rem',
                          border: '1px solid #e0e0e0',
                          borderRadius: '10px',
                          fontSize: '0.95rem',
                          outline: 'none'
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: '600',
                      color: '#333'
                    }}>
                      Accent Color
                    </label>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <input
                        type="color"
                        value={settings.accentColor}
                        onChange={(e) => handleChange('accentColor', e.target.value)}
                        style={{
                          width: '80px',
                          height: '50px',
                          border: '1px solid #e0e0e0',
                          borderRadius: '10px',
                          cursor: 'pointer'
                        }}
                      />
                      <input
                        type="text"
                        value={settings.accentColor}
                        onChange={(e) => handleChange('accentColor', e.target.value)}
                        style={{
                          flex: 1,
                          padding: '0.875rem',
                          border: '1px solid #e0e0e0',
                          borderRadius: '10px',
                          fontSize: '0.95rem',
                          outline: 'none'
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div style={{
              marginTop: '2rem',
              paddingTop: '2rem',
              borderTop: '2px solid #f0f0f0'
            }}>
              <button
                onClick={handleSave}
                disabled={saving}
                style={{
                  padding: '1rem 2rem',
                  background: saving ? '#ccc' : 'linear-gradient(135deg, #F47D31 0%, #e06520 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: saving ? 'not-allowed' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.3s ease',
                  boxShadow: saving ? 'none' : '0 4px 12px rgba(244, 125, 49, 0.3)'
                }}
                onMouseEnter={(e) => {
                  if (!saving) e.target.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  if (!saving) e.target.style.transform = 'translateY(0)'
                }}
              >
                <CheckCircleFill size={20} />
                {saving ? 'Saving...' : 'Save Settings'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
