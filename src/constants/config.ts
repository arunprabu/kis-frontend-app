export interface AppConfig {
  apiUrl: string
  apiTimeout: number
  enableLogging: boolean
}

export interface ErrorConfig {
  showNotifications: boolean
  retryAttempts: number
  retryDelay: number
}

export const APP_CONFIG: AppConfig = {
  apiUrl:
    import.meta.env.VITE_API_URL || 'https://jsonplaceholder.typicode.com',
  apiTimeout: Number(import.meta.env.VITE_API_TIMEOUT) || 10000,
  enableLogging:
    import.meta.env.VITE_ENABLE_LOGGING === 'true' || import.meta.env.DEV,
}

export const ERROR_CONFIG: ErrorConfig = {
  showNotifications: true,
  retryAttempts: 3,
  retryDelay: 1000,
}

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
} as const

export const API_ENDPOINTS = {
  USERS: '/users',
  POSTS: '/posts',
  COMMENTS: '/comments',
} as const
