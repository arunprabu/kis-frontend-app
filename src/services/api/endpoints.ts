import { API_ENDPOINTS } from '@/constants/config'
import type { Post, QueryOptions, User } from '@/types/api'
import apiClient from './client'

export const userService = {
  // Get all users
  getUsers: async (options?: QueryOptions) => {
    const params = new URLSearchParams()
    if (options?.page) params.append('_page', options.page.toString())
    if (options?.limit) params.append('_limit', options.limit.toString())

    const url = `${API_ENDPOINTS.USERS}${params.toString() ? `?${params.toString()}` : ''}`
    return apiClient.get<User[]>(url)
  },

  // Get user by ID
  getUserById: async (id: number) => {
    return apiClient.get<User>(`${API_ENDPOINTS.USERS}/${id}`)
  },

  // Create new user
  createUser: async (userData: Omit<User, 'id'>) => {
    return apiClient.post<User>(API_ENDPOINTS.USERS, userData)
  },

  // Update user
  updateUser: async (id: number, userData: Partial<User>) => {
    return apiClient.put<User>(`${API_ENDPOINTS.USERS}/${id}`, userData)
  },

  // Delete user
  deleteUser: async (id: number) => {
    return apiClient.delete(`${API_ENDPOINTS.USERS}/${id}`)
  },
}

export const postService = {
  // Get all posts
  getPosts: async (options?: QueryOptions) => {
    const params = new URLSearchParams()
    if (options?.page) params.append('_page', options.page.toString())
    if (options?.limit) params.append('_limit', options.limit.toString())

    const url = `${API_ENDPOINTS.POSTS}${params.toString() ? `?${params.toString()}` : ''}`
    return apiClient.get<Post[]>(url)
  },

  // Get post by ID
  getPostById: async (id: number) => {
    return apiClient.get<Post>(`${API_ENDPOINTS.POSTS}/${id}`)
  },

  // Get posts by user ID
  getPostsByUserId: async (userId: number) => {
    return apiClient.get<Post[]>(`${API_ENDPOINTS.POSTS}?userId=${userId}`)
  },

  // Create new post
  createPost: async (postData: Omit<Post, 'id'>) => {
    return apiClient.post<Post>(API_ENDPOINTS.POSTS, postData)
  },

  // Update post
  updatePost: async (id: number, postData: Partial<Post>) => {
    return apiClient.put<Post>(`${API_ENDPOINTS.POSTS}/${id}`, postData)
  },

  // Delete post
  deletePost: async (id: number) => {
    return apiClient.delete(`${API_ENDPOINTS.POSTS}/${id}`)
  },
}
