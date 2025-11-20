/**
 * API Error Handling and Retry Utilities
 */

export class APIError extends Error {
  constructor(message, status, data) {
    super(message)
    this.name = 'APIError'
    this.status = status
    this.data = data
  }
}

/**
 * Retry logic with exponential backoff
 */
export const withRetry = async (fn, maxAttempts = 3, delayMs = 1000) => {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn()
    } catch (error) {
      if (attempt === maxAttempts) throw error

      // Don't retry on client errors (4xx) except 408 and 429
      if (error.status >= 400 && error.status < 500) {
        if (![408, 429].includes(error.status)) {
          throw error
        }
      }

      // Exponential backoff
      const backoffDelay = delayMs * Math.pow(2, attempt - 1)
      await new Promise((resolve) => setTimeout(resolve, backoffDelay))
      console.log(`Retrying API call (attempt ${attempt + 1}/${maxAttempts})...`)
    }
  }
}

/**
 * Rate limiting with token bucket algorithm
 */
export class RateLimiter {
  constructor(requestsPerSecond = 10) {
    this.requestsPerSecond = requestsPerSecond
    this.tokens = requestsPerSecond
    this.lastRefillTime = Date.now()
  }

  async acquire() {
    const now = Date.now()
    const timePassed = (now - this.lastRefillTime) / 1000
    this.tokens = Math.min(
      this.requestsPerSecond,
      this.tokens + timePassed * this.requestsPerSecond
    )
    this.lastRefillTime = now

    if (this.tokens < 1) {
      const waitTime = (1 - this.tokens) / this.requestsPerSecond * 1000
      await new Promise((resolve) => setTimeout(resolve, waitTime))
      return this.acquire()
    }

    this.tokens -= 1
  }
}

/**
 * Request/Response caching
 */
export class APICache {
  constructor(ttlMs = 60000) {
    this.cache = new Map()
    this.ttlMs = ttlMs
  }

  get(key) {
    const entry = this.cache.get(key)
    if (!entry) return null

    if (Date.now() - entry.timestamp > this.ttlMs) {
      this.cache.delete(key)
      return null
    }

    return entry.data
  }

  set(key, data) {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    })
  }

  clear() {
    this.cache.clear()
  }

  has(key) {
    return this.get(key) !== null
  }
}

/**
 * API response validation
 */
export const validateResponse = (response, expectedSchema) => {
  if (!response) return false

  for (const [key, type] of Object.entries(expectedSchema)) {
    if (typeof response[key] !== type) {
      console.warn(`Invalid response field: ${key}. Expected ${type}, got ${typeof response[key]}`)
      return false
    }
  }

  return true
}

/**
 * Sanitize sensitive data from logs
 */
export const sanitizeLogData = (data) => {
  const sanitized = JSON.parse(JSON.stringify(data))
  const sensitiveFields = ['password', 'token', 'apiKey', 'secret', 'creditCard']

  const sanitizeObject = (obj) => {
    for (const key in obj) {
      if (sensitiveFields.some(field => key.toLowerCase().includes(field.toLowerCase()))) {
        obj[key] = '***REDACTED***'
      } else if (typeof obj[key] === 'object' && obj[key] !== null) {
        sanitizeObject(obj[key])
      }
    }
  }

  sanitizeObject(sanitized)
  return sanitized
}

/**
 * API Request logger
 */
export const logAPIRequest = (endpoint, options, isRequest = true) => {
  const timestamp = new Date().toISOString()
  const method = options.method || 'GET'
  const label = isRequest ? '→ REQUEST' : '← RESPONSE'

  console.group(`${label} [${method}] ${endpoint}`)
  console.log(`Time: ${timestamp}`)

  if (isRequest && options.body) {
    try {
      const body = JSON.parse(options.body)
      console.log('Payload:', sanitizeLogData(body))
    } catch (e) {
      console.log('Payload:', options.body)
    }
  }

  console.groupEnd()
}

/**
 * API Response logger
 */
export const logAPIResponse = (endpoint, status, data, duration) => {
  const timestamp = new Date().toISOString()
  const statusColor = status >= 200 && status < 300 ? '✅' : status >= 400 ? '❌' : '⚠️'

  console.group(`${statusColor} RESPONSE [${status}] ${endpoint} (${duration}ms)`)
  console.log(`Time: ${timestamp}`)
  console.log('Data:', sanitizeLogData(data))
  console.groupEnd()
}

/**
 * Debug mode configuration
 */
export const enableAPIDebugMode = (enabled = true) => {
  if (typeof window !== 'undefined') {
    window.__API_DEBUG__ = enabled
  }
}

export const isAPIDebugEnabled = () => {
  return typeof window !== 'undefined' && window.__API_DEBUG__
}

/**
 * Health check utility
 */
export const checkAPIHealth = async (endpoints = []) => {
  const results = {}

  for (const endpoint of endpoints) {
    try {
      const startTime = Date.now()
      const response = await fetch(`${endpoint}`, { method: 'HEAD' })
      const duration = Date.now() - startTime

      results[endpoint] = {
        status: response.status,
        ok: response.ok,
        duration
      }
    } catch (error) {
      results[endpoint] = {
        status: null,
        ok: false,
        error: error.message
      }
    }
  }

  return results
}

/**
 * Request timeout utility
 */
export const withTimeout = (promise, timeoutMs = 10000) => {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(
        () => reject(new APIError('Request timeout', 408, {})),
        timeoutMs
      )
    )
  ])
}

/**
 * Request cancellation utility using AbortController
 */
export const createCancellableRequest = () => {
  const controller = new AbortController()

  return {
    signal: controller.signal,
    cancel: () => controller.abort()
  }
}

/**
 * Network state detection
 */
export const isOnline = () => {
  if (typeof window === 'undefined') return true
  return navigator.onLine
}

export const onNetworkStateChange = (callback) => {
  if (typeof window === 'undefined') return

  window.addEventListener('online', () => callback(true))
  window.addEventListener('offline', () => callback(false))
}

/**
 * Offline queue for requests when offline
 */
export class OfflineRequestQueue {
  constructor() {
    this.queue = []
    this.isProcessing = false
  }

  add(request) {
    this.queue.push({
      ...request,
      timestamp: Date.now()
    })
  }

  async processQueue(apiCall) {
    if (this.isProcessing || !isOnline()) return

    this.isProcessing = true
    const toProcess = [...this.queue]
    this.queue = []

    for (const request of toProcess) {
      try {
        await apiCall(request)
      } catch (error) {
        console.error('Failed to process queued request:', error)
        this.queue.push(request)
      }
    }

    this.isProcessing = false
  }

  clear() {
    this.queue = []
  }

  size() {
    return this.queue.length
  }
}

export default {
  APIError,
  withRetry,
  RateLimiter,
  APICache,
  validateResponse,
  sanitizeLogData,
  logAPIRequest,
  logAPIResponse,
  enableAPIDebugMode,
  isAPIDebugEnabled,
  checkAPIHealth,
  withTimeout,
  createCancellableRequest,
  isOnline,
  onNetworkStateChange,
  OfflineRequestQueue
}
