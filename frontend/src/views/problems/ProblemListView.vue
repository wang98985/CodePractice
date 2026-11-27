<template>
  <div>
    <PageHeader title="题库" subtitle="挑一道题开始练习，支持关键词、难度与标签筛选" />

    <div class="stats-row">
      <div class="stat-item">
        <span class="stat-value">{{ total }}</span>
        <span class="stat-label">题目总数</span>
      </div>
      <div class="stat-item">
        <span class="stat-value" style="color: var(--brand-500)">{{ solvedIds.size }}</span>
        <span class="stat-label">已通过</span>
      </div>
      <div class="stat-item">
        <span class="stat-value" style="color: var(--c-text-secondary)">
          {{ total ? Math.round((solvedIds.size / total) * 100) : 0 }}%
        </span>
        <span class="stat-label">完成率</span>
      </div>
    </div>

    <div class="toolbar">
      <el-input
        v-model="filters.search"
        placeholder="搜索题目"
        clearable
        style="width: 260px"
        @keyup.enter="load(1)"
        @clear="load(1)"
      >
        <template #prefix><el-icon><Search /></el-icon></template>
      </el-input>
      <el-select v-model="filters.difficulty" placeholder="难度" clearable style="width: 130px" @change="load(1)">
        <el-option label="简单" value="easy" />
        <el-option label="中等" value="medium" />
        <el-option label="困难" value="hard" />
      </el-select>
      <el-select v-model="filters.tag" placeholder="标签" clearable style="width: 150px" @change="load(1)">
        <el-option v-for="t in tags" :key="t.id" :label="t.name" :value="t.name" />
      </el-select>
      <div class="toolbar-spacer" />
      <el-button @click="load(1)">刷新</el-button>
    </div>

    <el-card shadow="never">
      <el-table v-if="!isMobile" v-loading="loading" :data="problems" stripe>
        <el-table-column prop="id" label="#" width="64" />
        <el-table-column label="标题" min-width="260">
          <template #default="{ row }">
            <el-link type="primary" underline="never" @click="$router.push(`/problems/${row.id}`)">
              {{ row.title }}
            </el-link>
            <el-tag
              v-if="solvedIds.has(row.id)"
              size="small"
              type="success"
              effect="plain"
              style="margin-left: 8px"
            >
              已通过
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="难度" width="100">
          <template #default="{ row }">
            <el-tag
              size="small"
              effect="plain"
              :style="{ color: difficultyColor(row.difficulty), borderColor: difficultyColor(row.difficulty) }"
            >
              {{ difficultyText(row.difficulty) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="标签" min-width="180">
          <template #default="{ row }">
            <el-tag
              v-for="t in row.tags"
              :key="t.id"
              size="small"
              type="info"
              effect="plain"
              style="margin-right: 4px"
            >
              {{ t.name }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="时限/内存" width="150">
          <template #default="{ row }">
            {{ row.time_limit_ms }}ms / {{ Math.round(row.memory_limit_kb / 1024) }}MB
          </template>
        </el-table-column>
      </el-table>

      <!-- 手机端：卡片列表替代表格 -->
      <div v-else v-loading="loading" class="list-cards">
        <router-link
          v-for="row in problems"
          :key="row.id"
          :to="`/problems/${row.id}`"
          class="list-card is-link"
        >
          <div class="list-card__head">
            <span class="list-card__title">{{ row.title }}</span>
            <el-tag v-if="solvedIds.has(row.id)" size="small" type="success" effect="plain">
              已通过
            </el-tag>
          </div>
          <div class="list-card__meta">
            <el-tag
              size="small"
              effect="plain"
              :style="{ color: difficultyColor(row.difficulty), borderColor: difficultyColor(row.difficulty) }"
            >
              {{ difficultyText(row.difficulty) }}
            </el-tag>
            <el-tag v-for="t in row.tags" :key="t.id" size="small" type="info" effect="plain">
              {{ t.name }}
            </el-tag>
            <span class="list-card__aux">
              {{ row.time_limit_ms }}ms / {{ Math.round(row.memory_limit_kb / 1024) }}MB
            </span>
          </div>
        </router-link>
        <p v-if="!loading && !problems.length" class="text-muted">暂无题目</p>
      </div>

      <el-pagination
        layout="prev, pager, next, total"
        :total="total"
        :page-size="pageSize"
        :current-page="page"
        @current-change="load"
      />
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Search } from '@element-plus/icons-vue'
import { listProblems, listTags } from '@/api/problems'
import { fetchProfile } from '@/api/profile'
import { useAuthStore } from '@/stores/auth'
import { difficultyColor, difficultyText } from '@/utils/verdict'
import { useIsMobile } from '@/composables/useResponsive'
import PageHeader from '@/components/PageHeader.vue'

const auth = useAuthStore()
const isMobile = useIsMobile()
const problems = ref([])
const tags = ref([])
const solvedIds = ref(new Set())
const total = ref(0)
const page = ref(1)
const pageSize = ref(20)
const loading = ref(false)
const filters = reactive({ search: '', difficulty: '', tag: '' })

async function load(p = page.value) {
  page.value = p
  loading.value = true
  try {
    const params = { page: p }
    if (filters.search) params.search = filters.search
    if (filters.difficulty) params.difficulty = filters.difficulty
    if (filters.tag) params.tag = filters.tag
    const { data } = await listProblems(params)
    problems.value = data.results
    total.value = data.count
  } catch (e) {
    ElMessage.error(e.message || '加载失败')
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  load(1)
  try {
    const { data } = await listTags()
    tags.value = data
  } catch { /* ignore */ }
  if (auth.user?.id) {
    try {
      const { data } = await fetchProfile(auth.user.id)
      solvedIds.value = new Set(data.solved_problem_ids || [])
    } catch { /* ignore */ }
  }
})
</script>

<style scoped>
.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: var(--c-surface);
  border: 1px solid var(--c-border-light);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-1);
}
.stat-value {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--c-text);
  line-height: 1.2;
}
.stat-label {
  margin-top: 4px;
  font-size: 12px;
  color: var(--c-text-secondary);
}
@media (max-width: 560px) {
  .stats-row {
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  .stat-item {
    padding: 12px 8px;
  }
  .stat-value {
    font-size: 18px;
  }
}
</style>
