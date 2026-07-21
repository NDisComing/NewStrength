<template>
  <div :class="cn('relative w-full h-full min-h-[850px] overflow-hidden', className)">
    <div class="flex size-full items-center justify-center">
      <div class="size-[1720px] shrink-0 scale-90 sm:scale-110 lg:scale-125 xl:scale-150">
        <div
          style="transform: rotateX(55deg) rotateY(0deg) rotateZ(-45deg);"
          class="grid size-full origin-center grid-cols-4 gap-8 transform-3d"
        >
          <div
            v-for="(subarray, colIndex) in chunks"
            :key="colIndex + 'marquee'"
            class="flex flex-col items-start gap-8 marquee-column"
            :class="colIndex % 2 === 0 ? 'marquee-even' : 'marquee-odd'"
          >
            <GridLineVertical class="-left-4" offset="80px" />
            <div v-for="(image, imageIndex) in subarray" :key="imageIndex + image" class="relative group/img">
              <GridLineHorizontal class="-top-4" offset="20px" />
              <img
                :src="image"
                :alt="`Image ${imageIndex + 1}`"
                class="aspect-[970/700] rounded-lg object-cover ring ring-gray-950/5 hover:shadow-2xl transition-transform duration-300 ease-in-out group-hover/img:-translate-y-2"
                width="970"
                height="700"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { cn } from '@/lib/utils'
import GridLineHorizontal from './GridLineHorizontal.vue'
import GridLineVertical from './GridLineVertical.vue'

const props = defineProps({
  images: {
    type: Array,
    required: true
  },
  className: {
    type: String,
    default: ''
  }
})

const chunks = computed(() => {
  const chunkSize = Math.ceil(props.images.length / 4)
  return Array.from({ length: 4 }, (_, colIndex) => {
    const start = colIndex * chunkSize
    return props.images.slice(start, start + chunkSize)
  })
})
</script>

<style scoped>
@keyframes marqueeEven {
  0% { transform: translateY(0); }
  100% { transform: translateY(100px); }
}

@keyframes marqueeOdd {
  0% { transform: translateY(0); }
  100% { transform: translateY(-100px); }
}

.marquee-even {
  animation: marqueeEven 10s ease-in-out infinite alternate;
}

.marquee-odd {
  animation: marqueeOdd 15s ease-in-out infinite alternate;
}

.transform-3d {
  transform-style: preserve-3d;
}
</style>
