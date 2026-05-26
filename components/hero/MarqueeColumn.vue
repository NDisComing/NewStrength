<template>
  <div class="relative overflow-hidden h-full w-full flex flex-col">
    <!-- Single flex container that holds all items and scrolls -->
    <div
      class="flex flex-col gap-4"
      :class="direction === 'up' ? 'animate-marquee-up' : 'animate-marquee-down'"
      :style="{ animationDuration: '30s' }"
    >
      <!-- We render the list twice inside the same scrolling container -->
      <div v-for="i in 10" :key="`item-${i}`" class="w-full h-64 shrink-0 bg-white border border-black/10 rounded-2xl flex items-center justify-center p-6 shadow-md relative overflow-hidden group">
        <div class="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div class="w-full h-full border border-dashed border-black/20 rounded-xl flex flex-col items-center justify-center text-black/40 text-sm tracking-[0.2em] uppercase relative z-10 transition-colors duration-300 group-hover:border-black/40 group-hover:text-black/70">
          <span class="mb-2">Ad Mockup</span>
          <span class="text-xs opacity-50">0{{ (i % 5) + 1 }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  direction: {
    type: String,
    default: 'up',
    validator: (value) => ['up', 'down'].includes(value)
  }
})
</script>

<style scoped>
.animate-marquee-up {
  animation: marquee-up linear infinite;
}

.animate-marquee-down {
  animation: marquee-down linear infinite;
}

@keyframes marquee-up {
  0% { transform: translateY(0); }
  100% { transform: translateY(-50%); }
}

@keyframes marquee-down {
  0% { transform: translateY(-50%); }
  100% { transform: translateY(0); }
}
</style>
