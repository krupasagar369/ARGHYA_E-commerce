import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

/**
 * Mock Login Form Component
 */
function LoginForm({ onSubmit, isLoading }) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [errors, setErrors] = React.useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    await onSubmit({ email, password });
  };

  return (
    <form onSubmit={handleSubmit} data-testid="login-form">
      <div>
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          data-testid="email-input"
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          data-testid="password-input"
        />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>

      <button type="submit" disabled={isLoading} data-testid="submit-button">
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}

/**
 * Login Flow - Integration Tests
 */
describe('Login Flow - Integration Tests', () => {
  let mockOnSubmit;

  beforeEach(() => {
    mockOnSubmit = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should render login form with all fields', () => {
    render(<LoginForm onSubmit={mockOnSubmit} isLoading={false} />);

    expect(screen.getByTestId('email-input')).toBeInTheDocument();
    expect(screen.getByTestId('password-input')).toBeInTheDocument();
    expect(screen.getByTestId('submit-button')).toBeInTheDocument();
  });

  it('should show validation error when email is empty', async () => {
    const user = userEvent.setup();

    render(<LoginForm onSubmit={mockOnSubmit} isLoading={false} />);

    const submitButton = screen.getByTestId('submit-button');
    await user.click(submitButton);

    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('should show validation error for invalid email format', async () => {
    const user = userEvent.setup();

    render(<LoginForm onSubmit={mockOnSubmit} isLoading={false} />);

    const emailInput = screen.getByTestId('email-input');
    await user.type(emailInput, 'invalid-email');

    const submitButton = screen.getByTestId('submit-button');
    await user.click(submitButton);

    expect(screen.getByText('Please enter a valid email')).toBeInTheDocument();
  });

  it('should show validation error when password is empty', async () => {
    const user = userEvent.setup();

    render(<LoginForm onSubmit={mockOnSubmit} isLoading={false} />);

    const emailInput = screen.getByTestId('email-input');
    await user.type(emailInput, 'test@example.com');

    const submitButton = screen.getByTestId('submit-button');
    await user.click(submitButton);

    expect(screen.getByText('Password is required')).toBeInTheDocument();
  });

  it('should show validation error when password is too short', async () => {
    const user = userEvent.setup();

    render(<LoginForm onSubmit={mockOnSubmit} isLoading={false} />);

    const emailInput = screen.getByTestId('email-input');
    const passwordInput = screen.getByTestId('password-input');

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'short');

    const submitButton = screen.getByTestId('submit-button');
    await user.click(submitButton);

    expect(screen.getByText('Password must be at least 6 characters')).toBeInTheDocument();
  });

  it('should submit form with valid credentials', async () => {
    const user = userEvent.setup();

    render(<LoginForm onSubmit={mockOnSubmit} isLoading={false} />);

    const emailInput = screen.getByTestId('email-input');
    const passwordInput = screen.getByTestId('password-input');

    await user.type(emailInput, 'john@example.com');
    await user.type(passwordInput, 'password123');

    const submitButton = screen.getByTestId('submit-button');
    await user.click(submitButton);

    expect(mockOnSubmit).toHaveBeenCalledWith({
      email: 'john@example.com',
      password: 'password123',
    });
  });

  it('should disable submit button while loading', () => {
    render(<LoginForm onSubmit={mockOnSubmit} isLoading={true} />);

    const submitButton = screen.getByTestId('submit-button');

    expect(submitButton).toBeDisabled();
    expect(screen.getByText('Logging in...')).toBeInTheDocument();
  });

  it('should clear errors when user corrects input', async () => {
    const user = userEvent.setup();

    render(<LoginForm onSubmit={mockOnSubmit} isLoading={false} />);

    // Trigger validation error
    const submitButton = screen.getByTestId('submit-button');
    await user.click(submitButton);

    expect(screen.getByText('Email is required')).toBeInTheDocument();

    // Fix the error
    const emailInput = screen.getByTestId('email-input');
    await user.type(emailInput, 'test@example.com');

    // The error should be gone on next submit attempt
    await user.click(submitButton);

    // Should now have password error instead
    expect(screen.queryByText('Email is required')).not.toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
  });
});

/**
 * Mock Shopping Cart Component
 */
function ShoppingCart({ items, onUpdateQuantity, onRemoveItem, onCheckout }) {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = Math.round(total * 0.18); // 18% GST
  const shipping = total > 500 ? 0 : 100;
  const grandTotal = total + tax + shipping;

  return (
    <div data-testid="shopping-cart">
      {items.length === 0 ? (
        <p data-testid="empty-cart">Your cart is empty</p>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.productId} data-testid={`cart-item-${item.productId}`}>
                  <td>{item.name}</td>
                  <td>₹{item.price.toLocaleString('en-IN')}</td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => onUpdateQuantity(item.productId, parseInt(e.target.value))}
                      data-testid={`quantity-input-${item.productId}`}
                    />
                  </td>
                  <td>₹{(item.price * item.quantity).toLocaleString('en-IN')}</td>
                  <td>
                    <button
                      onClick={() => onRemoveItem(item.productId)}
                      data-testid={`remove-btn-${item.productId}`}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary" data-testid="cart-totals">
            <p>Subtotal: ₹{total.toLocaleString('en-IN')}</p>
            <p>Tax (18% GST): ₹{tax.toLocaleString('en-IN')}</p>
            <p>Shipping: {shipping === 0 ? 'FREE' : `₹${shipping}`}</p>
            <h3>Grand Total: ₹{grandTotal.toLocaleString('en-IN')}</h3>
          </div>

          <button
            onClick={onCheckout}
            data-testid="checkout-button"
            className="btn-checkout"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

/**
 * Shopping Cart - Integration Tests
 */
describe('Shopping Cart - Integration Tests', () => {
  let mockUpdateQuantity;
  let mockRemoveItem;
  let mockCheckout;

  const mockCartItems = [
    { productId: 1, name: 'Product 1', price: 1000, quantity: 2 },
    { productId: 2, name: 'Product 2', price: 500, quantity: 1 },
  ];

  beforeEach(() => {
    mockUpdateQuantity = vi.fn();
    mockRemoveItem = vi.fn();
    mockCheckout = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should display empty cart message when no items', () => {
    render(
      <ShoppingCart
        items={[]}
        onUpdateQuantity={mockUpdateQuantity}
        onRemoveItem={mockRemoveItem}
        onCheckout={mockCheckout}
      />
    );

    expect(screen.getByTestId('empty-cart')).toBeInTheDocument();
  });

  it('should display all cart items', () => {
    render(
      <ShoppingCart
        items={mockCartItems}
        onUpdateQuantity={mockUpdateQuantity}
        onRemoveItem={mockRemoveItem}
        onCheckout={mockCheckout}
      />
    );

    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
  });

  it('should calculate and display correct totals with tax and shipping', () => {
    render(
      <ShoppingCart
        items={mockCartItems}
        onUpdateQuantity={mockUpdateQuantity}
        onRemoveItem={mockRemoveItem}
        onCheckout={mockCheckout}
      />
    );

    // Subtotal: (1000 * 2) + (500 * 1) = 2500
    expect(screen.getByText('Subtotal: ₹2,500')).toBeInTheDocument();

    // Tax: 2500 * 0.18 = 450
    expect(screen.getByText('Tax (18% GST): ₹450')).toBeInTheDocument();

    // Shipping: Free (total > 500)
    expect(screen.getByText('Shipping: FREE')).toBeInTheDocument();

    // Grand Total: 2500 + 450 + 0 = 2950
    expect(screen.getByText('Grand Total: ₹2,950')).toBeInTheDocument();
  });

  it('should show shipping charges when subtotal is less than 500', () => {
    const smallOrder = [
      { productId: 1, name: 'Product 1', price: 100, quantity: 2 },
    ];

    render(
      <ShoppingCart
        items={smallOrder}
        onUpdateQuantity={mockUpdateQuantity}
        onRemoveItem={mockRemoveItem}
        onCheckout={mockCheckout}
      />
    );

    // Subtotal: 200
    // Shipping: 100 (not free)
    expect(screen.getByText('Shipping: ₹100')).toBeInTheDocument();
  });

  it('should update quantity when input changes', async () => {
    const user = userEvent.setup();

    render(
      <ShoppingCart
        items={mockCartItems}
        onUpdateQuantity={mockUpdateQuantity}
        onRemoveItem={mockRemoveItem}
        onCheckout={mockCheckout}
      />
    );

    const quantityInput = screen.getByTestId('quantity-input-1');
    await user.clear(quantityInput);
    await user.type(quantityInput, '5');

    // The mock might be called twice (clear + type), so just verify it was called with final value
    expect(mockUpdateQuantity).toHaveBeenCalledWith(expect.any(Number), 5);
  });

  it('should remove item when remove button is clicked', async () => {
    const user = userEvent.setup();

    render(
      <ShoppingCart
        items={mockCartItems}
        onUpdateQuantity={mockUpdateQuantity}
        onRemoveItem={mockRemoveItem}
        onCheckout={mockCheckout}
      />
    );

    const removeButton = screen.getByTestId('remove-btn-1');
    await user.click(removeButton);

    expect(mockRemoveItem).toHaveBeenCalledWith(1);
  });

  it('should call checkout when checkout button is clicked', async () => {
    const user = userEvent.setup();

    render(
      <ShoppingCart
        items={mockCartItems}
        onUpdateQuantity={mockUpdateQuantity}
        onRemoveItem={mockRemoveItem}
        onCheckout={mockCheckout}
      />
    );

    const checkoutButton = screen.getByTestId('checkout-button');
    await user.click(checkoutButton);

    expect(mockCheckout).toHaveBeenCalled();
  });
});
