'use client'
import { useState, useEffect, useRef } from 'react'
import {
  Search,
  PlusCircleFill,
  PencilSquare,
  Trash3Fill,
  EyeFill,
  EyeSlashFill,
  ImageFill,
  XCircleFill
} from 'react-bootstrap-icons'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [imagePreview, setImagePreview] = useState(null)
  const fileInputRef = useRef(null)
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    imageUrl: '',
    isActive: true
  })

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories()
  }, [])

const fetchCategories = async () => {
  try {
    setLoading(true)
    const token = localStorage.getItem('token')
    
    if (!token) {
      console.error('No token found')
      window.location.href = '/login'
      return
    }

    const response = await fetch(`${API_URL}/api/admin/categories`, {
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
      setCategories(data)
    } else {
      const errorText = await response.text()
      console.error('Failed to fetch categories:', response.status, errorText)
      alert(`Failed to fetch categories: ${response.status}`)
    }
  } catch (error) {
    console.error('Error fetching categories:', error)
    alert('Error connecting to server. Please check if backend is running.')
  } finally {
    setLoading(false)
  }
}


  const filteredCategories = categories.filter(cat =>
    cat.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAdd = () => {
    setEditingCategory(null)
    setFormData({
      name: '',
      description: '',
      imageUrl: '',
      isActive: true
    })
    setImagePreview(null)
    setShowModal(true)
  }

  const handleEdit = (category) => {
    setEditingCategory(category)
    setFormData({
      name: category.name || '',
      description: category.description || '',
      imageUrl: category.imageUrl || '',
      isActive: category.isActive !== false
    })
    setImagePreview(category.imageUrl || null)
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this category? All products in this category will be affected.')) return

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/categories/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        setCategories(categories.filter(c => c.id !== id))
        alert('Category deleted successfully!')
      } else {
        alert('Failed to delete category')
      }
    } catch (error) {
      console.error('Error deleting category:', error)
      alert('Error deleting category')
    }
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB')
      return
    }

    setUploading(true)

    try {
      const formDataUpload = new FormData()
      formDataUpload.append('image', file)

      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/upload/image`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataUpload
      })

      if (response.ok) {
        const data = await response.json()
        setFormData({ ...formData, imageUrl: data.url })
        setImagePreview(data.url)
      } else {
        const reader = new FileReader()
        reader.onload = (e) => {
          setImagePreview(e.target.result)
          setFormData({ ...formData, imageUrl: e.target.result })
        }
        reader.readAsDataURL(file)
      }
    } catch (error) {
      console.error('Error uploading image:', error)
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target.result)
        setFormData({ ...formData, imageUrl: e.target.result })
      }
      reader.readAsDataURL(file)
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.name) {
      alert('Please enter category name')
      return
    }

    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      const url = editingCategory 
        ? `${API_URL}/api/admin/categories/${editingCategory.id}`
        : `${API_URL}/api/admin/categories`
      
      const method = editingCategory ? 'PUT' : 'POST'

      const payload = {
        name: formData.name,
        description: formData.description,
        imageUrl: formData.imageUrl,
        isActive: formData.isActive
      }

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      })

      if (response.ok) {
        const savedCategory = await response.json()
        
        if (editingCategory) {
          setCategories(categories.map(c => c.id === editingCategory.id ? savedCategory : c))
          alert('Category updated successfully!')
        } else {
          setCategories([savedCategory, ...categories])
          alert('Category created successfully!')
        }
        
        setShowModal(false)
        setFormData({
          name: '',
          description: '',
          imageUrl: '',
          isActive: true
        })
        setImagePreview(null)
      } else {
        const error = await response.json()
        alert(error.message || 'Failed to save category')
      }
    } catch (error) {
      console.error('Error saving category:', error)
      alert('Error saving category')
    } finally {
      setLoading(false)
    }
  }

  const toggleStatus = async (category) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/categories/${category.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...category,
          isActive: !category.isActive
        })
      })

      if (response.ok) {
        const updated = await response.json()
        setCategories(categories.map(c => c.id === category.id ? updated : c))
      }
    } catch (error) {
      console.error('Error toggling status:', error)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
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
              Categories Management
            </h1>
            <p style={{ color: '#666' }}>
              {filteredCategories.length} categories found
            </p>
          </div>
          <button
            onClick={handleAdd}
            style={{
              background: 'linear-gradient(135deg, #F47D31 0%, #e06520 100%)',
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
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(244, 125, 49, 0.3)'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            <PlusCircleFill size={20} />
            Add Category
          </button>
        </div>

        {/* Search */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '1.5rem',
          marginBottom: '2rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
        }}>
          <div style={{ position: 'relative', maxWidth: '500px' }}>
            <input
              type="text"
              placeholder="Search categories..."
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
        </div>

        {/* Categories Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {loading && categories.length === 0 ? (
            <div style={{
              gridColumn: '1 / -1',
              padding: '3rem',
              textAlign: 'center',
              color: '#999'
            }}>
              Loading categories...
            </div>
          ) : filteredCategories.length === 0 ? (
            <div style={{
              gridColumn: '1 / -1',
              padding: '3rem',
              textAlign: 'center',
              color: '#999'
            }}>
              No categories found
            </div>
          ) : (
            filteredCategories.map((category) => (
              <div
                key={category.id}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.12)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)'
                }}
              >
                {/* Image */}
                <div style={{
                  width: '100%',
                  height: '180px',
                  background: '#f3f4f6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}>
                  {category.imageUrl ? (
                    <img
                      src={category.imageUrl}
                      alt={category.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  ) : (
                    <ImageFill size={48} style={{ color: '#999' }} />
                  )}
                  
                  {/* Status Badge */}
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    padding: '0.375rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    background: category.isActive ? '#d1fae5' : '#fee2e2',
                    color: category.isActive ? '#065f46' : '#991b1b'
                  }}>
                    {category.isActive ? 'Active' : 'Inactive'}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{
                    fontSize: '1.125rem',
                    fontWeight: '700',
                    color: '#333',
                    marginBottom: '0.5rem'
                  }}>
                    {category.name}
                  </h3>
                  <p style={{
                    fontSize: '0.875rem',
                    color: '#666',
                    marginBottom: '1rem',
                    minHeight: '40px'
                  }}>
                    {category.description || 'No description'}
                  </p>

                  {/* Product Count */}
                  <div style={{
                    fontSize: '0.875rem',
                    color: '#999',
                    marginBottom: '1rem'
                  }}>
                    {category.productCount || 0} products
                  </div>

                  {/* Actions */}
                  <div style={{
                    display: 'flex',
                    gap: '0.5rem'
                  }}>
                    <button
                      onClick={() => toggleStatus(category)}
                      style={{
                        flex: 1,
                        padding: '0.625rem',
                        background: category.isActive ? '#e0f2fe' : '#fee2e2',
                        color: category.isActive ? '#0369a1' : '#dc2626',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.375rem',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {category.isActive ? <EyeFill size={14} /> : <EyeSlashFill size={14} />}
                      {category.isActive ? 'Active' : 'Inactive'}
                    </button>
                    <button
                      onClick={() => handleEdit(category)}
                      style={{
                        padding: '0.625rem',
                        background: '#e0f2fe',
                        color: '#0369a1',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.background = '#bae6fd'}
                      onMouseLeave={(e) => e.target.style.background = '#e0f2fe'}
                    >
                      <PencilSquare size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(category.id)}
                      style={{
                        padding: '0.625rem',
                        background: '#fee2e2',
                        color: '#dc2626',
                        border: 'none',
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
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div style={{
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
        }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '2rem',
            maxWidth: '600px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem'
            }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '2rem',
                  color: '#999',
                  cursor: 'pointer'
                }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                {/* Image Upload */}
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    color: '#333',
                    fontSize: '0.875rem'
                  }}>
                    Category Image
                  </label>
                  <div style={{
                    border: '2px dashed #e0e0e0',
                    borderRadius: '12px',
                    padding: '2rem',
                    textAlign: 'center',
                    background: '#fafafa',
                    cursor: 'pointer'
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  >
                    {imagePreview ? (
                      <div style={{ position: 'relative' }}>
                        <img
                          src={imagePreview}
                          alt="Preview"
                          style={{
                            maxWidth: '200px',
                            maxHeight: '200px',
                            borderRadius: '8px',
                            marginBottom: '1rem'
                          }}
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setImagePreview(null)
                            setFormData({ ...formData, imageUrl: '' })
                          }}
                          style={{
                            position: 'absolute',
                            top: '8px',
                            right: '8px',
                            background: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '32px',
                            height: '32px',
                            cursor: 'pointer',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                          }}
                        >
                          <XCircleFill size={20} style={{ color: '#dc2626' }} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <ImageFill size={48} style={{ color: '#999', marginBottom: '1rem' }} />
                        <p style={{ color: '#666' }}>
                          {uploading ? 'Uploading...' : 'Click to upload image'}
                        </p>
                      </>
                    )}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </div>

                {/* Name */}
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    color: '#333',
                    fontSize: '0.875rem'
                  }}>
                    Category Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter category name"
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

                {/* Description */}
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontWeight: '600',
                    color: '#333',
                    fontSize: '0.875rem'
                  }}>
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Enter category description"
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

                {/* Active Checkbox */}
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer'
                }}>
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleChange}
                    style={{ cursor: 'pointer' }}
                  />
                  <span style={{ fontWeight: '600', color: '#333' }}>Active</span>
                </label>
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    flex: 1,
                    padding: '0.875rem',
                    background: '#f3f4f6',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '1rem'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    flex: 1,
                    padding: '0.875rem',
                    background: loading ? '#ccc' : '#F47D31',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontWeight: '600',
                    fontSize: '1rem'
                  }}
                >
                  {loading ? 'Saving...' : (editingCategory ? 'Update' : 'Create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
