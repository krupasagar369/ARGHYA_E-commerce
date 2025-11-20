import { describe, it, expect, beforeEach } from 'vitest';

/**
 * Format price helper function
 * Converts number to INR format
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(price);
};

/**
 * Format date helper function
 */
export const formatDate = (date, format = 'DD/MM/YYYY') => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();

  if (format === 'DD/MM/YYYY') {
    return `${day}/${month}/${year}`;
  }

  if (format === 'YYYY-MM-DD') {
    return `${year}-${month}-${day}`;
  }

  return d.toLocaleDateString();
};

/**
 * Truncate text helper
 */
export const truncateText = (text, maxLength = 50) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

/**
 * Calculate discount percentage
 */
export const calculateDiscount = (originalPrice, discountPercentage) => {
  return originalPrice - (originalPrice * discountPercentage) / 100;
};

/**
 * Capitalize string
 */
export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

describe('Utility Functions', () => {
  describe('formatPrice', () => {
    it('should format price as INR currency', () => {
      const result = formatPrice(5999);
      expect(result).toBe('₹5,999.00');
    });

    it('should format zero correctly', () => {
      const result = formatPrice(0);
      expect(result).toContain('₹');
    });

    it('should format large numbers with commas', () => {
      const result = formatPrice(100000);
      expect(result).toBe('₹1,00,000.00');
    });

    it('should handle decimal values', () => {
      const result = formatPrice(1999.99);
      expect(result).toBe('₹1,999.99');
    });

    it('should handle negative numbers', () => {
      const result = formatPrice(-500);
      expect(result).toContain('-');
    });
  });

  describe('formatDate', () => {
    beforeEach(() => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2024-11-15'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should format date as DD/MM/YYYY by default', () => {
      const result = formatDate('2024-11-15');
      expect(result).toBe('15/11/2024');
    });

    it('should format date as YYYY-MM-DD when specified', () => {
      const result = formatDate('2024-11-15', 'YYYY-MM-DD');
      expect(result).toBe('2024-11-15');
    });

    it('should handle various input formats', () => {
      const result = formatDate(new Date('2024-01-05'));
      expect(result).toContain('05');
      expect(result).toContain('01');
      expect(result).toContain('2024');
    });

    it('should pad single digit day and month', () => {
      const result = formatDate('2024-01-05');
      expect(result).toMatch(/\d{2}\/\d{2}\/\d{4}/);
    });
  });

  describe('truncateText', () => {
    it('should not truncate text shorter than max length', () => {
      const result = truncateText('Hello', 50);
      expect(result).toBe('Hello');
    });

    it('should truncate text longer than max length', () => {
      const text = 'This is a very long text that should be truncated';
      const result = truncateText(text, 20);
      expect(result).toBe('This is a very long ...');
      expect(result.length).toBe(23); // 20 + ...
    });

    it('should use default length of 50', () => {
      const text = 'x'.repeat(60);
      const result = truncateText(text);
      expect(result).toBe('x'.repeat(50) + '...');
    });

    it('should handle empty strings', () => {
      const result = truncateText('', 50);
      expect(result).toBe('');
    });
  });

  describe('calculateDiscount', () => {
    it('should calculate 10% discount correctly', () => {
      const result = calculateDiscount(1000, 10);
      expect(result).toBe(900);
    });

    it('should calculate 0% discount', () => {
      const result = calculateDiscount(5000, 0);
      expect(result).toBe(5000);
    });

    it('should calculate 100% discount', () => {
      const result = calculateDiscount(5000, 100);
      expect(result).toBe(0);
    });

    it('should handle decimal discount percentages', () => {
      const result = calculateDiscount(1000, 12.5);
      expect(result).toBe(875);
    });

    it('should work with large prices', () => {
      const result = calculateDiscount(99999, 15);
      expect(result).toBeCloseTo(84999.15, 2);
    });
  });

  describe('capitalize', () => {
    it('should capitalize first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    it('should not change already capitalized words', () => {
      expect(capitalize('Hello')).toBe('Hello');
    });

    it('should handle single character', () => {
      expect(capitalize('a')).toBe('A');
    });

    it('should handle empty string', () => {
      expect(capitalize('')).toBe('');
    });

    it('should capitalize words with special characters', () => {
      expect(capitalize('café')).toBe('Café');
    });
  });
});
