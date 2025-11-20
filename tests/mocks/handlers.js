import { http, HttpResponse } from 'msw';
import {
  mockProducts,
  mockCategories,
  mockUser,
  mockAdmin,
  mockOrders,
  mockWishlist,
  mockCartItems,
} from './mockData';

const API_URL = 'http://localhost:8080/api';
const RELATIVE_API = '/api';

export const handlers = [
  // Auth handlers - with absolute URL
  http.post(`${API_URL}/auth/login`, async ({ request }) => {
    const body = await request.json();

    if (body.email === 'admin@arghya.com' && body.password === 'admin123') {
      return HttpResponse.json({
        success: true,
        data: {
          token: 'mock_admin_token_123',
          user: mockAdmin,
        },
      });
    }

    if (body.email === 'john@example.com' && body.password === 'user123') {
      return HttpResponse.json({
        success: true,
        data: {
          token: 'mock_user_token_456',
          user: mockUser,
        },
      });
    }

    return HttpResponse.json(
      {
        success: false,
        error: 'Invalid credentials',
      },
      { status: 401 }
    );
  }),

  // Auth handlers - with relative URL (for browser/test environment)
  http.post(`${RELATIVE_API}/auth/login`, async ({ request }) => {
    const body = await request.json();

    if (body.email === 'admin@arghya.com' && body.password === 'admin123') {
      return HttpResponse.json({
        success: true,
        data: {
          token: 'mock_admin_token_123',
          user: mockAdmin,
        },
      });
    }

    if (body.email === 'john@example.com' && body.password === 'user123') {
      return HttpResponse.json({
        success: true,
        data: {
          token: 'mock_user_token_456',
          user: mockUser,
        },
      });
    }

    // Allow any other credentials for testing purposes
    return HttpResponse.json({
      success: true,
      data: {
        token: 'mock_test_token',
        user: {
          id: 999,
          email: body.email,
          name: 'Test User',
          role: 'user',
        },
      },
    });
  }),

  http.post(`${API_URL}/auth/register`, async ({ request }) => {
    const body = await request.json();

    return HttpResponse.json({
      success: true,
      data: {
        token: 'mock_new_user_token',
        user: {
          id: 999,
          name: body.name,
          email: body.email,
          role: 'user',
          createdAt: new Date().toISOString(),
        },
      },
    });
  }),

  http.post(`${API_URL}/auth/logout`, () => {
    return HttpResponse.json({
      success: true,
      message: 'Logged out successfully',
    });
  }),

  // Product handlers
  http.get(`${API_URL}/products`, ({ request }) => {
    const url = new URL(request.url);
    const page = url.searchParams.get('page') || 1;
    const limit = url.searchParams.get('limit') || 10;
    const category = url.searchParams.get('category');
    const search = url.searchParams.get('search');

    let filtered = [...mockProducts];

    if (category) {
      filtered = filtered.filter(p => p.category === category);
    }

    if (search) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    const start = (page - 1) * limit;
    const paginatedProducts = filtered.slice(start, start + limit);

    return HttpResponse.json({
      success: true,
      data: {
        products: paginatedProducts,
        total: filtered.length,
        page,
        totalPages: Math.ceil(filtered.length / limit),
      },
    });
  }),

  http.get(`${API_URL}/products/:id`, ({ params }) => {
    const product = mockProducts.find(p => p.id === parseInt(params.id));

    if (!product) {
      return HttpResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }

    return HttpResponse.json({
      success: true,
      data: product,
    });
  }),

  http.post(`${API_URL}/products`, async ({ request }) => {
    const body = await request.json();

    const newProduct = {
      id: mockProducts.length + 1,
      ...body,
      createdAt: new Date().toISOString(),
    };

    return HttpResponse.json(
      {
        success: true,
        data: newProduct,
        message: 'Product created successfully',
      },
      { status: 201 }
    );
  }),

  http.put(`${API_URL}/products/:id`, async ({ request, params }) => {
    const product = mockProducts.find(p => p.id === parseInt(params.id));

    if (!product) {
      return HttpResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }

    const body = await request.json();
    const updated = { ...product, ...body };

    return HttpResponse.json({
      success: true,
      data: updated,
      message: 'Product updated successfully',
    });
  }),

  http.delete(`${API_URL}/products/:id`, ({ params }) => {
    const product = mockProducts.find(p => p.id === parseInt(params.id));

    if (!product) {
      return HttpResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }

    return HttpResponse.json({
      success: true,
      message: 'Product deleted successfully',
    });
  }),

  // Category handlers
  http.get(`${API_URL}/categories`, () => {
    return HttpResponse.json({
      success: true,
      data: mockCategories,
    });
  }),

  http.get(`${API_URL}/categories/:slug`, ({ params }) => {
    const category = mockCategories.find(c => c.slug === params.slug);

    if (!category) {
      return HttpResponse.json(
        { success: false, error: 'Category not found' },
        { status: 404 }
      );
    }

    return HttpResponse.json({
      success: true,
      data: category,
    });
  }),

  http.post(`${API_URL}/categories`, async ({ request }) => {
    const body = await request.json();

    const newCategory = {
      id: mockCategories.length + 1,
      ...body,
      createdAt: new Date().toISOString(),
    };

    return HttpResponse.json(
      {
        success: true,
        data: newCategory,
        message: 'Category created successfully',
      },
      { status: 201 }
    );
  }),

  // Order handlers
  http.get(`${API_URL}/orders`, ({ request }) => {
    const url = new URL(request.url);
    const userId = url.searchParams.get('userId');

    let filtered = [...mockOrders];

    if (userId) {
      filtered = filtered.filter(o => o.userId === parseInt(userId));
    }

    return HttpResponse.json({
      success: true,
      data: filtered,
    });
  }),

  http.post(`${API_URL}/orders`, async ({ request }) => {
    const body = await request.json();

    const newOrder = {
      id: `ORD-${String(mockOrders.length + 1).padStart(3, '0')}`,
      ...body,
      status: 'pending',
      paymentStatus: 'pending',
      createdAt: new Date().toISOString(),
    };

    return HttpResponse.json(
      {
        success: true,
        data: newOrder,
        message: 'Order created successfully',
      },
      { status: 201 }
    );
  }),

  // Wishlist handlers
  http.get(`${API_URL}/wishlist`, ({ request }) => {
    const url = new URL(request.url);
    const userId = url.searchParams.get('userId');

    let filtered = [...mockWishlist];

    if (userId) {
      filtered = filtered.filter(w => w.userId === parseInt(userId));
    }

    return HttpResponse.json({
      success: true,
      data: filtered,
    });
  }),

  http.post(`${API_URL}/wishlist`, async ({ request }) => {
    const body = await request.json();

    const newWishlistItem = {
      id: mockWishlist.length + 1,
      ...body,
      addedAt: new Date().toISOString(),
    };

    return HttpResponse.json(
      {
        success: true,
        data: newWishlistItem,
        message: 'Added to wishlist',
      },
      { status: 201 }
    );
  }),

  http.delete(`${API_URL}/wishlist/:id`, () => {
    return HttpResponse.json({
      success: true,
      message: 'Removed from wishlist',
    });
  }),

  // Cart handlers (if needed)
  http.get(`${API_URL}/cart`, ({ request }) => {
    const url = new URL(request.url);
    const userId = url.searchParams.get('userId');

    return HttpResponse.json({
      success: true,
      data: {
        userId,
        items: mockCartItems,
        total: 7496,
      },
    });
  }),

  http.post(`${API_URL}/cart`, async ({ request }) => {
    const body = await request.json();

    return HttpResponse.json(
      {
        success: true,
        data: body,
        message: 'Item added to cart',
      },
      { status: 201 }
    );
  }),

  http.put(`${API_URL}/cart/:id`, async ({ request, params }) => {
    const body = await request.json();

    return HttpResponse.json({
      success: true,
      data: {
        itemId: params.id,
        ...body,
      },
      message: 'Cart item updated successfully',
    });
  }),

  http.delete(`${API_URL}/cart/:id`, ({ params }) => {
    return HttpResponse.json({
      success: true,
      message: 'Item removed from cart',
    });
  }),

  // User handlers
  http.get(`${API_URL}/users/:id`, ({ params }) => {
    if (params.id === '1') {
      return HttpResponse.json({
        success: true,
        data: mockUser,
      });
    }

    if (params.id === '2') {
      return HttpResponse.json({
        success: true,
        data: mockAdmin,
      });
    }

    return HttpResponse.json(
      { success: false, error: 'User not found' },
      { status: 404 }
    );
  }),

  http.put(`${API_URL}/users/:id`, async ({ request, params }) => {
    const body = await request.json();

    return HttpResponse.json({
      success: true,
      data: { ...mockUser, ...body },
      message: 'User updated successfully',
    });
  }),
];
