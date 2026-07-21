<template>
  <div
    class="w-full flex-1 select-none"
    @keydown="handleKeyDown"
    @mouseleave="hoverIndex = null"
    role="button"
    tabindex="0"
    aria-label="Performance Ads Campaign Growth"
  >
    <!-- Top Meta Row -->
    <div class="flex items-center justify-between gap-4 mb-2">
      <div class="flex items-center gap-2 text-xs font-semibold text-black/50 uppercase tracking-wider">
        <svg class="w-3.5 h-3.5 fill-current text-emerald-600" viewBox="0 0 24 24">
          <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
        </svg>
        <span>{{ activeLabel }}</span>
      </div>
      <span class="text-[11px] font-bold text-emerald-600 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
        +24.8%
      </span>
    </div>

    <!-- Value & Sparkline Graph Row -->
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div class="shrink-0">
        <!-- Data number remains solid black -->
        <div class="text-3xl md:text-4xl font-extrabold tracking-tight text-black">
          {{ activeValue.toLocaleString() }}
        </div>
        <div class="text-xs text-black/40 font-medium">Ad Conversions</div>
      </div>

      <!-- Sparkline SVG (Green Theme) -->
      <div class="relative w-full sm:w-[240px] md:w-[300px] h-[70px] cursor-crosshair">
        <svg
          class="w-full h-full overflow-visible"
          viewBox="0 0 300 70"
          preserveAspectRatio="none"
          @mousemove="handleMouseMove"
        >
          <defs>
            <linearGradient id="greenSparklineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#10b981" stop-opacity="0.25" />
              <stop offset="100%" stop-color="#10b981" stop-opacity="0.0" />
            </linearGradient>
          </defs>

          <!-- Filled Area -->
          <path :d="areaPath" fill="url(#greenSparklineGradient)" />

          <!-- Line Stroke (Emerald Green) -->
          <path
            :d="linePath"
            fill="none"
            stroke="#10b981"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <!-- Highlight Vertical Line & Active Dot -->
          <g v-if="hoverIndex !== null && activePoint">
            <line
              :x1="activePoint.x"
              y1="0"
              :x2="activePoint.x"
              y2="70"
              stroke="#10b981"
              stroke-width="1.5"
              stroke-dasharray="3 3"
            />
            <circle
              :cx="activePoint.x"
              :cy="activePoint.y"
              r="5"
              fill="#10b981"
              stroke="#ffffff"
              stroke-width="2"
            />
          </g>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const data = [
  { week: 'Week 1', value: 45200 },
  { week: 'Week 2', value: 52400 },
  { week: 'Week 3', value: 49800 },
  { week: 'Week 4', value: 68100 },
  { week: 'Week 5', value: 74500 },
  { week: 'Week 6', value: 89200 },
  { week: 'Week 7', value: 96400 },
  { week: 'Week 8', value: 112000 },
  { week: 'Week 9', value: 128500 },
  { week: 'Week 10', value: 142850 }
]

const hoverIndex = ref<number | null>(null)

const activeLabel = computed(() => {
  if (hoverIndex.value === null) return 'Weekly Campaign Growth'
  return data[hoverIndex.value].week
})

const activeValue = computed(() => {
  const idx = hoverIndex.value ?? data.length - 1
  return data[idx].value
})

const points = computed(() => {
  const width = 300
  const height = 60
  const paddingY = 6
  const min = Math.min(...data.map(d => d.value))
  const max = Math.max(...data.map(d => d.value))
  const range = max - min || 1

  return data.map((d, i) => {
    const x = (i / (data.length - 1)) * width
    const normalizedY = (d.value - min) / range
    const y = height - normalizedY * (height - paddingY) + paddingY
    return { x, y }
  })
})

const activePoint = computed(() => {
  if (hoverIndex.value === null) return null
  return points.value[hoverIndex.value]
})

const linePath = computed(() => {
  return points.value.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x},${p.y}` : `${acc} L ${p.x},${p.y}`
  }, '')
})

const areaPath = computed(() => {
  if (points.value.length === 0) return ''
  const first = points.value[0]
  const last = points.value[points.value.length - 1]
  return `${linePath.value} L ${last.x},70 L ${first.x},70 Z`
})

function handleMouseMove(e: MouseEvent) {
  const rect = (e.currentTarget as SVGElement).getBoundingClientRect()
  const mouseX = e.clientX - rect.left
  const width = rect.width
  const step = width / (data.length - 1)
  const index = Math.round(mouseX / step)
  hoverIndex.value = Math.max(0, Math.min(data.length - 1, index))
}

function handleKeyDown(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft') {
    hoverIndex.value = hoverIndex.value === null ? data.length - 1 : Math.max(0, hoverIndex.value - 1)
  } else if (e.key === 'ArrowRight') {
    hoverIndex.value = hoverIndex.value === null ? 0 : Math.min(data.length - 1, hoverIndex.value + 1)
  }
}
</script>
