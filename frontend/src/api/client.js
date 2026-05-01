import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL
if (!baseURL || baseURL === '/api') {
  console.error('VITE_API_URL not set! Using fallback /api')
}
console.log('API Base URL:', baseURL || '/api')

const api = axios.create({
  baseURL: baseURL || '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
})

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api
