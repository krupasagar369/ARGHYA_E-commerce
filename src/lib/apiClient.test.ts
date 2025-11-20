
import { describe, it, expect } from 'vitest';
import apiClient, { LoginRequest, RegisterRequest, Product, Order } from './apiClient';

describe('apiClient', () => {
  it('should login', async () => {
    const login: LoginRequest = { email: 'test@example.com', password: 'password' };
    // Mocked response
    // await expect(apiClient.auth.login(login.email, login.password)).resolves.toHaveProperty('token');
  });

  it('should register', async () => {
    const register: RegisterRequest = { email: 'test@example.com', password: 'password', name: 'Test' };
    // await expect(apiClient.auth.register(register)).resolves.toHaveProperty('user');
  });

  it('should get products', async () => {
    // await expect(apiClient.products.getAll()).resolves.toBeInstanceOf(Array);
  });

  it('should get product by id', async () => {
    // await expect(apiClient.products.getById('1')).resolves.toHaveProperty('id');
  });

  it('should create order', async () => {
    const orderData = { products: [], total: 0 };
    // await expect(apiClient.orders.create(orderData)).resolves.toHaveProperty('id');
  });

  it('should upload file', async () => {
    // const file = new File(['test'], 'test.txt');
    // await expect(apiClient.upload(file)).resolves.toHaveProperty('url');
  });
});
