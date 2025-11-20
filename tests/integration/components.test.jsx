import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { mockProducts, mockCategories } from '../mocks/mockData';

/**
 * Mock ProductCard Component
 */
function ProductCard({ product, onAddToCart, onAddToWishlist }) {
  const [isInWishlist, setIsInWishlist] = React.useState(false);

  return (
    <div data-testid={`product-card-${product.id}`} className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p className="description">{product.description}</p>

      <div className="price-section">
        <span className="current-price">
          ₹{(product.price - (product.price * product.discount) / 100).toLocaleString('en-IN')}
        </span>
        {product.discount > 0 && (
          <>
            <span className="original-price">₹{product.price.toLocaleString('en-IN')}</span>
            <span className="discount-badge">{product.discount}% OFF</span>
          </>
        )}
      </div>

      <div className="rating">
        <span className="stars">{'★'.repeat(Math.round(product.rating))}</span>
        <span className="review-count">({product.reviews})</span>
      </div>

      {!product.inStock ? (
        <button disabled className="btn-out-of-stock">Out of Stock</button>
      ) : (
        <>
          <button
            onClick={() => onAddToCart(product)}
            className="btn-add-to-cart"
          >
            Add to Cart
          </button>
          <button
            onClick={() => {
              setIsInWishlist(!isInWishlist);
              onAddToWishlist(product);
            }}
            className={`btn-wishlist ${isInWishlist ? 'active' : ''}`}
            aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            ♡
          </button>
        </>
      )}
    </div>
  );
}

/**
 * ProductCard Component Tests
 */
describe('ProductCard Component - Integration Tests', () => {
  let mockAddToCart;
  let mockAddToWishlist;

  beforeEach(() => {
    mockAddToCart = vi.fn();
    mockAddToWishlist = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should render product information correctly', () => {
    const product = mockProducts[0];

    render(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
        onAddToWishlist={mockAddToWishlist}
      />
    );

    expect(screen.getByText(product.name)).toBeInTheDocument();
    expect(screen.getByText(product.description)).toBeInTheDocument();
    expect(screen.getByAltText(product.name)).toBeInTheDocument();
  });

  it('should display correct price with discount applied', () => {
    const product = mockProducts[0];
    const discountedPrice = product.price - (product.price * product.discount) / 100;
    const formattedPrice = Math.round(discountedPrice).toLocaleString('en-IN');

    render(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
        onAddToWishlist={mockAddToWishlist}
      />
    );

    // Check if the formatted price is in the document
    expect(screen.getByText(new RegExp(formattedPrice))).toBeInTheDocument();
  });

  it('should display discount badge when discount exists', () => {
    const product = mockProducts[0]; // Has 10% discount

    render(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
        onAddToWishlist={mockAddToWishlist}
      />
    );

    expect(screen.getByText('10% OFF')).toBeInTheDocument();
  });

  it('should display rating based on product rating', () => {
    const product = mockProducts[0]; // 4.5 rating

    render(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
        onAddToWishlist={mockAddToWishlist}
      />
    );

    const stars = screen.getByText(/★/);
    expect(stars).toBeInTheDocument();
  });

  it('should call onAddToCart when Add to Cart button is clicked', async () => {
    const user = userEvent.setup();
    const product = mockProducts[0];

    render(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
        onAddToWishlist={mockAddToWishlist}
      />
    );

    const addButton = screen.getByRole('button', { name: /Add to Cart/i });
    await user.click(addButton);

    expect(mockAddToCart).toHaveBeenCalledWith(product);
  });

  it('should call onAddToWishlist when wishlist button is clicked', async () => {
    const user = userEvent.setup();
    const product = mockProducts[0];

    render(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
        onAddToWishlist={mockAddToWishlist}
      />
    );

    const wishlistButton = screen.getByRole('button', { name: /Add to wishlist/i });
    await user.click(wishlistButton);

    expect(mockAddToWishlist).toHaveBeenCalledWith(product);
  });

  it('should show Out of Stock button when product not available', () => {
    const product = { ...mockProducts[4], inStock: false }; // Out of stock product

    render(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
        onAddToWishlist={mockAddToWishlist}
      />
    );

    const outOfStockBtn = screen.getByRole('button', { name: /Out of Stock/i });
    expect(outOfStockBtn).toBeDisabled();
  });

  it('should toggle wishlist button state', async () => {
    const user = userEvent.setup();
    const product = mockProducts[0];

    render(
      <ProductCard
        product={product}
        onAddToCart={mockAddToCart}
        onAddToWishlist={mockAddToWishlist}
      />
    );

    const wishlistButton = screen.getByRole('button', { name: /Add to wishlist/i });

    // First click - add to wishlist
    await user.click(wishlistButton);
    expect(wishlistButton.getAttribute('aria-label')).toContain('Remove from wishlist');

    // Second click - remove from wishlist
    await user.click(wishlistButton);
    expect(wishlistButton.getAttribute('aria-label')).toContain('Add to wishlist');
  });
});

/**
 * Mock ProductListing Component with Filters
 */
function ProductListing({ products, categories }) {
  const [filteredProducts, setFilteredProducts] = React.useState(products);
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [cartItems, setCartItems] = React.useState([]);

  const handleFilter = React.useCallback(() => {
    let result = products;

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Search filter
    if (searchTerm.trim()) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, searchTerm]);

  React.useEffect(() => {
    handleFilter();
  }, [selectedCategory, searchTerm, handleFilter]);

  const handleAddToCart = React.useCallback((product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, productId: product.id, quantity: 1 }];
    });
  }, []);

  return (
    <div className="product-listing">
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          data-testid="search-input"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          data-testid="category-select"
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.slug}>{cat.name}</option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onAddToWishlist={() => {}}
            />
          ))
        ) : (
          <p data-testid="no-products">No products found</p>
        )}
      </div>

      <div className="cart-summary" data-testid="cart-summary">
        <p>Items in cart: {cartItems.length}</p>
        <p>Total items: {cartItems.reduce((sum, item) => sum + item.quantity, 0)}</p>
      </div>
    </div>
  );
}

/**
 * ProductListing Component Tests - Integration
 */
describe('ProductListing Component - Integration Tests', () => {
  it('should display all products initially', () => {
    render(
      <ProductListing products={mockProducts} categories={mockCategories} />
    );

    mockProducts.forEach(product => {
      expect(screen.getByText(product.name)).toBeInTheDocument();
    });
  });

  it('should filter products by category', async () => {
    const user = userEvent.setup();

    render(
      <ProductListing products={mockProducts} categories={mockCategories} />
    );

    const categorySelect = screen.getByTestId('category-select');
    await user.selectOptions(categorySelect, 'corporate');

    await waitFor(() => {
      expect(screen.getByText('Premium Corporate Gift Set')).toBeInTheDocument();
      expect(screen.queryByText('Leather Keychain')).not.toBeInTheDocument();
    });
  });

  it('should filter products by search term', async () => {
    const user = userEvent.setup();

    render(
      <ProductListing products={mockProducts} categories={mockCategories} />
    );

    const searchInput = screen.getByTestId('search-input');
    await user.type(searchInput, 'Coffee');

    await waitFor(() => {
      expect(screen.getByText('Coffee Mug - Custom Design')).toBeInTheDocument();
      expect(screen.queryByText('Premium Corporate Gift Set')).not.toBeInTheDocument();
    });
  });

  it('should show no products message when filter returns empty', async () => {
    const user = userEvent.setup();

    render(
      <ProductListing products={mockProducts} categories={mockCategories} />
    );

    const searchInput = screen.getByTestId('search-input');
    await user.type(searchInput, 'NonexistentProduct');

    await waitFor(() => {
      expect(screen.getByTestId('no-products')).toBeInTheDocument();
    });
  });

  it('should add product to cart and update cart summary', async () => {
    const user = userEvent.setup();

    render(
      <ProductListing products={mockProducts} categories={mockCategories} />
    );

    const addButtons = screen.getAllByRole('button', { name: /Add to Cart/i });
    await user.click(addButtons[0]);

    await waitFor(() => {
      expect(screen.getByText('Items in cart: 1')).toBeInTheDocument();
      expect(screen.getByText('Total items: 1')).toBeInTheDocument();
    });
  });

  it('should update quantity when same product added multiple times', async () => {
    const user = userEvent.setup();

    render(
      <ProductListing products={mockProducts} categories={mockCategories} />
    );

    const addButtons = screen.getAllByRole('button', { name: /Add to Cart/i });

    // Add first product twice
    await user.click(addButtons[0]);
    await user.click(addButtons[0]);

    await waitFor(() => {
      expect(screen.getByText('Items in cart: 1')).toBeInTheDocument();
      expect(screen.getByText('Total items: 2')).toBeInTheDocument();
    });
  });

  it('should combine category and search filters', async () => {
    const user = userEvent.setup();

    render(
      <ProductListing products={mockProducts} categories={mockCategories} />
    );

    const categorySelect = screen.getByTestId('category-select');
    const searchInput = screen.getByTestId('search-input');

    await user.selectOptions(categorySelect, 'drinkware');
    await user.type(searchInput, 'Mug');

    await waitFor(() => {
      expect(screen.getByText('Coffee Mug - Custom Design')).toBeInTheDocument();
      expect(screen.queryByText('Executive Pen Set')).not.toBeInTheDocument();
    });
  });
});

// Import React for component testing
import React from 'react';
import { vi } from 'vitest';
