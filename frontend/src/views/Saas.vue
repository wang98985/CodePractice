<template>
  <div class="lp">
    <!-- ===================== 顶部导航 ===================== -->
    <header class="lp-nav">
      <div class="nav-inner">
        <router-link to="/problems" class="brand" aria-label="CodePractice 首页">
          <span class="logo-mark">CP</span>
          <span class="logo-text">CodePractice</span>
        </router-link>

        <nav class="nav-links" aria-label="页面导航">
          <a href="#features" @click.prevent="scrollTo('features')">功能</a>
          <a href="#showcase" @click.prevent="scrollTo('showcase')">产品</a>
          <a href="#pricing" @click.prevent="scrollTo('pricing')">价格</a>
          <a href="#faq" @click.prevent="scrollTo('faq')">常见问题</a>
        </nav>

        <div class="nav-actions">
          <el-button v-if="!auth.isLoggedIn" text class="nav-login" @click="router.push('/login')">
            登录
          </el-button>
          <el-button type="primary" class="nav-cta" @click="goPrimary">
            {{ auth.isLoggedIn ? '进入题库' : '免费开始' }}
          </el-button>
        </div>
      </div>
    </header>

    <main>
      <!-- ===================== Hero ===================== -->
      <section class="hero">
        <div class="hero-inner">
          <div class="hero-copy">
            <el-tag effect="plain" class="hero-badge">在线算法练习平台 · 个人版</el-tag>
            <h1 class="hero-title">
              把每一道题，<br />
              <span class="accent">练成真正的实力</span>
            </h1>
            <p class="hero-sub">
              分级题库、在线评测、AI 讲题与每日打卡，都在一个地方。
              打开浏览器就能写代码、拿到即时反馈，把零散的练习时间变成看得见的进步。
            </p>

            <div class="hero-actions">
              <el-button type="primary" size="large" @click="goPrimary">免费开始练习</el-button>
              <el-button size="large" @click="router.push('/problems')">先看看题库</el-button>
            </div>

            <p class="hero-note">注册即用 · 无需配置本地环境 · 目前开放 Python 在线评测</p>
          </div>

          <div class="hero-visual">
            <div class="editor-card">
              <div class="editor-bar">
                <span class="dot dot-red" /><span class="dot dot-yellow" /><span class="dot dot-green" />
                <span class="editor-file">solution.py</span>
                <span class="editor-lang">Python 3</span>
              </div>
              <pre class="editor-code"><code><span class="ln">1</span><span class="kw">class</span> <span class="fn">Solution</span>:
<span class="ln">2</span>    <span class="kw">def</span> <span class="fn">two_sum</span>(self, nums, target):
<span class="ln">3</span>        seen = {}
<span class="ln">4</span>        <span class="kw">for</span> i, n <span class="kw">in</span> <span class="fn">enumerate</span>(nums):
<span class="ln">5</span>            <span class="kw">if</span> target - n <span class="kw">in</span> seen:
<span class="ln">6</span>                <span class="kw">return</span> [seen[target - n], i]
<span class="ln">7</span>            seen[n] = i
<span class="ln">8</span>        <span class="kw">return</span> []</code></pre>
              <div class="editor-result">
                <el-tag type="success" effect="plain" size="small">已通过</el-tag>
                <span class="result-meta">12 / 12 测试用例</span>
                <span class="result-meta">68 ms</span>
                <span class="result-meta">3.2 MB</span>
              </div>
            </div>

            <div class="ai-bubble">
              <div class="ai-bubble-head">
                <el-icon><ChatDotRound /></el-icon>
                <span>AI 助理</span>
              </div>
              <p>用哈希表记录访问过的元素，可以把时间复杂度从 O(n²) 降到 O(n)。</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ===================== 能力条 ===================== -->
      <section class="strip-wrap">
        <div class="strip">
          <div v-for="s in strip" :key="s.label" class="strip-item">
            <span class="strip-value">{{ s.value }}</span>
            <span class="strip-label">{{ s.label }}</span>
          </div>
        </div>
      </section>

      <!-- ===================== 核心功能 ===================== -->
      <section id="features" class="section">
        <div class="section-head">
          <p class="eyebrow">核心功能</p>
          <h2 class="section-title">练习需要的，都在这里</h2>
          <p class="section-sub">
            从挑题、编写、判题到复盘，一条完整的练习链路，不需要在多个工具之间来回切换。
          </p>
        </div>

        <div class="feature-grid">
          <el-card v-for="f in features" :key="f.title" shadow="hover" class="feature-card">
            <div class="feature-icon">
              <el-icon :size="20"><component :is="f.icon" /></el-icon>
            </div>
            <h3 class="feature-title">{{ f.title }}</h3>
            <p class="feature-desc">{{ f.desc }}</p>
          </el-card>
        </div>
      </section>

      <!-- ===================== 产品展示 ===================== -->
      <section id="showcase" class="section section-alt">
        <div class="section-head">
          <p class="eyebrow">产品一览</p>
          <h2 class="section-title">看清每一步的反馈</h2>
          <p class="section-sub">题目、判题结果与 AI 讲解互相关联，出错时知道错在哪里，做对时知道为什么对。</p>
        </div>

        <div class="showcase">
          <div class="tabs" role="tablist">
            <button
              v-for="t in tabs"
              :key="t.key"
              class="tab-pill"
              role="tab"
              :aria-selected="activeTab === t.key"
              :class="{ 'is-active': activeTab === t.key }"
              @click="activeTab = t.key"
            >
              {{ t.label }}
            </button>
          </div>

          <div class="stage">
            <!-- 题库列表 -->
            <div v-show="activeTab === 'problems'" class="mock" role="tabpanel">
              <div class="mock-bar">
                <span class="mock-title">题库</span>
                <span class="mock-hint">共 128 题 · 按难度与标签筛选</span>
              </div>
              <div class="mock-rows">
                <div v-for="p in mockProblems" :key="p.title" class="mock-row">
                  <span class="mock-row-title">{{ p.title }}</span>
                  <div class="mock-row-meta">
                    <el-tag
                      size="small"
                      effect="plain"
                      :style="{ color: p.color, borderColor: p.color }"
                    >
                      {{ p.difficulty }}
                    </el-tag>
                    <el-tag v-for="tag in p.tags" :key="tag" size="small" type="info" effect="plain">
                      {{ tag }}
                    </el-tag>
                    <el-tag v-if="p.solved" size="small" type="success" effect="plain">已通过</el-tag>
                  </div>
                </div>
              </div>
            </div>

            <!-- 提交详情 -->
            <div v-show="activeTab === 'result'" class="mock" role="tabpanel">
              <div class="mock-bar">
                <span class="mock-title">提交 #20481</span>
                <el-tag size="small" type="success" effect="dark">通过</el-tag>
              </div>
              <div class="mock-stats">
                <div class="mock-stat">
                  <span class="mock-stat-value">12 / 12</span>
                  <span class="mock-stat-label">测试用例</span>
                </div>
                <div class="mock-stat">
                  <span class="mock-stat-value">68 ms</span>
                  <span class="mock-stat-label">运行时间</span>
                </div>
                <div class="mock-stat">
                  <span class="mock-stat-value">3.2 MB</span>
                  <span class="mock-stat-label">内存占用</span>
                </div>
              </div>
              <div class="mock-code">
                <div class="mock-code-line"><span class="ln">1</span>seen = {}</div>
                <div class="mock-code-line"><span class="ln">2</span><span class="kw">for</span> i, n <span class="kw">in</span> <span class="fn">enumerate</span>(nums):</div>
                <div class="mock-code-line"><span class="ln">3</span>    <span class="kw">if</span> target - n <span class="kw">in</span> seen:</div>
                <div class="mock-code-line"><span class="ln">4</span>        <span class="kw">return</span> [seen[target - n], i]</div>
                <div class="mock-code-line"><span class="ln">5</span>    seen[n] = i</div>
              </div>
            </div>

            <!-- AI 助理 -->
            <div v-show="activeTab === 'ai'" class="mock" role="tabpanel">
              <div class="mock-bar">
                <span class="mock-title">AI 助理</span>
                <span class="mock-hint">已关联题目：两数之和</span>
              </div>
              <div class="mock-chat">
                <div class="bubble bubble-user">为什么我的两层循环会超时？</div>
                <div class="bubble bubble-ai">
                  你的解法时间复杂度是 O(n²)，当 n 到 10⁵ 时无法在时限内完成。
                  可以改用哈希表，一边遍历一边记录「还差多少」，把查找降到 O(1)。
                </div>
                <div class="bubble bubble-user">那空间复杂度会变差吗？</div>
                <div class="bubble bubble-ai">
                  会从 O(1) 变为 O(n)，但通常是值得的取舍：用一点额外空间换掉一个数量级的时间。
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ===================== 使用步骤 ===================== -->
      <section class="section">
        <div class="section-head">
          <p class="eyebrow">三步开始</p>
          <h2 class="section-title">不需要安装，注册就能做题</h2>
        </div>

        <ol class="steps">
          <li v-for="(s, i) in steps" :key="s.title" class="step">
            <span class="step-no">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="step-title">{{ s.title }}</h3>
            <p class="step-desc">{{ s.desc }}</p>
          </li>
        </ol>
      </section>

      <!-- ===================== 价格 ===================== -->
      <section id="pricing" class="section section-alt">
        <div class="section-head">
          <p class="eyebrow">价格</p>
          <h2 class="section-title">先免费练，觉得合适再升级</h2>
          <p class="section-sub">内测期间，全部现有功能对所有注册用户免费开放。</p>
        </div>

        <div class="pricing-grid">
          <el-card
            v-for="plan in plans"
            :key="plan.name"
            shadow="never"
            class="price-card"
            :class="{ 'is-featured': plan.featured }"
          >
            <div class="price-head">
              <span class="price-name">{{ plan.name }}</span>
              <el-tag v-if="plan.badge" size="small" :type="plan.featured ? 'primary' : 'info'" effect="plain">
                {{ plan.badge }}
              </el-tag>
            </div>
            <p class="price-desc">{{ plan.desc }}</p>

            <div class="price-amount">
              <span class="price-currency">¥</span>
              <span class="price-value">{{ plan.price }}</span>
              <span class="price-unit">{{ plan.unit }}</span>
            </div>

            <el-button
              class="price-btn"
              :type="plan.featured ? 'primary' : 'default'"
              size="large"
              @click="plan.action === 'register' ? goPrimary() : contact(plan.subject)"
            >
              {{ plan.cta }}
            </el-button>

            <ul class="price-list">
              <li v-for="item in plan.items" :key="item">
                <el-icon class="price-check"><Check /></el-icon>
                <span>{{ item }}</span>
              </li>
            </ul>
          </el-card>
        </div>

        <p class="price-footnote">
          套餐与价格为规划示意。当前内测阶段不收取任何费用，正式商业化前会提前通知；
          如需账号、教学或团队合作，欢迎通过邮件联系我们。
        </p>
      </section>

      <!-- ===================== FAQ ===================== -->
      <section id="faq" class="section">
        <div class="section-head">
          <p class="eyebrow">常见问题</p>
          <h2 class="section-title">你可能想知道</h2>
        </div>

        <div class="faq">
          <el-collapse v-model="openFaq">
            <el-collapse-item v-for="(f, i) in faqs" :key="f.q" :title="f.q" :name="String(i)">
              <p class="faq-a">{{ f.a }}</p>
            </el-collapse-item>
          </el-collapse>
        </div>
      </section>

      <!-- ===================== 底部 CTA ===================== -->
      <section class="cta-wrap">
        <div class="cta-band">
          <h2 class="cta-title">今天就从一道题开始</h2>
          <p class="cta-sub">注册后即可进入题库，全部公开题目与判题服务免费使用。</p>
          <div class="cta-actions">
            <el-button size="large" class="cta-light" @click="goPrimary">免费创建账号</el-button>
            <el-button size="large" class="cta-ghost" @click="router.push('/problems')">浏览题库</el-button>
          </div>
        </div>
      </section>
    </main>

    <!-- ===================== 页脚 ===================== -->
    <footer class="lp-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="logo-mark logo-mark--sm">CP</span>
          <div>
            <div class="footer-name">CodePractice</div>
            <div class="footer-desc">在线代码练习评测平台</div>
          </div>
        </div>

        <nav class="footer-links" aria-label="页脚导航">
          <router-link to="/problems">题库</router-link>
          <router-link to="/leaderboard">排行榜</router-link>
          <router-link to="/login">登录</router-link>
          <router-link to="/register">注册</router-link>
          <a :href="`mailto:${contactEmail}`">联系我们</a>
        </nav>

        <p class="footer-copy">© {{ year }} CodePractice · 保留所有权利</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  ChatDotRound,
  Check,
  Collection,
  Monitor,
  Star,
  Sunny,
  Trophy,
  Tickets,
} from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const contactEmail = '1606383294@qq.com'
const year = new Date().getFullYear()

// 已登录用户直接进入题库，未登录引导注册
const goPrimary = () => router.push(auth.isLoggedIn ? '/problems' : '/register')
const contact = (subject) => {
  window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const strip = [
  { value: 'Python 3', label: '在线评测语言' },
  { value: '即时', label: '判题反馈' },
  { value: 'AI', label: '题目助理讲思路' },
  { value: '每日', label: '一题持续练习' },
]

const features = [
  {
    icon: Collection,
    title: '分级题库',
    desc: '简单、中等、困难三档难度，配合标签与关键词筛选，从入门到进阶都有清晰路径。',
  },
  {
    icon: Monitor,
    title: '在线评测',
    desc: '提交即判题，逐条比对测试用例，返回运行时间与内存占用，错误原因一眼看清。',
  },
  {
    icon: ChatDotRound,
    title: 'AI 助理讲题',
    desc: '在题目页直接提问，AI 带着题面上下文解释思路、定位问题，支持多轮追问与历史会话。',
  },
  {
    icon: Sunny,
    title: '每日一题',
    desc: '每天一道精选题，配合打卡与完成率统计，让练习变成稳定的日常节奏。',
  },
  {
    icon: Trophy,
    title: '成就与排行',
    desc: '里程碑自动解锁徽章，排行榜记录每一次进步，坚持练习有即时回报。',
  },
  {
    icon: Tickets,
    title: '题单与收藏',
    desc: '收藏想再看的题，组建自己的题单，配合提交记录随时复盘错题与写法。',
  },
]

const tabs = [
  { key: 'problems', label: '题库' },
  { key: 'result', label: '判题结果' },
  { key: 'ai', label: 'AI 助理' },
]
const activeTab = ref('problems')

const mockProblems = [
  {
    title: '两数之和',
    difficulty: '简单',
    color: '#67c23a',
    tags: ['数组', '哈希表'],
    solved: true,
  },
  {
    title: '最长回文子串',
    difficulty: '中等',
    color: '#e6a23c',
    tags: ['字符串', '动态规划'],
    solved: true,
  },
  {
    title: '合并 K 个升序链表',
    difficulty: '困难',
    color: '#f56c6c',
    tags: ['链表', '堆'],
    solved: false,
  },
]

const steps = [
  {
    title: '注册并登录',
    desc: '使用邮箱注册，登录后自动保存你的做题进度、收藏与提交记录。',
  },
  {
    title: '挑一道合适的题',
    desc: '按难度、标签或每日一题入口进入题目页，题面支持 Markdown 与代码块。',
  },
  {
    title: '提交并复盘',
    desc: '在线编写代码提交，查看判题详情；没思路时让 AI 助理陪你拆解问题。',
  },
]

const plans = [
  {
    name: '自由版',
    desc: '适合刚开始练习的个人用户',
    price: '0',
    unit: '/ 永久免费',
    cta: '免费注册',
    action: 'register',
    featured: false,
    items: [
      '全部公开题库',
      '每日一题与打卡',
      '在线评测与判题详情',
      'AI 助理基础对话',
      '收藏夹、题单与提交记录',
      '排行榜与成就徽章',
    ],
  },
  {
    name: '进阶版',
    desc: '适合想系统刷题、需要更多复盘的进阶学习者',
    price: '29',
    unit: '/ 月',
    cta: '预约内测',
    action: 'contact',
    subject: 'CodePractice 进阶版内测预约',
    badge: '最受欢迎',
    featured: true,
    items: [
      '自由版全部功能',
      'AI 深度解析与多轮追问',
      '提交耗时与内存趋势',
      '错题回顾与自定义题单',
      '优先进测队列',
      '阶段性学习小结',
    ],
  },
  {
    name: '团队版',
    desc: '适合班级、社团与企业内训',
    price: '199',
    unit: '/ 月',
    cta: '联系我们',
    action: 'contact',
    subject: 'CodePractice 团队版咨询',
    featured: false,
    items: [
      '进阶版全部功能',
      '成员与班级管理',
      '内部题库与私有题单',
      '提交数据看板',
      '自定义题目与评测配置',
      '专属支持通道',
    ],
  },
]

const openFaq = ref(['0'])
const faqs = [
  {
    q: '现在使用需要付费吗？',
    a: '不需要。内测期间所有现有功能都对注册用户免费开放，价格页中的进阶版与团队版仅作为后续规划展示。',
  },
  {
    q: '支持哪些编程语言？',
    a: '目前开放 Python 3 的在线评测，题面全部支持 Markdown（含代码块与表格）。更多语言会在评测环境稳定后陆续接入。',
  },
  {
    q: '需要自己配置本地开发环境吗？',
    a: '不需要。代码在浏览器里编写并直接提交，判题在服务端完成，你只需要一个能上网的设备。',
  },
  {
    q: 'AI 助理会直接给出答案吗？',
    a: '它更倾向于讲解思路、指出复杂度问题并给出改进方向，帮助你自己把题做出来，而不是替你交一份答案。',
  },
  {
    q: '我的代码和提交记录保存在哪里？',
    a: '提交记录保存在你的账号下，可在「我的提交」中随时回看，用于对比写法与复盘错误。',
  },
  {
    q: '如何联系我们？',
    a: `可以直接发邮件到 ${contactEmail}，说明你的使用场景或遇到的问题，我们会尽快回复。`,
  },
]
</script>

<style scoped>
/* Apple HIG：系统字体、8pt 间距、最小点击区 44px、标题层级克制、
   仅使用静态阴影与短时过渡，不使用 blur / backdrop-filter */
.lp {
  min-height: 100vh;
  color: var(--c-text);
}

/* ---------------- 导航 ---------------- */
.lp-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(245, 245, 247, 0.94);
  border-bottom: 1px solid var(--c-border-light);
}
.nav-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  gap: 24px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
}
.brand:hover {
  text-decoration: none;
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
.brand:hover .logo-mark {
  transform: scale(1.06) rotate(-4deg);
}
.logo-mark--sm {
  width: 28px;
  height: 28px;
  border-radius: 9px;
  font-size: 12px;
}
.logo-text {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.02em;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: 8px;
}
.nav-links a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 12px;
  font-size: 14px;
  color: var(--c-text-regular);
  text-decoration: none;
  border-radius: var(--radius-sm);
  transition: color var(--motion-fast) ease, background-color var(--motion-fast) ease;
}
.nav-links a:hover {
  color: var(--brand-500);
  background: rgba(0, 113, 227, 0.06);
  text-decoration: none;
}
.nav-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
}
.nav-login,
.nav-cta {
  min-height: 44px;
  padding: 0 20px;
}

/* ---------------- Hero ---------------- */
.hero {
  padding: 72px 24px 48px;
}
.hero-inner {
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.02fr 0.98fr;
  gap: 56px;
  align-items: center;
}
.hero-badge {
  margin-bottom: 20px;
  font-size: 13px;
  color: var(--brand-600);
  border-color: var(--brand-200);
  background: var(--brand-50);
}
.hero-title {
  margin: 0;
  font-size: clamp(36px, 4.6vw, 56px);
  line-height: 1.08;
  font-weight: 700;
  letter-spacing: -0.035em;
}
.hero-title .accent {
  background: var(--brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero-sub {
  margin: 22px 0 0;
  max-width: 30em;
  font-size: 17px;
  line-height: 1.7;
  color: var(--c-text-secondary);
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}
.hero-actions :deep(.el-button) {
  min-height: 48px;
  padding: 0 26px;
  font-size: 15px;
}
.hero-note {
  margin: 18px 0 0;
  font-size: 13px;
  color: var(--c-text-secondary);
}

/* Hero 右侧：编辑器示意 + 浮动 AI 提示卡 */
.hero-visual {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.editor-card {
  background: #1d1d1f;
  border-radius: var(--radius-lg);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.18), 0 2px 8px rgba(0, 0, 0, 0.12);
  overflow: hidden;
}
.editor-bar {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.dot-red {
  background: #ff5f57;
}
.dot-yellow {
  background: #febc2e;
}
.dot-green {
  background: #28c840;
}
.editor-file {
  margin-left: 10px;
  font-size: 12px;
  color: #aeaeb2;
}
.editor-lang {
  margin-left: auto;
  font-size: 11px;
  color: #86868b;
}
.editor-code {
  margin: 0;
  padding: 18px 20px;
  font-family: 'SF Mono', 'JetBrains Mono', Consolas, Menlo, monospace;
  font-size: 13px;
  line-height: 1.85;
  color: #d7dadd;
  overflow-x: auto;
}
.editor-code .ln {
  display: inline-block;
  width: 22px;
  color: #5c5f66;
  user-select: none;
}
.editor-code .kw {
  color: #c678dd;
}
.editor-code .fn {
  color: #61afef;
}
.editor-result {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  background: rgba(255, 255, 255, 0.04);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
.result-meta {
  font-size: 12px;
  color: #aeaeb2;
}
.ai-bubble {
  /* 只压住编辑器卡片底部留白，判题结果文字保持完整可见 */
  width: 264px;
  max-width: 100%;
  margin: -6px 12px 0 0;
  padding: 14px 16px;
  background: var(--c-surface);
  border: 1px solid var(--c-border-light);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-3);
  animation: float-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: 0.15s;
}
.ai-bubble-head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--brand-500);
  margin-bottom: 6px;
}
.ai-bubble p {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--c-text-regular);
}
@keyframes float-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ---------------- 能力条 ---------------- */
.strip-wrap {
  padding: 8px 24px 0;
}
.strip {
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background: var(--c-surface);
  border: 1px solid var(--c-border-light);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-1);
  overflow: hidden;
}
.strip-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 24px 28px;
  border-left: 1px solid var(--c-border-light);
}
.strip-item:first-child {
  border-left: none;
}
.strip-value {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.strip-label {
  font-size: 13px;
  color: var(--c-text-secondary);
}

/* ---------------- 通用区块 ---------------- */
.section {
  max-width: 1120px;
  margin: 0 auto;
  padding: 96px 24px;
  scroll-margin-top: 80px;
}
.section-alt {
  max-width: none;
  padding-left: 0;
  padding-right: 0;
  padding-bottom: 88px;
}
/* 灰白交替区块与相邻白底区块之间只保留一处留白，避免两段间距叠加 */
.section-alt + .section {
  padding-top: 32px;
}
.section + .section-alt {
  padding-top: 24px;
}
.section-alt > * {
  max-width: 1120px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 24px;
  padding-right: 24px;
  box-sizing: border-box;
}
.section-head {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 56px;
}
.eyebrow {
  margin: 0 0 12px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--brand-500);
}
.section-title {
  margin: 0;
  font-size: clamp(26px, 3.2vw, 38px);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.2;
}
.section-sub {
  margin: 16px 0 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--c-text-secondary);
}

/* ---------------- 功能卡片 ---------------- */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.feature-card {
  border-radius: var(--radius-lg);
}
.feature-card :deep(.el-card__body) {
  padding: 28px 26px;
}
.feature-icon {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--brand-500);
  background: var(--brand-50);
  border: 1px solid var(--brand-100);
  margin-bottom: 18px;
}
.feature-title {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.feature-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.75;
  color: var(--c-text-secondary);
}

/* ---------------- 产品展示 ---------------- */
.tabs {
  display: flex;
  justify-content: center;
  gap: 6px;
  padding: 5px;
  margin: 0 auto 28px;
  width: fit-content;
  background: var(--c-surface);
  border: 1px solid var(--c-border-light);
  border-radius: 980px;
  box-shadow: var(--shadow-1);
}
.tab-pill {
  min-height: 38px;
  padding: 0 20px;
  border: none;
  border-radius: 980px;
  background: transparent;
  color: var(--c-text-secondary);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--motion-fast) ease, color var(--motion-fast) ease;
}
.tab-pill:hover {
  background: #f2f2f7;
  color: var(--c-text);
}
.tab-pill:focus-visible {
  outline: 2px solid var(--brand-500);
  outline-offset: 2px;
}
.tab-pill.is-active {
  background: var(--brand-gradient);
  color: #fff;
  box-shadow: 0 4px 12px rgba(0, 113, 227, 0.28);
}
.stage {
  max-width: 880px;
  margin: 0 auto;
}
.mock {
  background: var(--c-surface);
  border: 1px solid var(--c-border-light);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-3);
  overflow: hidden;
}
.mock-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 22px;
  border-bottom: 1px solid var(--c-border-light);
}
.mock-title {
  font-size: 15px;
  font-weight: 600;
}
.mock-hint {
  font-size: 12px;
  color: var(--c-text-secondary);
}
.mock-rows {
  padding: 6px 10px 12px;
}
.mock-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 12px;
  border-radius: var(--radius-sm);
  transition: background-color var(--motion-fast) ease;
}
.mock-row + .mock-row {
  border-top: 1px solid var(--c-border-light);
}
.mock-row:hover {
  background: #fafafc;
}
.mock-row-title {
  font-size: 14px;
  font-weight: 500;
}
.mock-row-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.mock-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 20px 22px 4px;
}
.mock-stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.mock-stat-value {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.mock-stat-label {
  font-size: 12px;
  color: var(--c-text-secondary);
}
.mock-code {
  margin: 16px 22px 22px;
  padding: 16px 18px;
  background: #1d1d1f;
  border-radius: var(--radius-md);
  font-family: 'SF Mono', 'JetBrains Mono', Consolas, Menlo, monospace;
  font-size: 13px;
  line-height: 1.9;
  color: #d7dadd;
  overflow-x: auto;
}
.mock-code .ln {
  display: inline-block;
  width: 22px;
  color: #5c5f66;
  user-select: none;
}
.mock-code .kw {
  color: #c678dd;
}
.mock-code .fn {
  color: #61afef;
}
.mock-chat {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 22px;
}
.bubble {
  max-width: 82%;
  padding: 12px 16px;
  font-size: 14px;
  line-height: 1.7;
  border-radius: var(--radius-md);
}
.bubble-user {
  align-self: flex-end;
  background: var(--brand-gradient);
  color: #fff;
  border-bottom-right-radius: 6px;
}
.bubble-ai {
  align-self: flex-start;
  background: #f5f5f7;
  color: var(--c-text-regular);
  border-bottom-left-radius: 6px;
}

/* ---------------- 步骤 ---------------- */
.steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.step {
  padding: 28px 26px;
  background: var(--c-surface);
  border: 1px solid var(--c-border-light);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-1);
}
.step-no {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--brand-500);
  letter-spacing: 0.06em;
  margin-bottom: 12px;
}
.step-title {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.step-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.75;
  color: var(--c-text-secondary);
}

/* ---------------- 价格 ---------------- */
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  align-items: start;
}
.price-card {
  border-radius: var(--radius-lg);
  border: 1px solid var(--c-border-light);
}
.price-card :deep(.el-card__body) {
  padding: 30px 26px;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
}
.price-card.is-featured {
  border-color: var(--brand-300);
  box-shadow: 0 12px 32px rgba(0, 113, 227, 0.12);
}
.price-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.price-name {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.price-desc {
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--c-text-secondary);
  min-height: 42px;
}
.price-amount {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin: 18px 0 22px;
}
.price-currency {
  font-size: 18px;
  font-weight: 600;
}
.price-value {
  font-size: 40px;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
}
.price-unit {
  font-size: 13px;
  color: var(--c-text-secondary);
}
.price-btn {
  width: 100%;
  min-height: 46px;
}
.price-list {
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.price-list li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--c-text-regular);
}
.price-check {
  color: var(--brand-500);
  margin-top: 3px;
  flex-shrink: 0;
}
.price-footnote {
  max-width: 720px;
  margin: 32px auto 0;
  text-align: center;
  font-size: 13px;
  line-height: 1.75;
  color: var(--c-text-secondary);
}

/* ---------------- FAQ ---------------- */
.faq {
  max-width: 760px;
  margin: 0 auto;
  padding: 4px 24px;
  background: var(--c-surface);
  border: 1px solid var(--c-border-light);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-1);
}
.faq :deep(.el-collapse) {
  border-top: none;
  border-bottom: none;
}
.faq :deep(.el-collapse-item__header) {
  height: 60px;
  font-size: 15px;
  font-weight: 500;
  color: var(--c-text);
  border-bottom: 1px solid var(--c-border-light);
}
.faq :deep(.el-collapse-item__header:focus-visible) {
  outline: 2px solid var(--brand-500);
  outline-offset: -2px;
}
.faq :deep(.el-collapse-item__wrap) {
  border-bottom: 1px solid var(--c-border-light);
}
.faq :deep(.el-collapse-item:last-child .el-collapse-item__header),
.faq :deep(.el-collapse-item:last-child .el-collapse-item__wrap) {
  border-bottom: none;
}
.faq-a {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--c-text-regular);
}

/* ---------------- 底部 CTA ---------------- */
.cta-wrap {
  padding: 0 24px 96px;
}
.cta-band {
  max-width: 1120px;
  margin: 0 auto;
  padding: 64px 40px;
  text-align: center;
  border-radius: 28px;
  background: var(--brand-gradient);
  color: #fff;
  box-shadow: 0 20px 44px rgba(0, 113, 227, 0.28);
}
.cta-title {
  margin: 0;
  font-size: clamp(26px, 3.2vw, 36px);
  font-weight: 700;
  letter-spacing: -0.03em;
}
.cta-sub {
  margin: 14px auto 0;
  max-width: 460px;
  font-size: 15px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.86);
}
.cta-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}
.cta-actions :deep(.el-button) {
  min-height: 46px;
  padding: 0 26px;
  font-size: 15px;
}
.cta-actions :deep(.cta-light) {
  background: #fff;
  border-color: #fff;
  color: var(--brand-600);
}
.cta-actions :deep(.cta-light:hover) {
  background: #f5f5f7;
  border-color: #f5f5f7;
  color: var(--brand-700);
}
.cta-actions :deep(.cta-ghost) {
  background: transparent;
  border-color: rgba(255, 255, 255, 0.55);
  color: #fff;
}
.cta-actions :deep(.cta-ghost:hover) {
  background: rgba(255, 255, 255, 0.12);
  border-color: #fff;
  color: #fff;
}

/* ---------------- 页脚 ---------------- */
.lp-footer {
  border-top: 1px solid var(--c-border-light);
  background: var(--c-surface);
}
.footer-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 36px 24px;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 20px 32px;
}
.footer-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}
.footer-name {
  font-size: 14px;
  font-weight: 600;
}
.footer-desc {
  font-size: 12px;
  color: var(--c-text-secondary);
}
.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
}
.footer-links a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 8px;
  font-size: 13px;
  color: var(--c-text-secondary);
  text-decoration: none;
  transition: color var(--motion-fast) ease;
}
.footer-links a:hover {
  color: var(--brand-500);
  text-decoration: none;
}
.footer-copy {
  grid-column: 1 / -1;
  margin: 0;
  padding-top: 18px;
  border-top: 1px solid var(--c-border-light);
  font-size: 12px;
  color: var(--c-text-secondary);
}

/* ---------------- 响应式 ---------------- */
@media (max-width: 960px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 44px;
  }
  .hero {
    padding-top: 52px;
  }
  .hero-sub {
    max-width: none;
  }
  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .strip {
    grid-template-columns: repeat(2, 1fr);
  }
  .strip-item:nth-child(3) {
    border-left: none;
  }
  .strip-item:nth-child(n + 3) {
    border-top: 1px solid var(--c-border-light);
  }
  .section {
    padding-top: 72px;
    padding-bottom: 72px;
  }
}

/* 价格/步骤仍保持三列，仅在窄屏前收紧内边距，避免卡片被过度挤压 */
@media (max-width: 880px) {
  .price-card :deep(.el-card__body) {
    padding: 26px 20px;
  }
  .step {
    padding: 24px 20px;
  }
  .price-value {
    font-size: 34px;
  }
}

@media (max-width: 768px) {
  .nav-inner {
    height: 60px;
    gap: 12px;
    padding: 0 16px;
  }
  .nav-links {
    display: none;
  }
  .nav-login,
  .nav-cta {
    min-height: 40px;
    padding: 0 16px;
  }
  .hero {
    padding: 44px 16px 32px;
  }
  .hero-sub {
    font-size: 16px;
  }
  .hero-actions :deep(.el-button) {
    flex: 1 1 auto;
  }
  .ai-bubble {
    align-self: stretch;
    width: auto;
    margin: -12px 0 0;
  }
  .section {
    padding: 56px 16px;
  }
  .section-alt > * {
    padding-left: 16px;
    padding-right: 16px;
  }
  .section-head {
    margin-bottom: 36px;
  }
  .feature-grid,
  .steps,
  .pricing-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .feature-card :deep(.el-card__body) {
    padding: 22px 20px;
  }
  .cta-wrap {
    padding: 0 16px 64px;
  }
  .cta-band {
    padding: 44px 22px;
    border-radius: 22px;
  }
  .footer-inner {
    grid-template-columns: 1fr;
    padding: 28px 16px;
  }
  .footer-links {
    gap: 0;
  }
  .faq {
    padding: 0 16px;
  }
  .mock-chat {
    padding: 16px;
  }
  .bubble {
    max-width: 92%;
  }
}

@media (max-width: 560px) {
  .logo-text {
    display: none;
  }
  .hero-title {
    font-size: 32px;
  }
  .editor-code {
    font-size: 12px;
    padding: 14px 14px;
  }
  .strip-item {
    padding: 18px 16px;
  }
  .strip-value {
    font-size: 18px;
  }
  .tabs {
    width: 100%;
    justify-content: space-between;
  }
  .tab-pill {
    flex: 1;
    padding: 0 10px;
    font-size: 13px;
  }
  .mock-stats {
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    padding: 16px 16px 0;
  }
  .mock-code {
    margin: 14px 16px 16px;
  }
  .price-card :deep(.el-card__body) {
    padding: 24px 20px;
  }
  .price-desc {
    min-height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ai-bubble {
    animation: none;
  }
}
</style>
