import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError, CancelTokenSource } from 'axios';
// Use dynamic import for toast, fallback to console.error
let toast: { error: (msg: string) => void } = { error: (msg: string) => console.error(msg) };
if (typeof window !== 'undefined') {
  try {
    // @ts-ignore
    toast = require('react-hot-toast');
  } catch {
    toast = { error: (msg: string) => console.error(msg) };
  }
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
const DEFAULT_TIMEOUT = 30000;
const MAX_RETRIES = 3;

// Types
export interface LoginRequest { email: string; password: string; }
export interface LoginResponse { token: string; user: User; }
export interface RegisterRequest { email: string; password: string; name: string; }
export interface RegisterResponse { user: User; token: string; }
export interface User { id: string; email: string; name: string; }
export interface Product { id: string; name: string; price: number; description: string; }
export interface Order { id: string; products: Product[]; total: number; }
export interface UploadResponse { url: string; }
export interface ApiError { message: string; status?: number; }

// Loading state
let loadingCount = 0;
export const isLoading = () => loadingCount > 0;

// Connection status
let isOnline = true;
export const getConnectionStatus = () => isOnline;

// Axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: DEFAULT_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Request cancellation
const cancelTokens: Record<string, CancelTokenSource> = {};

// Helper: Generate request ID
function generateRequestId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Request interceptor
axiosInstance.interceptors.request.use((config) => {
  loadingCount++;
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  const requestId = generateRequestId();
  config.headers['X-Request-ID'] = requestId;
  // config.metadata = { requestId, startTime: Date.now() }; // Remove: not in Axios types
  console.log(`[API][${new Date().toISOString()}][${requestId}] Request:`, config);
  return config;
}, (error) => {
  loadingCount = Math.max(loadingCount - 1, 0);
  return Promise.reject(error);
});

// Response interceptor
axiosInstance.interceptors.response.use((response: AxiosResponse) => {
  loadingCount = Math.max(loadingCount - 1, 0);
  const requestId = response.config.headers['X-Request-ID'];
  console.log(`[API][${new Date().toISOString()}][${requestId}] Response:`, response.status, response.data);
  if (response.data === '' || response.data == null) return null;
  // Token expiration check
  if (response.status === 401) {
    toast.error('Session expired. Please login again.');
    if (typeof window !== 'undefined') window.location.href = '/login';
    return Promise.reject({ message: 'Unauthorized', status: 401 });
  }
  return response.data;
}, (error: AxiosError) => {
  loadingCount = Math.max(loadingCount - 1, 0);
  isOnline = typeof window !== 'undefined' ? window.navigator.onLine : true;
  let message: string = 'Unknown error';
  let status: number | undefined = error.response?.status;
  if (error.code === 'ECONNABORTED') {
    message = 'Request timed out';
  } else if (!isOnline || error.message === 'Network Error') {
    message = 'Cannot connect to server';
  } else if (status === 401) {
    message = 'Unauthorized';
    if (typeof window !== 'undefined') window.location.href = '/login';
  } else if (status === 403) {
    message = 'Access denied';
  } else if (status === 404) {
    message = 'Resource not found';
  } else if (status === 500) {
    message = 'Server error';
  } else if (
    error.response &&
    error.response.data &&
    typeof error.response.data === 'object' &&
    'message' in error.response.data &&
    (error.response.data as any).message
  ) {
    message = (error.response.data as any).message;
  }
  toast.error(message);
  console.error(`[API][${new Date().toISOString()}] Error:`, message, error);
  return Promise.reject({ message, status });
});

// Retry logic
async function requestWithRetry<T>(config: AxiosRequestConfig, attempt = 1): Promise<T> {
  try {
    const response = await axiosInstance.request<T>(config);
    return response.data;
  } catch (error: any) {
    if (attempt < MAX_RETRIES && (!error.status || [500, 502, 503, 504].includes(error.status))) {
      await new Promise(res => setTimeout(res, Math.pow(2, attempt) * 500));
      return requestWithRetry<T>(config, attempt + 1);
    }
    throw error;
  }
}

// API methods
const apiClient = {
  get: <T = any>(url: string, config: AxiosRequestConfig = {}) => requestWithRetry<T>({ ...config, url, method: 'get' }),
  post: <T = any>(url: string, data?: any, config: AxiosRequestConfig = {}) => requestWithRetry<T>({ ...config, url, method: 'post', data }),
  put: <T = any>(url: string, data?: any, config: AxiosRequestConfig = {}) => requestWithRetry<T>({ ...config, url, method: 'put', data }),
  delete: <T = any>(url: string, config: AxiosRequestConfig = {}) => requestWithRetry<T>({ ...config, url, method: 'delete' }),
  cancel: (requestId: string) => {
    if (cancelTokens[requestId]) {
      cancelTokens[requestId].cancel('Request cancelled');
      delete cancelTokens[requestId];
    }
  },
  isLoading,
  getConnectionStatus,
  auth: {
    login: (email: string, password: string) => apiClient.post<LoginResponse>('/api/auth/login', { email, password }),
    register: (userData: RegisterRequest) => apiClient.post<RegisterResponse>('/api/auth/register', userData),
    logout: () => apiClient.post('/api/auth/logout'),
    refreshToken: () => apiClient.post<LoginResponse>('/api/auth/refresh'),
  },
  products: {
    getAll: () => apiClient.get<Product[]>('/api/products'),
    getById: (id: string) => apiClient.get<Product>(`/api/products/${id}`),
  },
  orders: {
    create: (orderData: any) => apiClient.post<Order>('/api/orders', orderData),
  },
  upload: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return axiosInstance.post<UploadResponse>('/api/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default apiClient;
