<template>
  <span
    class="brand-logo"
    :class="{ 'is-collapsible': collapseOnScroll, 'is-collapsed': collapsed }"
    :style="{ '--brand-logo-h': height + 'px' }"
  >
    <svg
      class="brand-logo__mark"
      viewBox="0 0 40 40"
      role="img"
      :aria-label="markOnly ? label : undefined"
      :aria-hidden="markOnly ? undefined : 'true'"
    >
      <path class="brand-logo__ring" fill-rule="evenodd" d="M14 2H28A10 10 0 0 1 38 12V28A10 10 0 0 1 28 38H15L2 25V12A10 10 0 0 1 14 2Z M14 6.4H28A5.6 5.6 0 0 1 33.6 12V28A5.6 5.6 0 0 1 28 33.6H16.2L6.4 23.8V12A5.6 5.6 0 0 1 14 6.4Z" />
      <path
        class="brand-logo__check"
        fill="none"
        stroke-width="5.2"
        stroke-linecap="square"
        stroke-linejoin="miter"
        pathLength="100"
        d="M12.6 19.4 18.4 25.2 30 13"
      />
    </svg>

    <svg
      v-if="!markOnly"
      class="brand-logo__word"
      viewBox="0 0 637.40 91.40"
      role="img"
      :aria-label="label"
    >
      <g transform="translate(0 71.4)">
        <g class="brand-logo__code">
        <g class="brand-logo__glyph" style="--i: 0"><path d="M33.2 1.4Q20.2 1.4 12.6 -5.85Q5 -13.1 5 -26.6L5 -43.4Q5 -56.9 12.6 -64.15Q20.2 -71.4 33.2 -71.4Q46.1 -71.4 53.15 -64.35Q60.2 -57.3 60.2 -45L60.2 -44.4L47.2 -44.4L47.2 -45.4Q47.2 -51.6 43.75 -55.6Q40.3 -59.6 33.2 -59.6Q26.2 -59.6 22.2 -55.3Q18.2 -51 18.2 -43.6L18.2 -26.4Q18.2 -19.1 22.2 -14.75Q26.2 -10.4 33.2 -10.4Q40.3 -10.4 43.75 -14.45Q47.2 -18.5 47.2 -24.6L47.2 -26.4L60.2 -26.4L60.2 -25Q60.2 -12.7 53.15 -5.65Q46.1 1.4 33.2 1.4Z" transform="translate(0.00 0)"/></g>
        <g class="brand-logo__glyph" style="--i: 1"><path d="M30.6 1.4Q23.2 1.4 17.3 -1.6Q11.4 -4.6 8 -10.3Q4.6 -16 4.6 -24L4.6 -25.6Q4.6 -33.6 8 -39.3Q11.4 -45 17.3 -48Q23.2 -51 30.6 -51Q38 -51 43.9 -48Q49.8 -45 53.2 -39.3Q56.6 -33.6 56.6 -25.6L56.6 -24Q56.6 -16 53.2 -10.3Q49.8 -4.6 43.9 -1.6Q38 1.4 30.6 1.4ZM30.6 -9.8Q36.4 -9.8 40.2 -13.55Q44 -17.3 44 -24.3L44 -25.3Q44 -32.3 40.25 -36.05Q36.5 -39.8 30.6 -39.8Q24.8 -39.8 21 -36.05Q17.2 -32.3 17.2 -25.3L17.2 -24.3Q17.2 -17.3 21 -13.55Q24.8 -9.8 30.6 -9.8Z" transform="translate(63.20 0)"/></g>
        <g class="brand-logo__glyph" style="--i: 2"><path d="M27 1.4Q21.1 1.4 15.95 -1.55Q10.8 -4.5 7.7 -10.2Q4.6 -15.9 4.6 -24L4.6 -25.6Q4.6 -33.7 7.7 -39.4Q10.8 -45.1 15.9 -48.05Q21 -51 27 -51Q31.5 -51 34.55 -49.95Q37.6 -48.9 39.5 -47.3Q41.4 -45.7 42.4 -43.9L44.2 -43.9L44.2 -70L56.8 -70L56.8 0L44.4 0L44.4 -6L42.6 -6Q40.9 -3.2 37.35 -0.9Q33.8 1.4 27 1.4ZM30.8 -9.6Q36.6 -9.6 40.5 -13.35Q44.4 -17.1 44.4 -24.3L44.4 -25.3Q44.4 -32.5 40.55 -36.25Q36.7 -40 30.8 -40Q25 -40 21.1 -36.25Q17.2 -32.5 17.2 -25.3L17.2 -24.3Q17.2 -17.1 21.1 -13.35Q25 -9.6 30.8 -9.6Z" transform="translate(123.20 0)"/></g>
        <g class="brand-logo__glyph" style="--i: 3"><path d="M29.6 1.4Q22.2 1.4 16.55 -1.75Q10.9 -4.9 7.75 -10.65Q4.6 -16.4 4.6 -24.2L4.6 -25.4Q4.6 -33.2 7.7 -38.95Q10.8 -44.7 16.4 -47.85Q22 -51 29.4 -51Q36.7 -51 42.1 -47.75Q47.5 -44.5 50.5 -38.75Q53.5 -33 53.5 -25.4L53.5 -21.1L17.4 -21.1Q17.6 -16 21.2 -12.8Q24.8 -9.6 30 -9.6Q35.3 -9.6 37.8 -11.9Q40.3 -14.2 41.6 -17L51.9 -11.6Q50.5 -9 47.85 -5.95Q45.2 -2.9 40.8 -0.75Q36.4 1.4 29.6 1.4ZM17.5 -30.5L40.7 -30.5Q40.3 -34.8 37.25 -37.4Q34.2 -40 29.3 -40Q24.2 -40 21.2 -37.4Q18.2 -34.8 17.5 -30.5Z" transform="translate(185.80 0)"/></g>
        </g>
        <g class="brand-logo__practice">
        <g class="brand-logo__glyph" style="--i: 4"><path d="M6.6 0L6.6 -70L35.4 -70Q42 -70 47.05 -67.35Q52.1 -64.7 54.95 -59.9Q57.8 -55.1 57.8 -48.5L57.8 -47.1Q57.8 -40.6 54.85 -35.75Q51.9 -30.9 46.85 -28.25Q41.8 -25.6 35.4 -25.6L19.8 -25.6L19.8 0ZM19.8 -37.6L34.1 -37.6Q38.8 -37.6 41.7 -40.2Q44.6 -42.8 44.6 -47.3L44.6 -48.3Q44.6 -52.8 41.7 -55.4Q38.8 -58 34.1 -58L19.8 -58Z" transform="translate(244.70 0)"/></g>
        <g class="brand-logo__glyph" style="--i: 5"><path d="M7 0L7 -49.6L19.4 -49.6L19.4 -44L21.2 -44Q22.3 -47 24.85 -48.4Q27.4 -49.8 30.8 -49.8L36.8 -49.8L36.8 -38.6L30.6 -38.6Q25.8 -38.6 22.7 -36.05Q19.6 -33.5 19.6 -28.2L19.6 0Z" transform="translate(303.90 0)"/></g>
        <g class="brand-logo__glyph" style="--i: 6"><path d="M22.4 1.4Q17.1 1.4 12.9 -0.45Q8.7 -2.3 6.25 -5.85Q3.8 -9.4 3.8 -14.5Q3.8 -19.6 6.25 -23.05Q8.7 -26.5 13.05 -28.25Q17.4 -30 23 -30L36.6 -30L36.6 -32.8Q36.6 -36.3 34.4 -38.55Q32.2 -40.8 27.4 -40.8Q22.7 -40.8 20.4 -38.65Q18.1 -36.5 17.4 -33.1L5.8 -37Q7 -40.8 9.65 -43.95Q12.3 -47.1 16.75 -49.05Q21.2 -51 27.6 -51Q37.4 -51 43.1 -46.1Q48.8 -41.2 48.8 -31.9L48.8 -13.4Q48.8 -10.4 51.6 -10.4L55.6 -10.4L55.6 0L47.2 0Q43.5 0 41.1 -1.8Q38.7 -3.6 38.7 -6.6L38.7 -6.7L36.8 -6.7Q36.4 -5.5 35 -3.55Q33.6 -1.6 30.6 -0.1Q27.6 1.4 22.4 1.4ZM24.6 -8.8Q29.9 -8.8 33.25 -11.75Q36.6 -14.7 36.6 -19.6L36.6 -20.6L23.9 -20.6Q20.4 -20.6 18.4 -19.1Q16.4 -17.6 16.4 -14.9Q16.4 -12.2 18.5 -10.5Q20.6 -8.8 24.6 -8.8Z" transform="translate(341.10 0)"/></g>
        <g class="brand-logo__glyph" style="--i: 7"><path d="M30.3 1.4Q23.1 1.4 17.25 -1.6Q11.4 -4.6 8 -10.3Q4.6 -16 4.6 -24.1L4.6 -25.5Q4.6 -33.6 8 -39.3Q11.4 -45 17.25 -48Q23.1 -51 30.3 -51Q37.4 -51 42.5 -48.5Q47.6 -46 50.75 -41.65Q53.9 -37.3 54.9 -31.8L42.7 -29.2Q42.3 -32.2 40.9 -34.6Q39.5 -37 36.95 -38.4Q34.4 -39.8 30.6 -39.8Q26.8 -39.8 23.75 -38.15Q20.7 -36.5 18.95 -33.25Q17.2 -30 17.2 -25.3L17.2 -24.3Q17.2 -19.6 18.95 -16.35Q20.7 -13.1 23.75 -11.45Q26.8 -9.8 30.6 -9.8Q36.3 -9.8 39.25 -12.75Q42.2 -15.7 43 -20.5L55.2 -17.6Q53.9 -12.3 50.75 -7.95Q47.6 -3.6 42.5 -1.1Q37.4 1.4 30.3 1.4Z" transform="translate(396.70 0)"/></g>
        <g class="brand-logo__glyph" style="--i: 8"><path d="M26 0Q21.1 0 18.05 -3.05Q15 -6.1 15 -11.2L15 -39.2L2.6 -39.2L2.6 -49.6L15 -49.6L15 -65L27.6 -65L27.6 -49.6L41.2 -49.6L41.2 -39.2L27.6 -39.2L27.6 -13.4Q27.6 -10.4 30.4 -10.4L40 -10.4L40 0Z" transform="translate(452.50 0)"/></g>
        <g class="brand-logo__glyph" style="--i: 9"><path d="M7 0L7 -49.6L19.6 -49.6L19.6 0ZM13.3 -55.4Q9.9 -55.4 7.55 -57.6Q5.2 -59.8 5.2 -63.4Q5.2 -67 7.55 -69.2Q9.9 -71.4 13.3 -71.4Q16.8 -71.4 19.1 -69.2Q21.4 -67 21.4 -63.4Q21.4 -59.8 19.1 -57.6Q16.8 -55.4 13.3 -55.4Z" transform="translate(496.90 0)"/></g>
        <g class="brand-logo__glyph" style="--i: 10"><path d="M30.3 1.4Q23.1 1.4 17.25 -1.6Q11.4 -4.6 8 -10.3Q4.6 -16 4.6 -24.1L4.6 -25.5Q4.6 -33.6 8 -39.3Q11.4 -45 17.25 -48Q23.1 -51 30.3 -51Q37.4 -51 42.5 -48.5Q47.6 -46 50.75 -41.65Q53.9 -37.3 54.9 -31.8L42.7 -29.2Q42.3 -32.2 40.9 -34.6Q39.5 -37 36.95 -38.4Q34.4 -39.8 30.6 -39.8Q26.8 -39.8 23.75 -38.15Q20.7 -36.5 18.95 -33.25Q17.2 -30 17.2 -25.3L17.2 -24.3Q17.2 -19.6 18.95 -16.35Q20.7 -13.1 23.75 -11.45Q26.8 -9.8 30.6 -9.8Q36.3 -9.8 39.25 -12.75Q42.2 -15.7 43 -20.5L55.2 -17.6Q53.9 -12.3 50.75 -7.95Q47.6 -3.6 42.5 -1.1Q37.4 1.4 30.3 1.4Z" transform="translate(522.30 0)"/></g>
        <g class="brand-logo__glyph" style="--i: 11"><path d="M29.6 1.4Q22.2 1.4 16.55 -1.75Q10.9 -4.9 7.75 -10.65Q4.6 -16.4 4.6 -24.2L4.6 -25.4Q4.6 -33.2 7.7 -38.95Q10.8 -44.7 16.4 -47.85Q22 -51 29.4 -51Q36.7 -51 42.1 -47.75Q47.5 -44.5 50.5 -38.75Q53.5 -33 53.5 -25.4L53.5 -21.1L17.4 -21.1Q17.6 -16 21.2 -12.8Q24.8 -9.6 30 -9.6Q35.3 -9.6 37.8 -11.9Q40.3 -14.2 41.6 -17L51.9 -11.6Q50.5 -9 47.85 -5.95Q45.2 -2.9 40.8 -0.75Q36.4 1.4 29.6 1.4ZM17.5 -30.5L40.7 -30.5Q40.3 -34.8 37.25 -37.4Q34.2 -40 29.3 -40Q24.2 -40 21.2 -37.4Q18.2 -34.8 17.5 -30.5Z" transform="translate(579.70 0)"/></g>
        </g>
      </g>
    </svg>
  </span>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * CodePractice 品牌标识
 * 图形 = 题目窗口 + 对勾（左下 45° 切角与对勾短边同角度）
 * 字标 = Space Grotesk 700 矢量轮廓，"Code" 随文字色，"Practice" 用品牌色
 */
const props = defineProps({
  // 图形高度（px），字标按 26 : 20 的大写高比例联动
  height: { type: Number, default: 26 },
  // 只显示图形（窄屏、App 图标、登录页等场景）
  markOnly: { type: Boolean, default: false },
  label: { type: String, default: 'CodePractice' },
  // 滚动后收起字标、只留图形（进场时仍是完整组合）
  collapseOnScroll: { type: Boolean, default: false },
})

const collapsed = ref(false)
let onScroll = null

onMounted(() => {
  if (!props.collapseOnScroll) return
  // 捕获阶段监听：既能接住 window 滚动，也能接住内部滚动容器的滚动
  onScroll = (e) => {
    const t = e?.target
    const top =
      !t || t === document || t === document.documentElement || t === window
        ? window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0
        : t.scrollTop || 0
    const scrolled = top > 0
    if (scrolled !== collapsed.value) collapsed.value = scrolled
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true, capture: true })
})

onBeforeUnmount(() => {
  if (onScroll) window.removeEventListener('scroll', onScroll, { capture: true })
})
</script>

<style scoped>
.brand-logo {
  display: inline-flex;
  align-items: flex-start;
  flex: none;
  height: var(--brand-logo-h, 26px);
  max-width: calc(var(--brand-logo-h, 26px) * 8.389);
  overflow: hidden;
  color: var(--c-text, #1d1d1f);
}
/* 滚动收起：容器宽度跟随字标回收，字母逐个缩进图形 */
.brand-logo.is-collapsible {
  transition: max-width 0.55s cubic-bezier(0.65, 0, 0.35, 1);
}
.brand-logo.is-collapsed {
  max-width: var(--brand-logo-h, 26px);
}
.brand-logo.is-collapsed .brand-logo__word {
  pointer-events: none;
}
.brand-logo.is-collapsed .brand-logo__glyph {
  opacity: 0;
  transform: translateX(-16px);
  transition: transform 0.5s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.32s ease;
  transition-delay: calc((11 - var(--i)) * 11ms);
}

/* 图形 */
.brand-logo__mark {
  height: 100%;
  width: auto;
  flex: none;
  display: block;
  transition: transform 0.24s cubic-bezier(0.4, 0, 0.2, 1);
}
.brand-logo__ring {
  fill: var(--brand-500, #2f5bff);
}
.brand-logo__check {
  stroke: var(--brand-500, #2f5bff);
  stroke-dasharray: 100;
  animation: brand-check-draw 0.55s cubic-bezier(0.65, 0, 0.35, 1) backwards;
  animation-delay: 120ms;
}

/* 字标：高度含 p 的下伸与 i 的顶点，顶边与图形对齐后按大写高居中 */
.brand-logo__word {
  height: calc(var(--brand-logo-h, 26px) * 1.0042);
  width: auto;
  flex: none;
  display: block;
  margin-left: calc(var(--brand-logo-h, 26px) * 0.3846);
  margin-top: calc(var(--brand-logo-h, 26px) * 0.1154);
}
.brand-logo__code {
  fill: currentColor;
}
.brand-logo__practice {
  fill: var(--brand-500, #2f5bff);
}
.brand-logo__glyph {
  animation: brand-glyph-in 0.5s cubic-bezier(0.65, 0, 0.35, 1) backwards;
  animation-delay: calc(180ms + var(--i) * 22ms);
  transition: transform 0.5s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.32s ease;
  transition-delay: calc(var(--i) * 16ms);
}

@keyframes brand-check-draw {
  from {
    stroke-dashoffset: 100;
  }
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes brand-glyph-in {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.brand-logo:not(.is-collapsible):hover .brand-logo__mark {
  transform: scale(1.05);
}
/* 收起瞬间图形轻微回弹，呼应字母"收进"图形 */
.brand-logo.is-collapsed .brand-logo__mark {
  animation: brand-mark-settle 0.5s cubic-bezier(0.65, 0, 0.35, 1);
}
@keyframes brand-mark-settle {
  0% {
    transform: scale(1);
  }
  45% {
    transform: scale(1.08);
  }
  100% {
    transform: scale(1);
  }
}

@media (max-width: 768px) {
  .brand-logo__word {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .brand-logo__check,
  .brand-logo__glyph {
    animation: none;
  }
  .brand-logo,
  .brand-logo__glyph {
    transition: none;
  }
}
</style>
