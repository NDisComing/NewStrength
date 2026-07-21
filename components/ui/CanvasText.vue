<template>
  <span :class="cn('relative inline-block', overlay && 'absolute inset-0', className)">
    <span
      ref="bgRef"
      :class="cn('pointer-events-none absolute h-0 w-0 opacity-0', backgroundClassName)"
      aria-hidden="true"
    />
    <span ref="textRef" class="invisible inline-block" aria-hidden="true">
      {{ text }}
    </span>
    <canvas
      ref="canvasRef"
      class="pointer-events-none absolute top-0 left-0"
      :style="{
        width: dimensions.width ? `${dimensions.width}px` : 'auto',
        height: dimensions.height ? `${dimensions.height}px` : 'auto'
      }"
      :aria-label="text"
      role="img"
    />
  </span>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps({
  text: { type: String, required: true },
  className: { type: String, default: '' },
  backgroundClassName: { type: String, default: 'bg-white dark:bg-neutral-950' },
  colors: {
    type: Array,
    default: () => ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9']
  },
  animationDuration: { type: Number, default: 5 },
  lineWidth: { type: Number, default: 1.5 },
  lineGap: { type: Number, default: 10 },
  curveIntensity: { type: Number, default: 60 },
  overlay: { type: Boolean, default: false },
  textStroke: { type: Boolean, default: false },
  textStrokeColor: { type: String, default: '#000000' },
  textStrokeWidth: { type: Number, default: 1 }
})

const canvasRef = ref(null)
const textRef = ref(null)
const bgRef = ref(null)

const animationId = ref(0)
const startTime = ref(0)
const bgColor = ref('#0a0a0a')
const resolvedColors = ref([])
const dimensions = ref({ width: 0, height: 0 })
const font = ref('')

let observer = null
let resizeObserver = null

function resolveColor(color) {
  if (color.startsWith('var(')) {
    const varName = color.slice(4, -1).trim()
    const resolved = getComputedStyle(document.documentElement).getPropertyValue(varName).trim()
    return resolved || color
  }
  return color
}

const updateColors = () => {
  if (bgRef.value) {
    const computed = window.getComputedStyle(bgRef.value)
    bgColor.value = computed.backgroundColor
  }
  resolvedColors.value = props.colors.map(resolveColor)
}

const updateDimensions = () => {
  if (!textRef.value) return
  const rect = textRef.value.getBoundingClientRect()
  const computed = window.getComputedStyle(textRef.value)
  dimensions.value = {
    width: Math.ceil(rect.width) || 400,
    height: Math.ceil(rect.height) || 200
  }
  font.value = `${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`
}

const draw = () => {
  const canvas = canvasRef.value
  if (!canvas || resolvedColors.value.length === 0 || dimensions.value.width === 0 || !font.value) {
    return
  }

  const ctx = canvas.getContext('2d', { alpha: true })
  if (!ctx) return

  const { width, height } = dimensions.value
  const dpr = window.devicePixelRatio || 1

  canvas.width = width * dpr
  canvas.height = height * dpr

  ctx.font = font.value
  const metrics = ctx.measureText(props.text)
  const ascent = metrics.actualBoundingBoxAscent
  const descent = metrics.actualBoundingBoxDescent
  const baselineY = (height + ascent - descent) / 2

  const numLines = Math.floor(height / props.lineGap) + 10
  startTime.value = performance.now()

  const animate = (currentTime) => {
    const elapsed = (currentTime - startTime.value) / 1000
    const phase = (elapsed / props.animationDuration) * Math.PI * 2

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)

    ctx.globalCompositeOperation = 'source-over'
    ctx.font = font.value
    ctx.textBaseline = 'alphabetic'
    ctx.textAlign = 'left'
    ctx.fillStyle = '#000'
    ctx.fillText(props.text, 0, baselineY)

    ctx.globalCompositeOperation = 'source-in'
    ctx.fillStyle = bgColor.value
    ctx.fillRect(0, 0, width, height)

    ctx.globalCompositeOperation = 'source-atop'
    for (let i = 0; i < numLines; i++) {
      const y = i * props.lineGap

      const curve1 = Math.sin(phase) * props.curveIntensity
      const curve2 = Math.sin(phase + 0.5) * props.curveIntensity * 0.6

      const colorIndex = i % resolvedColors.value.length
      ctx.strokeStyle = resolvedColors.value[colorIndex]
      ctx.lineWidth = props.lineWidth

      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(
        width * 0.33,
        y + curve1,
        width * 0.66,
        y + curve2,
        width,
        y
      )
      ctx.stroke()
    }

    if (props.textStroke) {
      ctx.globalCompositeOperation = 'source-over'
      ctx.strokeStyle = props.textStrokeColor
      ctx.lineWidth = props.textStrokeWidth
      ctx.strokeText(props.text, 0, baselineY)
    }

    animationId.value = requestAnimationFrame(animate)
  }

  if (animationId.value) cancelAnimationFrame(animationId.value)
  animationId.value = requestAnimationFrame(animate)
}

watch([() => props.text, font, bgColor, resolvedColors, () => props.animationDuration, () => props.lineWidth, () => props.lineGap, () => props.curveIntensity, dimensions], () => {
  if (animationId.value) cancelAnimationFrame(animationId.value)
  draw()
}, { deep: true })

onMounted(() => {
  // Give DOM a tick to render properly before measuring dimensions
  setTimeout(() => {
    updateColors()
    observer = new MutationObserver(updateColors)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    })

    updateDimensions()
    resizeObserver = new ResizeObserver(updateDimensions)
    if (textRef.value) resizeObserver.observe(textRef.value)
    
    watch(() => props.colors, updateColors, { deep: true })
  }, 10)
})

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
  if (resizeObserver) resizeObserver.disconnect()
  if (animationId.value) cancelAnimationFrame(animationId.value)
})
</script>
