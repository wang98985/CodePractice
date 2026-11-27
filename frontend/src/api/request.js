import axios from 'axios'
import router from '@/router'
import { useAuthStore } from '@/stores/auth'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30000,
  // 令牌在 httpOnly Cookie 里，跨域/同域请求都要带上 Cookie
  withCredentials: true,
})

let refreshing = null

request.interceptors.response.use(
  (resp) => resp,
  async (error) => {
    const auth = useAuthStore()
    const { response, config } = error

    // 401：access 过期。先尝试刷新 Cookie 并重放请求；
    // 刷新失败则清掉本地登录态并跳登录（启动时的 bootstrap 请求由 skipAuthRedirect 跳过跳转）。
    if (response?.status === 401) {
      const isAuthUrl = /\/auth\/(login|register|refresh|logout|forgot-password|reset-password|verify)/.test(
        config?.url || ''
      )
      if (!isAuthUrl && config && !config._retried) {
        config._retried = true
        try {
          refreshing = refreshing || auth.refresh().finally(() => { refreshing = null })
          await refreshing
          return request(config)
        } catch {
          /* 刷新失败，落到下方统一登出 */
        }
        auth.clearSession()
        if (!config.skipAuthRedirect) {
          const current = router.currentRoute.value
          if (current.path !== '/login') {
            router.push({ path: '/login', query: { redirect: current.fullPath } })
          }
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
