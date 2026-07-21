<template>
  <section class="py-20 md:py-32 bg-white text-black relative overflow-hidden w-full min-h-[850px] flex flex-col justify-between">
    <!-- 3D Marquee Background Layer (Behind Everything) -->
    <div class="absolute inset-0 w-full h-full z-0 overflow-hidden">
      <ThreeDMarqueeDemo />
    </div>

    <!-- Centered Canvas Text Title (In Front of 3D Marquee) -->
    <div class="absolute inset-0 flex items-center justify-center z-10 pointer-events-none -mt-32 md:-mt-86 lg:-mt-94">
      <div class="pointer-events-auto">
        <CanvasText
          text="Our Work"
          className="text-6xl md:text-7xl lg:text-[5.5rem] font-premium font-medium italic tracking-tight"
          backgroundClassName="bg-gray-400"
          :colors="[
            'rgba(0, 153, 255, 1)',
            'rgba(0, 153, 255, 0.9)',
            'rgba(0, 153, 255, 0.8)',
            'rgba(0, 153, 255, 0.7)',
            'rgba(0, 153, 255, 0.6)',
            'rgba(0, 153, 255, 0.5)',
            'rgba(0, 153, 255, 0.4)',
            'rgba(0, 153, 255, 0.3)',
            'rgba(0, 153, 255, 0.2)',
            'rgba(0, 153, 255, 0.1)',
          ]"
          :lineGap="4"
          :lineWidth="1.5"
          :animationDuration="20"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import ThreeDMarqueeDemo from '~/components/ThreeDMarqueeDemo.vue'
import CanvasText from '~/components/ui/CanvasText.vue'
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500;1,700&display=swap');

.font-premium {
  font-family: 'Playfair Display', Didot, 'Bodoni MT', 'Times New Roman', serif;
}
</style>
