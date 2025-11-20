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
  XCircleFill,
  CloudUploadFill
} from 'react-bootstrap-icons'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export default function AdminProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [imagePreview, setImagePreview] = useState(null)
  const fileInputRef = useRef(null)
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [pageSize] = useState(10)
  
  const [formData, setFormData] = useState({
    title: '',
    sku: '',
    categoryId: '',
    price: '',
    discountPrice: '',
    stockQuantity: '',
    description: '',
    specifications: '',
    imageUrl: '',
    isActive: true,
    isFeatured: false
  })

  // Fetch products on mount and when page changes
  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [currentPage])

  // Search products when query changes
  useEffect(() => {
    if (searchQuery) {
      searchProducts()
    } else {
      fetchProducts()
    }
  }, [searchQuery])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      
      if (!token) {
        console.error('No token found')
        window.location.href = '/login'
        return
      }

      const response = await fetch(
        `${API_URL}/api/admin/products?page=${currentPage}&size=${pageSize}&sort=createdAt,desc`,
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
        setProducts(data.content || [])
        setTotalPages(data.totalPages || 0)
      } else {
        const errorText = await response.text()
        console.error('Failed to fetch products:', response.status, errorText)
        alert(`Failed to fetch products: ${response.status}`)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      alert('Error connecting to server. Please check if backend is running.')
    } finally {
      setLoading(false)
    }
  }

  const searchProducts = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      const response = await fetch(
        `${API_URL}/api/admin/products/search?keyword=${encodeURIComponent(searchQuery)}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )
      
      if (response.ok) {
        const data = await response.json()
        setProducts(data)
      }
    } catch (error) {
      console.error('Error searching products:', error)
    } finally {
      setLoading(false)
    }
  }

  // ✅ KEEP ONLY THIS fetchCategories FUNCTION
  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem('token')
      
      if (!token) {
        return
      }

      const response = await fetch(`${API_URL}/api/admin/categories`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setCategories(data)
      } else {
        console.error('Failed to fetch categories:', response.status)
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const handleAdd = () => {
    setEditingProduct(null)
    setFormData({
      title: '',
      sku: '',
      categoryId: '',
      price: '',
      discountPrice: '',
      stockQuantity: '',
      description: '',
      specifications: '',
      imageUrl: '',
      isActive: true,
      isFeatured: false
    })
    setImagePreview(null)
    setShowModal(true)
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setFormData({
      title: product.title || '',
      sku: product.sku || '',
      categoryId: product.categoryId || product.category?.id || '',
      price: product.price || '',
      discountPrice: product.discountPrice || '',
      stockQuantity: product.stockQuantity || '',
      description: product.description || '',
      specifications: product.specifications || '',
      imageUrl: product.imageUrl || '',
      isActive: product.isActive !== false,
      isFeatured: product.isFeatured || false
    })
    setImagePreview(product.imageUrl || null)
    setShowModal(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/products/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        setProducts(products.filter(p => p.id !== id))
        alert('Product deleted successfully!')
      } else {
        alert('Failed to delete product')
      }
    } catch (error) {
      console.error('Error deleting product:', error)
      alert('Error deleting product')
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
      const token = localStorage.getItem('token')
      const formDataUpload = new FormData()
      formDataUpload.append('image', file)

      const response = await fetch(`${API_URL}/api/admin/upload/image`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataUpload
      })

      if (response.ok) {
        const data = await response.json()
        const imageUrl = data.url || data.imageUrl
        setFormData({ ...formData, imageUrl: imageUrl })
        setImagePreview(imageUrl)
        alert('Image uploaded successfully!')
      } else {
        // Fallback: Use local preview
        const reader = new FileReader()
        reader.onload = (e) => {
          setImagePreview(e.target.result)
          setFormData({ ...formData, imageUrl: e.target.result })
        }
        reader.readAsDataURL(file)
      }
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('Error uploading image')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title || !formData.sku || !formData.categoryId || !formData.price) {
      alert('Please fill in all required fields')
      return
    }

    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      const url = editingProduct 
        ? `${API_URL}/api/admin/products/${editingProduct.id}`
        : `${API_URL}/api/admin/products`
      
      const method = editingProduct ? 'PUT' : 'POST'

      const payload = {
        title: formData.title,
        sku: formData.sku,
        categoryId: parseInt(formData.categoryId),
        price: parseFloat(formData.price),
        discountPrice: formData.discountPrice ? parseFloat(formData.discountPrice) : null,
        stockQuantity: parseInt(formData.stockQuantity) || 0,
        description: formData.description,
        specifications: formData.specifications,
        imageUrl: formData.imageUrl,
        isActive: formData.isActive,
        isFeatured: formData.isFeatured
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
        const savedProduct = await response.json()
        
        if (editingProduct) {
          setProducts(products.map(p => p.id === editingProduct.id ? savedProduct : p))
          alert('Product updated successfully!')
        } else {
          setProducts([savedProduct, ...products])
          alert('Product created successfully!')
        }
        
        setShowModal(false)
        fetchProducts() // Refresh the list
      } else {
        const error = await response.json()
        alert(error.message || 'Failed to save product')
      }
    } catch (error) {
      console.error('Error saving product:', error)
      alert('Error saving product')
    } finally {
      setLoading(false)
    }
  }

  const toggleStatus = async (product) => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/api/admin/products/${product.id}/toggle-active`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const updated = await response.json()
        setProducts(products.map(p => p.id === product.id ? updated : p))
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

  // ... rest of your JSX remains the same ...
  // (Keep all the return statement with the table and modal)
  
  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      background: '#f8f9fa',
      padding: '2rem'
    }}>
      {/* ... rest of your JSX code stays exactly the same ... */}
    </div>
  )
}
