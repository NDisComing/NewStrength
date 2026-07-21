<template>
  <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
    <svg
      v-if="path"
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      class="pointer-events-none absolute inset-0 size-full"
    >
      <circle
        :class="['stroke-black/10 stroke-1', pathClass]"
        cx="50%"
        cy="50%"
        :r="radius"
        fill="none"
        stroke-dasharray="4 4"
      />
    </svg>

    <div
      :style="{
        '--duration': duration,
        '--radius': radius,
        '--delay': -delay
      }"
      :class="[
        'absolute flex transform-gpu animate-orbit items-center justify-center rounded-full border border-black/10 bg-white/90 shadow-md p-2.5 transition-all pointer-events-auto backdrop-blur-sm',
        reverse ? '[animation-direction:reverse]' : '',
        className
      ]"
    >
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    className?: string
    pathClass?: string
    reverse?: boolean
    duration?: number
    delay?: number
    radius?: number
    path?: boolean
  }>(),
  {
    className: '',
    pathClass: '',
    reverse: false,
    duration: 20,
    delay: 0,
    radius: 180,
    path: true
  }
)
</script>
