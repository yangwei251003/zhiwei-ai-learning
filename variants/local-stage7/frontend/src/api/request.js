import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 20000,
  headers: { Accept: 'application/json' },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('xzxx-token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

apiClient.interceptors.response.use(
  (response) => response.data?.data ?? response.data,
  (error) => {
    const message = error.response?.data?.detail || error.response?.data?.message || error.message
    const reason = new Error(error.response ? message || '请求未完成' : '连接失败，请检查网络或后端服务后重试。')
    reason.status = error.response?.status
    return Promise.reject(reason)
  },
)
