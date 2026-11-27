<template>
  <div class="auth-page">
    <el-card class="auth-card">
      <div class="brand-head">
        <div class="logo-mark">CP</div>
        <h2 class="title">注册账号</h2>
      </div>
      <el-form :model="form" label-position="top" @keyup.enter="submit">
        <el-form-item label="昵称">
          <el-input v-model="form.nickname" maxlength="32" placeholder="2-32 个字符的昵称" />
        </el-form-item>

        <el-form-item label="邮箱（仅支持 QQ 邮箱）">
          <el-input v-model="form.email" placeholder="例如：123456@qq.com" />
        </el-form-item>

        <el-form-item label="验证码">
          <div class="code-row">
            <el-input v-model="form.code" maxlength="6" placeholder="6 位数字验证码" />
            <el-button
              :disabled="countdown > 0 || sending"
              :loading="sending"
              @click="sendCode"
            >
              {{ countdown > 0 ? `${countdown} 秒后重发` : '获取验证码' }}
            </el-button>
          </div>
        </el-form-item>

        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" show-password placeholder="至少 6 位" />
        </el-form-item>
        <el-form-item label="确认密码">
          <el-input v-model="form.password2" type="password" show-password placeholder="再次输入密码" />
        </el-form-item>

        <el-button type="primary" class="submit-btn" :loading="loading" @click="submit">
          注册
        </el-button>
        <div class="footer">
          已有账号？
          <router-link to="/login">直接登录</router-link>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { sendEmailCode } from '@/api/auth'

const auth = useAuthStore()
const router = useRouter()

const form = reactive({ nickname: '', email: '', code: '', password: '', password2: '' })
const loading = ref(false)
const sending = ref(false)
const countdown = ref(0)

function isQqEmail(email) {
  return /^[1-9]\d{4,10}@qq\.com$/i.test(email.trim())
}

let timer = null
function startCountdown(seconds) {
  countdown.value = seconds
  timer && clearInterval(timer)
  timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
      timer = null
    }
  }, 1000)
}

async function sendCode() {
  const email = form.email.trim()
  if (!email) {
    ElMessage.warning('请先填写邮箱')
    return
  }
  if (!isQqEmail(email)) {
    ElMessage.warning('目前仅支持 QQ 邮箱（格式：123456@qq.com）')
    return
  }
  sending.value = true
  try {
    const { data } = await sendEmailCode(email)
    ElMessage.success(data.detail || '验证码已发送')
    startCountdown(60)
  } catch (e) {
    const msg = e.response?.data?.detail || e.response?.data?.email?.[0] || e.message || '发送失败'
    ElMessage.error(msg)
  } finally {
    sending.value = false
  }
}

async function submit() {
  if (!form.nickname || !form.email || !form.code || !form.password) {
    ElMessage.warning('请填写完整信息')
    return
  }
  if (form.nickname.trim().length < 2) {
    ElMessage.warning('昵称至少 2 个字符')
    return
  }
  if (!isQqEmail(form.email)) {
    ElMessage.warning('目前仅支持 QQ 邮箱注册')
    return
  }
  if (form.password !== form.password2) {
    ElMessage.warning('两次密码不一致')
    return
  }
  if (!/^\d{6}$/.test(form.code)) {
    ElMessage.warning('验证码应为 6 位数字')
    return
  }
  loading.value = true
  try {
    await auth.register({
      nickname: form.nickname.trim(),
      email: form.email,
      password: form.password,
      code: form.code,
    })
    ElMessage.success('注册成功，请登录')
    router.push('/login')
  } catch (e) {
    const msg = e.response?.data?.detail
      || e.response?.data?.code?.[0]
      || e.response?.data?.email?.[0]
      || e.response?.data?.nickname?.[0]
      || e.message
      || '注册失败'
    ElMessage.error(msg)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  background-color: #f5f5f7;
  background-image:
    radial-gradient(900px 500px at 15% 0%, rgba(0, 113, 227, 0.10), transparent 60%),
    radial-gradient(700px 420px at 90% 20%, rgba(175, 82, 222, 0.08), transparent 55%),
    radial-gradient(600px 500px at 50% 120%, rgba(0, 113, 227, 0.06), transparent 60%);
}
.auth-card {
  width: min(420px, calc(100vw - 32px));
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
  box-shadow: 0 6px 16px rgba(0, 113, 227, 0.32);
  margin-bottom: 10px;
}
.title {
  text-align: center;
  margin: 0 0 16px;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--c-text);
}
.code-row {
  display: flex;
  gap: 8px;
}
.code-row .el-input {
  flex: 1;
}
.submit-btn {
  width: 100%;
}
.footer {
  text-align: center;
  margin-top: 12px;
  font-size: 13px;
  color: var(--c-text-secondary);
}
</style>
