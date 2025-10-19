import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Post, QueryOptions, User } from '@/types/api'
import { postService, userService } from './endpoints'

// Query keys
export const queryKeys = {
  users: ['users'] as const,
  user: (id: number) => ['users', id] as const,
  posts: ['posts'] as const,
  post: (id: number) => ['posts', id] as const,
  userPosts: (userId: number) => ['posts', 'user', userId] as const,
}

// User queries
export const useUsers = (options?: QueryOptions) => {
  return useQuery({
    queryKey: [...queryKeys.users, options],
    queryFn: () => userService.getUsers(options),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export const useUser = (id: number) => {
  return useQuery({
    queryKey: queryKeys.user(id),
    queryFn: () => userService.getUserById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

// Post queries
export const usePosts = (options?: QueryOptions) => {
  return useQuery({
    queryKey: [...queryKeys.posts, options],
    queryFn: () => postService.getPosts(options),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export const usePost = (id: number) => {
  return useQuery({
    queryKey: queryKeys.post(id),
    queryFn: () => postService.getPostById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export const useUserPosts = (userId: number) => {
  return useQuery({
    queryKey: queryKeys.userPosts(userId),
    queryFn: () => postService.getPostsByUserId(userId),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

// User mutations
export const useCreateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (userData: Omit<User, 'id'>) =>
      userService.createUser(userData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users })
    },
  })
}

export const useUpdateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, userData }: { id: number; userData: Partial<User> }) =>
      userService.updateUser(id, userData),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users })
      queryClient.invalidateQueries({ queryKey: queryKeys.user(id) })
    },
  })
}

export const useDeleteUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => userService.deleteUser(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users })
      queryClient.removeQueries({ queryKey: queryKeys.user(id) })
    },
  })
}

// Post mutations
export const useCreatePost = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (postData: Omit<Post, 'id'>) =>
      postService.createPost(postData),
    onSuccess: (_, newPost) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.posts })
      queryClient.invalidateQueries({
        queryKey: queryKeys.userPosts(newPost.userId),
      })
    },
  })
}

export const useUpdatePost = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, postData }: { id: number; postData: Partial<Post> }) =>
      postService.updatePost(id, postData),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.posts })
      queryClient.invalidateQueries({ queryKey: queryKeys.post(id) })
    },
  })
}

export const useDeletePost = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => postService.deletePost(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.posts })
      queryClient.removeQueries({ queryKey: queryKeys.post(id) })
    },
  })
}
