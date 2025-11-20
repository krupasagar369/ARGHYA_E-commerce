import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    // Use jsdom environment for DOM testing
    environment: 'jsdom',

    // Global setup/teardown
    globals: true,

    // Coverage configuration
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        'tests/',
        '.next/',
        'coverage/',
        '**/*.config.js',
        '**/jest.setup.js',
        '**/vitest.setup.js',
      ],
      lines: 70,
      functions: 70,
      branches: 70,
      statements: 70,
    },

    // Setup files
    setupFiles: ['./tests/setup.js'],

    // Test environment globals (like jest)
    testTimeout: 10000,

    // Test patterns
    include: ['tests/unit/**/*.{test,spec}.{js,jsx,ts,tsx}', 'tests/integration/**/*.{test,spec}.{js,jsx,ts,tsx}'],
    exclude: ['node_modules', '.next', 'dist', 'tests/e2e/**'],

    // Mock reset between tests
    mockReset: true,

    // Restore mocks between tests
    restoreMocks: true,

    // Clear mocks between tests
    clearMocks: true,
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/app'),
      '@services': path.resolve(__dirname, './src/services'),
      '@lib': path.resolve(__dirname, './src/lib'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@contexts': path.resolve(__dirname, './src/contexts'),
    },
  },
});
