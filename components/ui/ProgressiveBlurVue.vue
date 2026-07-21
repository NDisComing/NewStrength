<template>
  <div
    :class="['pointer-events-none absolute z-10', className]"
    :style="positionStyle"
  >
    <div
      v-for="layer in layerList"
      :key="layer.id"
      class="absolute inset-0"
      :style="{
        backdropFilter: `blur(${layer.blurAmount}px)`,
        WebkitBackdropFilter: `blur(${layer.blurAmount}px)`,
        maskImage: maskGradient,
        WebkitMaskImage: maskGradient
      }"
    />
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    direction?: 'top' | 'bottom' | 'left' | 'right'
    position?: 'top' | 'bottom' | 'left' | 'right'
    height?: string
    width?: string
    layers?: number
    blurMax?: number
    className?: string
  }>(),
  {
    direction: undefined,
    position: 'bottom',
    height: '30%',
    width: '100%',
    layers: 8,
    blurMax: 12,
    className: ''
  }
)

const activePos = computed(() => props.direction || props.position || 'bottom')

const positionStyle = computed(() => {
  const dir = activePos.value
  if (dir === 'top') return { top: 0, left: 0, right: 0, height: props.height }
  if (dir === 'bottom') return { bottom: 0, left: 0, right: 0, height: props.height }
  if (dir === 'left') return { top: 0, bottom: 0, left: 0, width: props.width }
  if (dir === 'right') return { top: 0, bottom: 0, right: 0, width: props.width }
  return { bottom: 0, left: 0, right: 0, height: props.height }
})

const maskGradient = computed(() => {
  const dir = activePos.value
  return `linear-gradient(to ${dir}, transparent 0%, black 100%)`
})

const layerList = computed(() => {
  const count = props.layers
  const maxBlur = props.blurMax
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    blurAmount: (maxBlur / count) * (i + 1)
  }))
})
</script>
