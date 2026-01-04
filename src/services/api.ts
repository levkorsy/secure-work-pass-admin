import axios from 'axios'
import type { Language } from '@/types/api'

const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000,
})

apiClient.interceptors.request.use((config) => {
  const language = (localStorage.getItem('language') as Language) || 'ru'
  const token = localStorage.getItem('adminToken')

  config.headers['Accept-Language'] = language
  config.headers['API-Version'] = '1'
  config.headers['Client-Platform'] = 'admin-web'
  config.headers['Client-Version'] = '1.0.0'
  config.headers['Request-ID'] = crypto.randomUUID()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export default apiClient
