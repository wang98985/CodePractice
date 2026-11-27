import { defineStore } from 'pinia'
import {
  fetchMe,
  login as apiLogin,
  logout as apiLogout,
  refreshApi,
  register as apiRegister,
} from '@/api/auth'

// 令牌保存在 httpOnly Cookie 中，前端只维护「当前用户」这一份状态。
export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    initialized: false,
  }),
  getters: {
    isLoggedIn: (s) => !!s.user,
    role: (s) => s.user?.role || 'user',
    isAdmin: (s) => s.user?.role === 'admin' || s.user?.role === 'super_admin',
    isSuperAdmin: (s) => s.user?.role === 'super_admin',
  },
  actions: {
    async login(email, password) {
      const { data } = await apiLogin({ email, password })
      this.user = data.user
      this.initialized = true
    },
    async register(payload) {
      await apiRegister(payload)
    },
    async refresh() {
      await refreshApi()
    },
    async fetchMe() {
      const { data } = await fetchMe()
      this.user = data
    },
    // 应用启动时恢复登录态：Cookie 有效则拿到当前用户，否则视为未登录
    async bootstrap() {
      if (this.initialized) return
      try {
        const { data } = await fetchMe({ skipAuthRedirect: true })
        this.user = data
      } catch {
        this.user = null
      } finally {
        this.initialized = true
      }
    },
    async logout() {
      // 先清本地状态让界面立即回到未登录，再通知后端拉黑令牌、清除 Cookie
      this.clearSession()
      try {
        await apiLogout()
      } catch {
        /* 网络异常也不阻塞登出 */
      }
    },
    clearSession() {
      this.user = null
      this.initialized = true
    },
  },
})
