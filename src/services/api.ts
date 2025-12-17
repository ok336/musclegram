import { Muscle, Article, Comment } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3003/api'

class ApiService {
  private async fetchWithErrorHandling(url: string, options: RequestInit = {}) {
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Network error' }))
        throw new Error(error.error || 'API request failed')
      }

      return await response.json()
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Muscles API
  async getMuscles(page = 1, limit = 20, category?: string, search?: string) {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(category && { category }),
      ...(search && { search }),
    })

    const response = await this.fetchWithErrorHandling(
      `${API_BASE_URL}/muscles?${params}`
    )
    return response.data
  }

  async getMuscleById(id: string): Promise<Muscle> {
    const response = await this.fetchWithErrorHandling(
      `${API_BASE_URL}/muscles/${id}`
    )
    return response.data
  }

  async searchMuscles(query: string, page = 1, limit = 20) {
    const params = new URLSearchParams({
      q: query,
      page: page.toString(),
      limit: limit.toString(),
    })

    const response = await this.fetchWithErrorHandling(
      `${API_BASE_URL}/muscles/search?${params}`
    )
    return response.data
  }

  // Articles API
  async getArticles(page = 1, limit = 20, muscleId?: string, articleType?: string) {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(muscleId && { muscle_id: muscleId }),
      ...(articleType && { article_type: articleType }),
    })

    const response = await this.fetchWithErrorHandling(
      `${API_BASE_URL}/articles?${params}`
    )
    return response.data
  }

  async getArticleById(id: string): Promise<Article> {
    const response = await this.fetchWithErrorHandling(
      `${API_BASE_URL}/articles/${id}`
    )
    return response.data
  }

  async getArticlesByMuscleId(muscleId: string, page = 1, limit = 20, articleType?: string) {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(articleType && { article_type: articleType }),
    })

    const response = await this.fetchWithErrorHandling(
      `${API_BASE_URL}/articles/muscle/${muscleId}?${params}`
    )
    return response.data
  }

  async searchArticles(query: string, page = 1, limit = 20) {
    const params = new URLSearchParams({
      q: query,
      page: page.toString(),
      limit: limit.toString(),
    })

    const response = await this.fetchWithErrorHandling(
      `${API_BASE_URL}/articles/search?${params}`
    )
    return response.data
  }

  async incrementArticleViews(articleId: string) {
    await this.fetchWithErrorHandling(
      `${API_BASE_URL}/articles/${articleId}/view`,
      { method: 'POST' }
    )
  }

  // Comments API
  async getComments(page = 1, limit = 20, muscleId?: string, userId?: string) {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(muscleId && { muscle_id: muscleId }),
      ...(userId && { user_id: userId }),
    })

    const response = await this.fetchWithErrorHandling(
      `${API_BASE_URL}/comments?${params}`
    )
    return response.data
  }

  async getCommentsByMuscleId(muscleId: string, page = 1, limit = 20) {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    })

    const response = await this.fetchWithErrorHandling(
      `${API_BASE_URL}/comments/muscle/${muscleId}?${params}`
    )
    return response.data
  }

  async createComment(muscleId: string, content: string, rating: number) {
    const response = await this.fetchWithErrorHandling(
      `${API_BASE_URL}/comments`,
      {
        method: 'POST',
        body: JSON.stringify({
          muscle_id: muscleId,
          content,
          rating,
        }),
      }
    )
    return response.data
  }

  async updateComment(commentId: string, content?: string, rating?: number) {
    const response = await this.fetchWithErrorHandling(
      `${API_BASE_URL}/comments/${commentId}`,
      {
        method: 'PUT',
        body: JSON.stringify({
          ...(content && { content }),
          ...(rating && { rating }),
        }),
      }
    )
    return response.data
  }

  async deleteComment(commentId: string) {
    await this.fetchWithErrorHandling(
      `${API_BASE_URL}/comments/${commentId}`,
      { method: 'DELETE' }
    )
  }
}

export const apiService = new ApiService()