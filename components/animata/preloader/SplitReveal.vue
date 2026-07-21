<template>
  <Teleport to="body" v-if="isActive">
    <div
      :class="cn('fixed inset-0 overscroll-none touch-none', phase === 'loading' ? 'pointer-events-auto' : 'pointer-events-none', overlayClassName)"
      :style="{
        zIndex,
        '--split-reveal-duration': `${revealDuration}s`,
        '--split-reveal-progress-fade': `${progressFadeMs}ms`
      }"
      :data-phase="phase"
      :aria-busy="phase === 'loading'"
      aria-live="polite"
      role="status"
      data-split-reveal-overlay=""
    >
      <!-- Top Shutter -->
      <div
        class="absolute inset-x-0 h-1/2 will-change-transform top-0"
        :style="{ backgroundColor }"
        data-split-reveal-shutter="top"
      />
      
      <!-- Bottom Shutter -->
      <div
        class="absolute inset-x-0 h-1/2 will-change-transform bottom-0"
        :style="{ backgroundColor }"
        data-split-reveal-shutter="bottom"
      />

      <!-- Progress Slot -->
      <div class="pointer-events-none absolute inset-0 z-10 flex items-center justify-center" data-split-reveal-progress="">
        <div class="w-[min(18rem,70vw)]">
          <!-- Default Progress -->
          <slot name="progress" :progress="progress" :loaded="loaded" :total="total" :phase="phase">
            <div
              class="h-px w-full"
              :style="{ backgroundColor: `color-mix(in srgb, ${foregroundColor} 8%, transparent)` }"
            >
              <div
                class="h-px transition-[width] duration-300 ease-out"
                :style="{ width: `${progress}%`, backgroundColor: foregroundColor }"
              />
            </div>
            <p
              class="mt-3 text-center text-[11px] font-medium tabular-nums tracking-[0.12em]"
              :style="{ color: `${foregroundColor}73` }"
            >
              {{ String(loaded).padStart(2, '0') }}
              <span :style="{ color: `${foregroundColor}33` }"> / </span>
              {{ String(total).padStart(2, '0') }}
            </p>
          </slot>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps({
  images: { type: Array, default: () => [] },
  overlayClassName: { type: String, default: '' },
  backgroundColor: { type: String, default: '#fff' },
  foregroundColor: { type: String, default: '#000' },
  revealDuration: { type: Number, default: 0.4 },
  progressFadeMs: { type: Number, default: 0 },
  holdMs: { type: Number, default: 240 },
  zIndex: { type: Number, default: 9999 }, // High z-index for preloader
  lockScroll: { type: Boolean, default: true }
})

const emit = defineEmits(['complete'])

const phase = ref('loading') // "loading" | "fade-ui" | "reveal" | "done"
const loaded = ref(0)
const total = ref(0)

const progress = computed(() => total.value === 0 ? 100 : Math.round((loaded.value / total.value) * 100))
const isActive = computed(() => phase.value !== 'done')

const uniqueImages = computed(() => [...new Set(props.images.filter(Boolean))])

let fadeTimer
let revealTimer
let doneTimer

const clearTimers = () => {
  if (fadeTimer) clearTimeout(fadeTimer)
  if (revealTimer) clearTimeout(revealTimer)
  if (doneTimer) clearTimeout(doneTimer)
}

const finish = () => {
  emit('complete')
  phase.value = 'done'
}

const startReveal = () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (reduceMotion) {
    finish()
    return
  }

  phase.value = 'fade-ui'

  revealTimer = setTimeout(() => {
    phase.value = 'reveal'
    doneTimer = setTimeout(() => finish(), props.revealDuration * 1000)
  }, props.progressFadeMs)
}

const preloadImages = (urls) => {
  // Fire-and-forget image preloading so the browser starts downloading them, 
  // but we won't wait for them to finish!
  urls.forEach(url => {
    const img = new Image()
    img.decoding = 'async'
    img.src = url
  })
  return Promise.resolve()
}

const start = () => {
  clearTimers()
  
  // Start background fetching without blocking
  preloadImages(uniqueImages.value)

  // Skip the progress counter completely and jump straight to the shutter reveal!
  phase.value = 'fade-ui'
  loaded.value = total.value
  
  // Instantly trigger reveal on the next tick
  requestAnimationFrame(() => {
    phase.value = 'reveal'
    doneTimer = setTimeout(() => finish(), props.revealDuration * 1000)
  })
}

// Scroll lock logic
let previousScrollStyles = null
watch(isActive, (active) => {
  if (typeof document === 'undefined') return
  
  if (active && props.lockScroll) {
    const html = document.documentElement
    const body = document.body
    const scrollY = window.scrollY

    previousScrollStyles = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      bodyTouchAction: body.style.touchAction,
    }

    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    body.style.touchAction = 'none'
  } else if (!active && previousScrollStyles) {
    const html = document.documentElement
    const body = document.body
    const scrollY = Math.abs(parseInt(body.style.top || '0', 10))

    html.style.overflow = previousScrollStyles.htmlOverflow
    body.style.overflow = previousScrollStyles.bodyOverflow
    body.style.position = previousScrollStyles.bodyPosition
    body.style.top = previousScrollStyles.bodyTop
    body.style.left = previousScrollStyles.bodyLeft
    body.style.right = previousScrollStyles.bodyRight
    body.style.width = previousScrollStyles.bodyWidth
    body.style.touchAction = previousScrollStyles.bodyTouchAction
    
    window.scrollTo(0, scrollY)
    previousScrollStyles = null
  }
})

onMounted(() => {
  start()
})

onBeforeUnmount(() => {
  clearTimers()
  if (previousScrollStyles) {
    // Restore scroll if unmounted before completion
    const html = document.documentElement
    const body = document.body
    const scrollY = Math.abs(parseInt(body.style.top || '0', 10))

    html.style.overflow = previousScrollStyles.htmlOverflow
    body.style.overflow = previousScrollStyles.bodyOverflow
    body.style.position = previousScrollStyles.bodyPosition
    body.style.top = previousScrollStyles.bodyTop
    body.style.left = previousScrollStyles.bodyLeft
    body.style.right = previousScrollStyles.bodyRight
    body.style.width = previousScrollStyles.bodyWidth
    body.style.touchAction = previousScrollStyles.bodyTouchAction
    
    window.scrollTo(0, scrollY)
  }
})
</script>

<style scoped>
@keyframes split-reveal-shutter-top {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(0, -100%, 0); }
}

@keyframes split-reveal-shutter-bottom {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(0, 100%, 0); }
}

[data-split-reveal-overlay] [data-split-reveal-progress] {
  opacity: 1;
  transition: opacity var(--split-reveal-progress-fade) ease-out;
}

[data-split-reveal-overlay][data-phase="fade-ui"] [data-split-reveal-progress],
[data-split-reveal-overlay][data-phase="reveal"] [data-split-reveal-progress] {
  opacity: 0;
}

[data-split-reveal-overlay][data-phase="reveal"] [data-split-reveal-shutter="top"] {
  animation: split-reveal-shutter-top var(--split-reveal-duration) cubic-bezier(0.76, 0, 0.24, 1) forwards;
}

[data-split-reveal-overlay][data-phase="reveal"] [data-split-reveal-shutter="bottom"] {
  animation: split-reveal-shutter-bottom var(--split-reveal-duration) cubic-bezier(0.76, 0, 0.24, 1) forwards;
}

@media (prefers-reduced-motion: reduce) {
  [data-split-reveal-overlay][data-phase="reveal"] [data-split-reveal-shutter] {
    animation: none;
    opacity: 0;
  }
  [data-split-reveal-overlay] [data-split-reveal-progress] {
    transition: none;
  }
}
</style>
