import axios from 'axios'
import router from '@/router'
import { useAuthStore } from '@/stores/auth'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30000,
})

request.interceptors.request.use((config) => {
  const auth = useAuthStore()
  if (auth.accessToken) {
    config.headers.Authorization = `Bearer ${auth.accessToken}`
  }
  return config
})

let refreshing = null

request.interceptors.response.use(
  (resp) => resp,
  async (error) => {
    const auth = useAuthStore()
    const { response, config } = error

    // 401：令牌失效。登录/注册/刷新等认证接口自身的 401 不触发登出跳转，
    // 其余接口一律走「刷新 → 重放」或「清除登录态 → 跳登录」，避免页面空白卡住。
    if (response?.status === 401) {
      const isAuthUrl = /\/auth\/(login|register|refresh|forgot-password|reset-password|verify)/.test(
        config?.url || ''
      )
      if (!isAuthUrl && config && !config._retried) {
        config._retried = true
        if (auth.refreshToken) {
          try {
            refreshing = refreshing || auth.refresh().finally(() => { refreshing = null })
            await refreshing
            config.headers.Authorization = `Bearer ${auth.accessToken}`
            return request(config)
          } catch {
            /* refresh 失败，落到下方统一登出 */
          }
        }
        auth.logout()
        const current = router.currentRoute.value
        if (current.path !== '/login') {
          router.push({ path: '/login', query: { redirect: current.fullPath } })
        }
      }
    }

    const data = response?.data
    const msg = data?.detail
      || (data && typeof data === 'object' ? Object.values(data).flat().join('；') : null)
      || error.message
    return Promise.reject({ ...error, message: msg })
  }
)

export default request
