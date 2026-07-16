import axios from 'axios'
import { getToken, clearToken } from '../auth/token'
import { emitUnauthorized } from '../auth/authEvents'

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/me')) {
      clearToken()
      emitUnauthorized()
    }
    return Promise.reject(error)
  }
)

export default api