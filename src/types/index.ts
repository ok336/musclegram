export interface Muscle {
  id: string
  name_en: string
  name_zh: string
  description_en?: string
  description_zh?: string
  category: 'upper_body' | 'lower_body' | 'core' | 'neck'
  position_3d?: {
    x: number
    y: number
    z: number
  }
  mesh_data?: {
    type: string
    radius?: number
  }
  created_at: string
  updated_at: string
}

export interface User {
  id: string
  email: string
  username: string
  profile_image?: string
  language_preference: 'en' | 'zh'
  created_at: string
  updated_at: string
}

export interface Article {
  id: string
  muscle_id: string
  author_id: string
  title_en: string
  title_zh?: string
  content_en: string
  content_zh?: string
  article_type: 'pain_relief' | 'strength_training' | 'education'
  image_url?: string
  tags?: string[]
  view_count: number
  created_at: string
  updated_at: string
  author?: User
  muscle?: Muscle
}

export interface Comment {
  id: string
  muscle_id: string
  user_id: string
  content: string
  rating: number
  created_at: string
  updated_at: string
  user?: User
  muscle?: Muscle
}

export interface CreateCommentRequest {
  muscle_id: string
  content: string
  rating: number
}

export interface UpdateCommentRequest {
  content?: string
  rating?: number
}

export interface CreateUserRequest {
  email: string
  username: string
  password: string
  language_preference?: 'en' | 'zh'
}

export interface LoginRequest {
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  token: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginationOptions {
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface ArticleFilter {
  muscle_id?: string
  article_type?: 'pain_relief' | 'strength_training' | 'education'
  author_id?: string
  tags?: string[]
  search?: string
}

export interface CommentFilter {
  muscle_id?: string
  user_id?: string
  rating?: number
}