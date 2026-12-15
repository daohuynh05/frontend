import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8017/v1'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem('remarket_access_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  } catch {
    // ignore storage errors
  }
  return config
})

let refreshPromise = null

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    if (error.response?.status === 410 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true
      if (!refreshPromise) {
        refreshPromise = apiClient
          .get('/users/refresh_token')
          .then((res) => {
            if (res.data?.accessToken) {
              localStorage.setItem('remarket_access_token', res.data.accessToken)
            }
            return res.data
          })
          .finally(() => {
            refreshPromise = null
          })
      }
      try {
        await refreshPromise
        return apiClient(originalRequest)
      } catch (refreshError) {
        localStorage.removeItem('remarket_access_token')
        localStorage.removeItem('remarket_user')
        return Promise.reject(refreshError)
      }
    }
    return Promise.reject(error)
  }
)
