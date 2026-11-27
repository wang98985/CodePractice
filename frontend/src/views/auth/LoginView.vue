<template>
  <div class="auth-page">
    <el-card class="auth-card">
      <div class="brand-head">
        <div class="logo-mark">CP</div>
        <h2 class="title">CodePractice</h2>
      </div>
      <p class="subtitle">在线代码练习评测平台</p>
      <el-form :model="form" label-position="top" @keyup.enter="submit">
        <el-form-item label="邮箱 / 用户名">
          <el-input v-model="form.email" placeholder="请输入邮箱；超级管理员可填原用户名" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" show-password placeholder="密码" />
        </el-form-item>
        <el-button type="primary" class="submit-btn" :loading="loading" @click="submit">
          登录
        </el-button>
        <div class="links">
          <router-link to="/forgot-password">忘记密码？</router-link>
        </div>
        <div class="footer">
          还没有账号？
          <router-link to="/register">立即注册</router-link>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const form = reactive({ email: '', password: '' })
const loading = ref(false)

async function submit() {
  if (!form.email || !form.password) {
    ElMessage.warning('请输入邮箱/用户名和密码')
    return
  }
  loading.value = true
  try {
    await auth.login(form.email.trim(), form.password)
    ElMessage.success('登录成功')
    router.push(route.query.redirect || '/problems')
  } catch (e) {
    ElMessage.error(e.message || '登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f7;
  background-image:
    radial-gradient(900px 500px at 15% 0%, rgba(0, 113, 227, 0.10), transparent 60%),
    radial-gradient(700px 420px at 90% 20%, rgba(175, 82, 222, 0.08), transparent 55%),
    radial-gradient(600px 500px at 50% 120%, rgba(0, 113, 227, 0.06), transparent 60%);
}
.auth-card {
  width: min(380px, calc(100vw - 32px));
  padding: 12px 16px;
  border: none;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-3);
  animation: card-in 0.35s ease both;
}
@keyframes card-in {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
.brand-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 4px;
}
.logo-mark {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--brand-gradient);
  color: #fff;
  font-weight: 700;
  font-size: 18px;
  letter-spacing: 0.02em;
  box-shadow: 0 6px 16px rgba(0, 113, 227, 0.32);
  margin-bottom: 12px;
}
.title {
  text-align: center;
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--c-text);
}
.subtitle {
  text-align: center;
  color: var(--c-text-secondary);
  font-size: 13px;
  margin-bottom: 20px;
}
.submit-btn {
  width: 100%;
}
.links {
  text-align: right;
  margin-top: 8px;
  font-size: 13px;
}
.footer {
  text-align: center;
  margin-top: 12px;
  font-size: 13px;
  color: var(--c-text-secondary);
}
</style>
