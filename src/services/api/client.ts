import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
} from 'axios'
import { APP_CONFIG, HTTP_STATUS } from '@/constants/config'
import type { ApiError, ApiResponse } from '@/types/api'

class ApiClient {
  private instance: AxiosInstance

  constructor(baseURL: string = APP_CONFIG.apiUrl) {
    this.instance = axios.create({
      baseURL,
      timeout: APP_CONFIG.apiTimeout,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.instance.interceptors.request.use(
      config => {
        // Add auth token if available
        const token = this.getAuthToken()
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }

        // Log request in development
        if (APP_CONFIG.enableLogging) {
          console.log('🚀 API Request:', {
            method: config.method?.toUpperCase(),
            url: config.url,
            data: config.data,
          })
        }

        return config
      },
      error => {
        if (APP_CONFIG.enableLogging) {
          console.error('❌ Request Error:', error)
        }
        return Promise.reject(error)
      }
    )

    // Response interceptor
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        if (APP_CONFIG.enableLogging) {
          console.log('✅ API Response:', {
            status: response.status,
            url: response.config.url,
            data: response.data,
          })
        }
        return response
      },
      (error: AxiosError) => {
        const apiError = this.handleError(error)

        if (APP_CONFIG.enableLogging) {
          console.error('❌ API Error:', apiError)
        }

        return Promise.reject(apiError)
      }
    )
  }

  private getAuthToken(): string | null {
    // Get token from localStorage, sessionStorage, or cookie
    return localStorage.getItem('authToken')
  }

  private handleError(error: AxiosError): ApiError {
    const defaultError: ApiError = {
      message: 'An unexpected error occurred',
      status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    }

    if (!error.response) {
      // Network error
      return {
        ...defaultError,
        message: 'Network error. Please check your connection.',
        code: 'NETWORK_ERROR',
      }
    }

    const { status, data } = error.response
    const message =
      (data as any)?.message || error.message || defaultError.message

    return {
      message,
      status,
      code: (data as any)?.code,
      details: (data as any)?.details,
    }
  }

  // HTTP Methods
  async get<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.get(url, config)
    return {
      data: response.data,
      status: response.status,
    }
  }

  async post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.post(url, data, config)
    return {
      data: response.data,
      status: response.status,
    }
  }

  async put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.put(url, data, config)
    return {
      data: response.data,
      status: response.status,
    }
  }

  async patch<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.patch(url, data, config)
    return {
      data: response.data,
      status: response.status,
    }
  }

  async delete<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await this.instance.delete(url, config)
    return {
      data: response.data,
      status: response.status,
    }
  }

  // Utility methods
  setAuthToken(token: string): void {
    localStorage.setItem('authToken', token)
  }

  removeAuthToken(): void {
    localStorage.removeItem('authToken')
  }

  updateBaseURL(baseURL: string): void {
    this.instance.defaults.baseURL = baseURL
  }
}

// Create and export singleton instance
export const apiClient = new ApiClient()
export default apiClient
