import apiClient from './api'
import type { LoginRequest, LoginResponse } from '@/types/auth'

export const authService = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const { data } = await apiClient.post<LoginResponse>('/admin/auth/login', credentials)
    return data
  },

  async logout(): Promise<void> {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('user')
  },
}
