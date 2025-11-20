
// Centralized API client utility for Next.js
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
const TIMEOUT = 30000;
const MAX_RETRIES = 3;

function getToken() {
  return typeof window !== 'undefined' ? localStorage.getItem('token') : null;
}

function withTimeout(promise, ms) {
  let timeout;
  const timeoutPromise = new Promise((_, reject) => {
    timeout = setTimeout(() => reject(new Error('Request timed out')), ms);
  });
  return Promise.race([
    promise.finally(() => clearTimeout(timeout)),
    timeoutPromise,
  ]);
}

async function request(method, endpoint, { data, token, formData, retries = MAX_RETRIES } = {}) {
  let attempt = 0;
  let lastError;
  while (attempt < retries) {
    try {
      const headers = {};
      if (!formData) headers['Content-Type'] = 'application/json';
      const authToken = token || getToken();
      if (authToken) headers['Authorization'] = `Bearer ${authToken}`;
      const options = {
        method,
        headers,
        credentials: 'include',
      };
      if (formData) {
        options.body = formData;
      } else if (data) {
        options.body = JSON.stringify(data);
      }
      console.log(`[API][${new Date().toISOString()}] ${method} ${API_BASE_URL}${endpoint}`);
      const response = await withTimeout(fetch(`${API_BASE_URL}${endpoint}`, options), TIMEOUT);
      console.log(`[API][${new Date().toISOString()}] Response:`, response.status);
      if (response.status === 401 || response.status === 403) {
        if (typeof window !== 'undefined') window.location.href = '/login';
        throw new Error('Session expired. Please login again.');
      }
      if (!response.ok) {
        let errorData = {};
        try { errorData = await response.json(); } catch {}
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      if (method === 'DELETE') {
        const text = await response.text();
        return text ? JSON.parse(text) : { success: true };
      }
      if (formData) {
        return await response.json();
      }
      const text = await response.text();
      return text ? JSON.parse(text) : null;
    } catch (error) {
      lastError = error;
      if (error.message === 'Request timed out') {
        console.error('[API] Timeout:', error);
      } else if (!window.navigator.onLine || error.message === 'Network Error') {
        console.error('[API] Network error:', error);
        throw new Error('Cannot connect to server');
      } else {
        console.error(`[API] ${method} Error:`, error);
      }
      attempt++;
      if (attempt < retries) await new Promise(res => setTimeout(res, Math.pow(2, attempt) * 500));
    }
  }
  throw lastError;
}

const apiClient = {
  get: (endpoint, opts = {}) => request('GET', endpoint, opts),
  post: (endpoint, data, opts = {}) => request('POST', endpoint, { ...opts, data }),
  put: (endpoint, data, opts = {}) => request('PUT', endpoint, { ...opts, data }),
  delete: (endpoint, opts = {}) => request('DELETE', endpoint, opts),
  patch: (endpoint, data, opts = {}) => request('PATCH', endpoint, { ...opts, data }),
  upload: (endpoint, file, opts = {}) => {
    const formData = new FormData();
    formData.append('file', file);
    return request('POST', endpoint, { ...opts, formData });
  },
};

export default apiClient;
