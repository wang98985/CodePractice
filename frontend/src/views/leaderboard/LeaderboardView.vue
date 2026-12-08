<template>
  <div>
    <PageHeader title="排行榜" subtitle="按通过题目数排名，记录每个人的练习成果" />

    <!-- 我的排名 -->
    <div v-if="me" class="my-rank">
      <div class="my-rank__left">
        <span class="my-rank__label">我的排名</span>
        <span class="my-rank__value">{{ me.rank }}</span>
        <span class="my-rank__unit">/ {{ total }}</span>
      </div>
      <div class="my-rank__stats">
        <div class="my-rank__stat">
          <span class="my-rank__num">{{ me.solved_count }}</span>
          <span class="my-rank__name">通过题目</span>
        </div>
        <div class="my-rank__stat">
          <span class="my-rank__num">{{ me.accepted_count }}</span>
          <span class="my-rank__name">通过提交</span>
        </div>
        <div class="my-rank__stat">
          <span class="my-rank__num">{{ me.total_submissions }}</span>
          <span class="my-rank__name">提交总数</span>
        </div>
        <div class="my-rank__stat">
          <span class="my-rank__num">{{ me.accuracy }}%</span>
          <span class="my-rank__name">通过率</span>
        </div>
      </div>
    </div>
    <div v-else class="my-rank is-empty">
      <el-icon><InfoFilled /></el-icon>
      <span>你还没有提交记录，提交一次代码即可参与排名</span>
    </div>

    <!-- 前三名 -->
    <div v-if="page === 1 && podiumRows.length" class="podium">
      <div
        v-for="row in podiumRows"
        :key="row.user_id"
        class="podium-card"
        :class="`is-rank-${row.rank}`"
      >
        <span class="podium-badge">{{ row.rank }}</span>
        <div class="podium-avatar">
          <UserAvatar :name="row.nickname" :size="row.rank === 1 ? 64 : 56" />
        </div>
        <router-link :to="`/users/${row.user_id}`" class="podium-name">{{ row.nickname }}</router-link>
        <div class="podium-solved">
          <span class="podium-solved__num">{{ row.solved_count }}</span>
          <span class="podium-solved__unit">题</span>
        </div>
        <div class="podium-extra">通过率 {{ row.accuracy }}%</div>
      </div>
    </div>

    <el-card shadow="never" class="board">
      <template #header>
        <div class="board-head">
          <span class="board-title">总榜</span>
          <span class="board-count">共 {{ total }} 位参与者</span>
        </div>
      </template>

      <el-table
        v-if="!isMobile"
        v-loading="loading"
        :data="rows"
        :row-class-name="rowClass"
        class="rank-table"
      >
        <el-table-column label="排名" width="88">
          <template #default="{ row }">
            <span v-if="row.rank <= 3" class="medal" :class="`medal-${row.rank}`">{{ row.rank }}</span>
            <span v-else class="rank-num">{{ row.rank }}</span>
          </template>
        </el-table-column>
        <el-table-column label="用户" min-width="220">
          <template #default="{ row }">
            <div class="user-cell">
              <UserAvatar :name="row.nickname" :size="32" />
              <router-link :to="`/users/${row.user_id}`" class="user-name">{{ row.nickname }}</router-link>
              <el-tag v-if="row.user_id === auth.user?.id" size="small" type="primary" effect="plain">我</el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="通过题目" width="110" align="center">
          <template #default="{ row }">
            <span class="solved">{{ row.solved_count }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="accepted_count" label="通过提交" width="100" align="center" />
        <el-table-column prop="total_submissions" label="提交总数" width="100" align="center" />
        <el-table-column label="通过率" width="150">
          <template #default="{ row }">
            <div class="acc-cell">
              <span class="acc-num">{{ row.accuracy }}%</span>
              <span class="acc-bar">
                <span class="acc-bar__inner" :style="{ width: `${Math.min(row.accuracy, 100)}%` }" />
              </span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 手机端：卡片列表替代表格 -->
      <div v-else v-loading="loading" class="list-cards">
        <div
          v-for="row in rows"
          :key="row.user_id"
          class="list-card rank-card"
          :class="{ 'is-me': row.user_id === auth.user?.id }"
        >
          <div class="list-card__head">
            <div class="user-cell">
              <span v-if="row.rank <= 3" class="medal" :class="`medal-${row.rank}`">{{ row.rank }}</span>
              <span v-else class="rank-num">{{ row.rank }}</span>
              <UserAvatar :name="row.nickname" :size="28" />
              <router-link :to="`/users/${row.user_id}`" class="user-name">{{ row.nickname }}</router-link>
            </div>
            <el-tag v-if="row.user_id === auth.user?.id" size="small" type="primary" effect="plain">我</el-tag>
          </div>
          <div class="rank-card__stats">
            <div class="rank-card__stat">
              <span class="rank-card__num">{{ row.solved_count }}</span>
              <span class="rank-card__name">通过题目</span>
            </div>
            <div class="rank-card__stat">
              <span class="rank-card__num">{{ row.accepted_count }}</span>
              <span class="rank-card__name">通过提交</span>
            </div>
            <div class="rank-card__stat">
              <span class="rank-card__num">{{ row.total_submissions }}</span>
              <span class="rank-card__name">提交总数</span>
            </div>
            <div class="rank-card__stat">
              <span class="rank-card__num">{{ row.accuracy }}%</span>
              <span class="rank-card__name">通过率</span>
            </div>
          </div>
        </div>
        <p v-if="!loading && !rows.length" class="text-muted">暂无排名数据</p>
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
import { computed, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { InfoFilled } from '@element-plus/icons-vue'
import { getLeaderboard } from '@/api/leaderboard'
import { useAuthStore } from '@/stores/auth'
import { useIsMobile } from '@/composables/useResponsive'
import PageHeader from '@/components/PageHeader.vue'
import UserAvatar from '@/components/UserAvatar.vue'

const auth = useAuthStore()
const isMobile = useIsMobile()
const rows = ref([])
const me = ref(null)
const total = ref(0)
const page = ref(1)
const pageSize = ref(20)
const loading = ref(false)
const podiumRows = computed(() => rows.value.slice(0, 3))

function rowClass({ row }) {
  return row.user_id === auth.user?.id ? 'is-me' : ''
}

async function load(p = 1) {
  page.value = p
  loading.value = true
  try {
    const { data } = await getLeaderboard({ page: p })
    rows.value = data.results
    total.value = data.count
    me.value = data.me
    pageSize.value = data.page_size
  } catch (e) {
    ElMessage.error(e.message || '加载失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => load(1))
</script>

<style scoped>
/* ---------------- 我的排名 ---------------- */
.my-rank {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  padding: 20px 26px;
  margin-bottom: 18px;
  background: var(--c-surface);
  border: 1px solid var(--c-border-light);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-1);
}
.my-rank__left {
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.my-rank__label {
  font-size: 13px;
  color: var(--c-text-secondary);
}
.my-rank__value {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--brand-500);
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.my-rank__unit {
  font-size: 13px;
  color: var(--c-text-secondary);
}
.my-rank__stats {
  display: flex;
  align-items: center;
  gap: 0;
}
.my-rank__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 0 26px;
  border-left: 1px solid var(--c-border-light);
}
.my-rank__stat:first-child {
  border-left: none;
}
.my-rank__num {
  font-size: 18px;
  font-weight: 600;
  color: var(--c-text);
  font-variant-numeric: tabular-nums;
}
.my-rank__name {
  font-size: 12px;
  color: var(--c-text-secondary);
}
.my-rank.is-empty {
  justify-content: center;
  gap: 8px;
  color: var(--c-text-secondary);
  font-size: 14px;
}

/* ---------------- 前三名 ---------------- */
.podium {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 18px;
}
.podium-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 26px 18px 22px;
  background: var(--c-surface);
  border: 1px solid var(--c-border-light);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-1);
  transition: transform var(--motion-base) ease, box-shadow var(--motion-base) ease;
}
.podium-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-2);
}
.podium-card.is-rank-1 {
  order: 2;
  padding-top: 30px;
  border-color: rgba(217, 163, 0, 0.35);
  box-shadow: 0 8px 24px rgba(217, 163, 0, 0.14);
}
.podium-card.is-rank-1:hover {
  box-shadow: 0 12px 30px rgba(217, 163, 0, 0.2);
}
.podium-card.is-rank-2 {
  order: 1;
}
.podium-card.is-rank-3 {
  order: 3;
}
/* 冠军卡片顶部金色细条 */
.podium-card.is-rank-1::before {
  content: '';
  position: absolute;
  top: 0;
  left: 24px;
  right: 24px;
  height: 3px;
  border-radius: 999px;
  background: linear-gradient(90deg, #f7c948, #e0a800);
}
.podium-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  font-variant-numeric: tabular-nums;
}
.is-rank-1 .podium-badge {
  background: linear-gradient(135deg, #f7c948, #d9a300);
  box-shadow: 0 3px 10px rgba(217, 163, 0, 0.35);
}
.is-rank-2 .podium-badge {
  background: linear-gradient(135deg, #c7ccd4, #8f959f);
}
.is-rank-3 .podium-badge {
  background: linear-gradient(135deg, #e2a06a, #b5713a);
}
.podium-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}
.is-rank-1 .podium-avatar {
  padding: 3px;
  background: linear-gradient(135deg, #f7c948, #d9a300);
}
.is-rank-1 .podium-avatar :deep(.user-avatar) {
  border: 2px solid #fff;
}
.podium-name {
  max-width: 100%;
  font-size: 15px;
  font-weight: 600;
  color: var(--c-text);
  text-decoration: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.podium-name:hover {
  color: var(--brand-500);
  text-decoration: none;
}
.podium-solved {
  display: flex;
  align-items: baseline;
  gap: 3px;
}
.podium-solved__num {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--c-text);
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.podium-solved__unit {
  font-size: 12px;
  color: var(--c-text-secondary);
}
.podium-extra {
  font-size: 12px;
  color: var(--c-text-secondary);
}

/* ---------------- 榜单 ---------------- */
.board :deep(.el-card__header) {
  padding: 16px 22px;
}
.board-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.board-title {
  font-size: 15px;
  font-weight: 600;
}
.board-count {
  font-size: 12px;
  color: var(--c-text-secondary);
}
.medal {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  font-variant-numeric: tabular-nums;
}
.medal-1 {
  background: linear-gradient(135deg, #f7c948, #d9a300);
}
.medal-2 {
  background: linear-gradient(135deg, #c7ccd4, #8f959f);
}
.medal-3 {
  background: linear-gradient(135deg, #e2a06a, #b5713a);
}
.rank-num {
  display: inline-block;
  width: 26px;
  text-align: center;
  color: var(--c-text-secondary);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.user-cell {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.user-name {
  font-weight: 500;
  color: var(--c-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.user-name:hover {
  color: var(--brand-500);
}
.solved {
  font-weight: 700;
  color: var(--brand-500);
  font-variant-numeric: tabular-nums;
}
.acc-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}
.acc-num {
  width: 40px;
  font-size: 13px;
  color: var(--c-text-regular);
  font-variant-numeric: tabular-nums;
}
.acc-bar {
  flex: 1;
  height: 5px;
  border-radius: 999px;
  background: #ececf1;
  overflow: hidden;
}
.acc-bar__inner {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--brand-gradient);
}
/* 当前用户行：淡蓝底 + 左侧品牌色细条 */
.rank-table :deep(.el-table__row.is-me) {
  background: var(--brand-50);
}
.rank-table :deep(.el-table__row.is-me td.el-table__cell:first-child) {
  box-shadow: inset 3px 0 0 var(--brand-500);
}

/* ---------------- 手机端 ---------------- */
.rank-card__stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--c-border-light);
}
.rank-card__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}
.rank-card__num {
  font-size: 15px;
  font-weight: 600;
  color: var(--c-text);
  font-variant-numeric: tabular-nums;
}
.rank-card__name {
  font-size: 11px;
  color: var(--c-text-secondary);
  white-space: nowrap;
}
.rank-card.is-me {
  border-color: var(--brand-200);
  background: var(--brand-50);
}

@media (max-width: 768px) {
  .my-rank {
    padding: 16px 18px;
    gap: 14px;
  }
  .my-rank__stats {
    width: 100%;
  }
  .my-rank__stat {
    flex: 1;
    padding: 0 8px;
  }
  .my-rank__value {
    font-size: 26px;
  }
  .podium {
    gap: 10px;
  }
  .podium-card {
    padding: 18px 10px 16px;
    gap: 8px;
  }
  .podium-card.is-rank-1 {
    padding-top: 22px;
  }
  .podium-name {
    font-size: 13px;
  }
  .podium-solved__num {
    font-size: 20px;
  }
  .podium-extra {
    display: none;
  }
  .podium-badge {
    width: 26px;
    height: 26px;
    font-size: 13px;
  }
}

@media (max-width: 560px) {
  .my-rank__stat {
    padding: 0 4px;
  }
  .my-rank__num {
    font-size: 16px;
  }
  .podium :deep(.user-avatar) {
    width: 44px !important;
    height: 44px !important;
  }
}
</style>
