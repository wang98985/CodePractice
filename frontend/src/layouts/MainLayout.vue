<template>
  <el-container class="main-layout">
    <el-header class="header">
      <div class="header-inner">
        <div class="header-left">
          <el-button class="nav-toggle" text aria-label="打开导航" @click="drawerOpen = true">
            <el-icon :size="22"><Menu /></el-icon>
          </el-button>

          <div class="logo" @click="$router.push('/problems')">
            <span class="logo-mark">CP</span>
            <span class="logo-text">CodePractice</span>
          </div>
        </div>

        <el-menu
          mode="horizontal"
          router
          :default-active="activeMenu"
          class="menu desk-menu"
          :ellipsis="false"
        >
          <el-menu-item index="/problems">
            <span class="nav-cell"><el-icon><Collection /></el-icon><span>题库</span></span>
          </el-menu-item>
          <el-menu-item index="/daily">
            <span class="nav-cell"><el-icon><Sunny /></el-icon><span>每日一题</span></span>
          </el-menu-item>
          <el-menu-item index="/problem-sets">
            <span class="nav-cell"><el-icon><List /></el-icon><span>题单</span></span>
          </el-menu-item>
          <el-menu-item index="/leaderboard">
            <span class="nav-cell"><el-icon><Trophy /></el-icon><span>排行榜</span></span>
          </el-menu-item>
          <el-menu-item index="/favorites">
            <span class="nav-cell"><el-icon><Star /></el-icon><span>收藏夹</span></span>
          </el-menu-item>
          <el-menu-item index="/submissions">
            <span class="nav-cell"><el-icon><Upload /></el-icon><span>我的提交</span></span>
          </el-menu-item>
          <template v-if="auth.isAdmin">
            <el-menu-item index="/admin/problems">
              <span class="nav-cell"><el-icon><EditPen /></el-icon><span>题目管理</span></span>
            </el-menu-item>
            <el-menu-item index="/admin/users">
              <span class="nav-cell"><el-icon><User /></el-icon><span>用户管理</span></span>
            </el-menu-item>
          </template>
          <template v-if="auth.isSuperAdmin">
            <el-menu-item index="/admin/admins">
              <span class="nav-cell"><el-icon><Avatar /></el-icon><span>管理员管理</span></span>
            </el-menu-item>
            <el-menu-item index="/admin/dashboard">
              <span class="nav-cell"><el-icon><DataLine /></el-icon><span>仪表盘</span></span>
            </el-menu-item>
          </template>
        </el-menu>

        <div class="header-right">
          <el-badge
            v-if="auth.isLoggedIn"
            :value="unreadCount"
            :hidden="!unreadCount"
            :max="99"
            class="bell-badge"
          >
            <el-button text class="bell-btn" aria-label="通知中心" @click="$router.push('/notifications')">
              <el-icon :size="20"><Bell /></el-icon>
            </el-button>
          </el-badge>

          <el-dropdown v-if="auth.isLoggedIn" trigger="click" @command="handleCommand">
            <span class="user-info">
              <UserAvatar :name="displayName" :size="30" />
              <span class="user-name">{{ displayName }}</span>
              <el-tag class="user-role-tag" size="small" :type="roleTagType" effect="plain">{{ roleText }}</el-tag>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">个人主页</el-dropdown-item>
                <el-dropdown-item command="achievements">成就徽章</el-dropdown-item>
                <el-dropdown-item command="submissions">我的提交</el-dropdown-item>
                <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          <el-button v-else type="primary" @click="$router.push('/login')">登录</el-button>
        </div>
      </div>
    </el-header>

    <el-main class="main">
      <div class="main-inner">
        <router-view />
      </div>
    </el-main>

    <AssistantChat />
  </el-container>

  <!-- 窄屏导航抽屉：复用同一组菜单项 -->
  <el-drawer
    v-model="drawerOpen"
    direction="ltr"
    size="250px"
    :with-header="false"
    class="nav-drawer"
  >
    <el-menu mode="vertical" router :default-active="activeMenu" class="drawer-menu">
      <el-menu-item index="/problems">题库</el-menu-item>
      <el-menu-item index="/daily">每日一题</el-menu-item>
      <el-menu-item index="/problem-sets">题单</el-menu-item>
      <el-menu-item index="/leaderboard">排行榜</el-menu-item>
      <el-menu-item index="/favorites">收藏夹</el-menu-item>
      <el-menu-item index="/notifications">通知中心</el-menu-item>
      <el-menu-item index="/achievements">成就徽章</el-menu-item>
      <el-menu-item index="/submissions">我的提交</el-menu-item>
      <template v-if="auth.isAdmin">
        <el-menu-item index="/admin/problems">题目管理</el-menu-item>
        <el-menu-item index="/admin/users">用户管理</el-menu-item>
      </template>
      <template v-if="auth.isSuperAdmin">
        <el-menu-item index="/admin/admins">管理员管理</el-menu-item>
        <el-menu-item index="/admin/dashboard">仪表盘</el-menu-item>
      </template>
      <el-menu-item v-if="auth.isLoggedIn" index="/profile">个人主页</el-menu-item>
    </el-menu>
    <div v-if="auth.isLoggedIn" class="drawer-footer">
      <el-button class="drawer-logout" @click="handleCommand('logout')">退出登录</el-button>
    </div>
  </el-drawer>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Avatar, Bell, Collection, DataLine, EditPen, List, Menu, Star, Sunny, Trophy, Upload, User } from '@element-plus/icons-vue'
import { getUnreadCount } from '@/api/notifications'
import { useAuthStore } from '@/stores/auth'
import { useAssistantStore } from '@/stores/assistant'
import AssistantChat from '@/components/AssistantChat.vue'
import UserAvatar from '@/components/UserAvatar.vue'

const auth = useAuthStore()
const assistantStore = useAssistantStore()
const route = useRoute()
const router = useRouter()

const drawerOpen = ref(false)
const unreadCount = ref(0)
let unreadTimer = null
const activeMenu = computed(() => '/' + route.path.split('/')[1])
const displayName = computed(() => auth.user?.nickname || auth.user?.email || '')
const roleText = computed(
  () => ({ user: '普通用户', admin: '管理员', super_admin: '超级管理员' }[auth.role] || auth.role)
)
const roleTagType = computed(
  () => ({ user: 'info', admin: 'warning', super_admin: 'danger' }[auth.role] || 'info')
)

// 离开题目详情页时清除 AI 上下文
watch(
  () => route.path,
  (path) => {
    drawerOpen.value = false
    if (!path.startsWith('/problems/')) assistantStore.clearProblem()
    refreshUnread()
  }
)

async function refreshUnread() {
  if (!auth.isLoggedIn) {
    unreadCount.value = 0
    return
  }
  try {
    const { data } = await getUnreadCount()
    unreadCount.value = data.count
  } catch {
    /* 未读数失败静默，不打扰浏览 */
  }
}

onMounted(() => {
  refreshUnread()
  unreadTimer = setInterval(refreshUnread, 60000)
})

onBeforeUnmount(() => clearInterval(unreadTimer))

function handleCommand(cmd) {
  if (cmd === 'logout') {
    auth.logout()
    router.push('/login')
  } else if (cmd === 'profile') {
    router.push('/profile')
  } else if (cmd === 'achievements') {
    router.push('/achievements')
  } else if (cmd === 'submissions') {
    router.push('/submissions')
  }
}
</script>

<style scoped>
.main-layout {
  height: 100%;
}
.header {
  display: flex;
  align-items: center;
  height: 60px;
  padding: 0;
  /* 浅灰底，与页面背景一致，让白色胶囊导航自然浮起 */
  background: var(--c-bg);
  border-bottom: 1px solid var(--c-border-light);
  z-index: 100;
}
.header-inner {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 16px;
}
.header-left {
  display: flex;
  align-items: center;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  white-space: nowrap;
}
.logo-mark {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--brand-gradient);
  color: #fff;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.02em;
  box-shadow: 0 2px 6px rgba(0, 113, 227, 0.3);
  transition: transform var(--motion-fast) ease;
}
.logo:hover .logo-mark {
  transform: scale(1.06) rotate(-4deg);
}
.logo-text {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--c-text);
}
.menu {
  border-bottom: none;
  background: transparent;
}
/* 横向菜单：白色胶囊容器，所有条目等宽等高，图标在上、文字在下 */
.desk-menu {
  justify-self: center;
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  /* 菜单项多时（管理员 8~10 项）允许横向滚动，避免被容器裁剪 */
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
  background: #fff;
  border-radius: 980px;
  padding: 4px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 6px 18px rgba(0, 0, 0, 0.03);
}
.desk-menu::-webkit-scrollbar {
  display: none;
}
.desk-menu :deep(.el-menu) {
  border-bottom: none;
  background: transparent;
}
.desk-menu :deep(.el-menu-item) {
  height: 46px;
  line-height: 1;
  flex: 0 0 auto;
  padding: 0 14px;
  margin: 0 1px;
  border-radius: 980px;
  border-bottom: none !important;
  color: #6e6e73;
  white-space: nowrap;
  transition: background-color var(--motion-fast) ease, color var(--motion-fast) ease;
}
.desk-menu :deep(.el-menu-item:hover) {
  background-color: #f2f2f7;
  color: var(--c-text);
}
.desk-menu :deep(.el-menu-item.is-active) {
  background: var(--brand-gradient) !important;
  color: #fff !important;
  box-shadow: 0 3px 10px rgba(0, 113, 227, 0.26) !important;
}
.desk-menu :deep(.el-menu-item.is-active:hover) {
  background: var(--brand-gradient) !important;
  color: #fff !important;
}
/* min-width + nowrap：中文标签不再被挤成竖排 */
.nav-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-width: 46px;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  line-height: 1.2;
}
.nav-cell > span {
  white-space: nowrap;
}
.nav-cell .el-icon {
  font-size: 17px;
}
.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  outline: none;
  padding-left: 10px;
  padding-right: 10px;
  height: 38px;
  border-radius: 980px;
  transition: background-color var(--motion-fast) ease;
}
.user-info:hover {
  background-color: var(--c-bg);
}
.bell-badge {
  margin-right: 6px;
}
.bell-btn {
  width: 38px;
  height: 38px;
  padding: 0;
  border-radius: 50%;
  color: var(--c-text-regular);
  transition: background-color var(--motion-fast) ease, color var(--motion-fast) ease;
}
.bell-btn:hover {
  background-color: var(--c-bg);
  color: var(--brand-500);
}
.user-name {
  font-weight: 500;
  color: var(--c-text);
}
.main {
  padding: 32px 24px;
  background: var(--c-bg);
}
.main-inner {
  max-width: 1280px;
  margin: 0 auto;
}

/* ---------------- 窄屏导航 ---------------- */
.nav-toggle {
  display: none;
  margin-right: 4px;
}
.drawer-menu {
  border-right: none;
  padding: 8px;
}
.drawer-menu .el-menu-item {
  border-radius: 10px;
  margin: 2px 0;
  transition: background-color var(--motion-fast) ease, color var(--motion-fast) ease;
}
.drawer-menu .el-menu-item:hover {
  background-color: var(--brand-50);
  color: var(--brand-500);
}
.drawer-menu .el-menu-item.is-active {
  background-color: var(--brand-50);
  color: var(--brand-500);
  font-weight: 600;
}
.drawer-footer {
  padding: 12px 16px;
  border-top: 1px solid var(--c-border-light);
}
.drawer-logout {
  width: 100%;
}

/* 中等宽度：菜单项紧密压缩，保证 8~10 项仍能一屏容纳 */
@media (max-width: 1200px) {
  .desk-menu :deep(.el-menu-item) {
    padding: 8px 12px;
    margin: 0 1px;
  }
  .nav-cell {
    font-size: 11px;
  }
  .nav-cell .el-icon {
    font-size: 16px;
  }
}

/* 笔记本窄宽：只保留文字，进一步收窄每项占用 */
@media (max-width: 1024px) {
  .desk-menu :deep(.el-menu-item) {
    padding: 9px 10px;
  }
  .nav-cell .el-icon {
    display: none;
  }
  .nav-cell {
    font-size: 12px;
    gap: 0;
  }
  .logo-text,
  .user-name,
  .user-role-tag {
    display: none;
  }
}

@media (max-width: 768px) {
  .nav-toggle {
    display: inline-flex;
  }
  /* 横向菜单无法收缩（:ellipsis="false"），窄屏整体隐藏，改用抽屉 */
  .desk-menu {
    display: none;
  }
  .header-inner {
    padding: 0 12px;
    gap: 8px;
  }
  .header-left {
    gap: 6px;
  }
  .logo-text {
    display: none;
  }
  .user-name,
  .user-role-tag {
    display: none;
  }
  .main {
    padding: 16px 12px;
  }
}
</style>
