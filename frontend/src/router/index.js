import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  { path: '/login', component: () => import('@/views/auth/LoginView.vue'), meta: { public: true } },
  { path: '/register', component: () => import('@/views/auth/RegisterView.vue'), meta: { public: true } },
  {
    path: '/forgot-password',
    component: () => import('@/views/auth/ForgotPasswordView.vue'),
    meta: { public: true },
  },
  // SaaS 落地页：独立整页（不复用主站导航），只作为对外分享/投放入口
  { path: '/saas', component: () => import('@/views/Saas.vue'), meta: { public: true } },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      // 根路径直接进入 SaaS 落地页，已登录用户在落地页可通过 CTA 进入题库
      { path: '', redirect: '/saas' },
      { path: 'problems', component: () => import('@/views/problems/ProblemListView.vue'), meta: { public: true } },
      { path: 'problems/:id', component: () => import('@/views/problems/ProblemDetailView.vue'), meta: { public: true } },
      { path: 'discussions/:id', component: () => import('@/views/discussions/DiscussionDetailView.vue'), meta: { public: true } },
      { path: 'daily', component: () => import('@/views/daily/DailyProblemView.vue'), meta: { public: true } },
      { path: 'problem-sets', component: () => import('@/views/problemSets/ProblemSetListView.vue') },
      { path: 'problem-sets/:id', component: () => import('@/views/problemSets/ProblemSetDetailView.vue') },
      { path: 'leaderboard', component: () => import('@/views/leaderboard/LeaderboardView.vue'), meta: { public: true } },
      { path: 'favorites', component: () => import('@/views/favorites/FavoritesView.vue') },
      { path: 'notifications', component: () => import('@/views/notifications/NotificationListView.vue') },
      { path: 'achievements', component: () => import('@/views/achievements/AchievementListView.vue') },
      { path: 'profile', component: () => import('@/views/profile/ProfileView.vue') },
      { path: 'users/:id', component: () => import('@/views/profile/ProfileView.vue') },
      { path: 'submissions', component: () => import('@/views/submissions/SubmissionListView.vue') },
      { path: 'submissions/:id', component: () => import('@/views/submissions/SubmissionDetailView.vue') },
      { path: 'admin', redirect: '/admin/problems' },
      {
        path: 'admin/problems',
        component: () => import('@/views/admin/ProblemManageView.vue'),
        meta: { roles: ['admin', 'super_admin'] },
      },
      {
        path: 'admin/users',
        component: () => import('@/views/admin/UserManageView.vue'),
        meta: { roles: ['admin', 'super_admin'] },
      },
      {
        path: 'admin/admins',
        component: () => import('@/views/admin/AdminManageView.vue'),
        meta: { roles: ['super_admin'] },
      },
      {
        path: 'admin/dashboard',
        component: () => import('@/views/admin/DashboardView.vue'),
        meta: { roles: ['super_admin'] },
      },
    ],
  },
  { path: '/403', component: () => import('@/views/errors/ForbiddenView.vue') },
  { path: '/:pathMatch(.*)*', component: () => import('@/views/errors/NotFoundView.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  // 首次进入时用 Cookie 恢复登录态，避免刷新页面被误判为未登录
  if (!auth.initialized) await auth.bootstrap()
  if (!to.meta.public && !auth.isLoggedIn) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  if (to.meta.roles && !to.meta.roles.includes(auth.role)) {
    return { path: '/403' }
  }
})

// 懒加载 chunk 加载失败时（旧缓存壳引用已删除的 chunk、网络抖动）自动整页刷新，避免静默白屏
router.onError((error) => {
  if (/Loading chunk|Failed to fetch dynamically imported module|ChunkLoadError/i.test(error.message)) {
    window.location.reload()
  }
})

export default router
