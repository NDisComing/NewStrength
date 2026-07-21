<template>
  <section class="relative w-full min-h-screen bg-white text-black overflow-hidden flex items-center justify-center">
    <!-- Grid Pattern Background -->
    <div class="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#000000_1px,transparent_1px),linear-gradient(to_bottom,#000000_1px,transparent_1px)] bg-[size:4rem_4rem] z-0"></div>
    
    <!-- Gradient Overlay to fade edges -->
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,white_100%)] pointer-events-none z-0"></div>

    <!-- Main Content Layer (Z-20 ON TOP OF ORBITING BACKGROUND) -->
    <div class="container mx-auto px-4 py-20 h-full flex items-center justify-between gap-12 z-20 relative pointer-events-auto">
      
      <!-- Left Column: Marquee Scrolling Up -->
      <div class="hidden lg:block w-1/4 h-[120vh] -my-[10vh] opacity-60 hover:opacity-100 transition-opacity duration-700 mask-image-vertical relative z-20">
        <MarqueeColumn direction="up" />
      </div>

      <!-- Center: Main Content -->
      <div class="flex-1 flex flex-col items-center justify-center text-center z-20">
        <!-- Shared Center Globe & Orbiting Anchor -->
        <div class="relative flex items-center justify-center w-[440px] h-[440px] mb-6 z-30">
          <!-- Concentric Orbiting Background Layer centered EXACTLY on the globe -->
          <ClientOnly>
            <HeroOrbitingBackground />
          </ClientOnly>

          <!-- Interactive Dotted Globe -->
          <ClientOnly>
            <DottedGlobe :width="440" :height="440" class="relative z-10" />
          </ClientOnly>
        </div>
        
        <h1 class="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-black to-black/60 relative z-30">
          NewStrength<br />Media Malaysia
        </h1>
        
        <p class="text-lg md:text-xl text-black/60 mb-12 max-w-xl font-light tracking-wide relative z-30">
          Elevating brands through high-fidelity visual storytelling and data-driven social media strategies.
        </p>

        <button class="group relative px-10 py-5 bg-black text-white text-lg font-semibold rounded-full overflow-hidden hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(0,0,0,0.1)] hover:shadow-[0_0_60px_rgba(0,0,0,0.2)] relative z-30">
          <span class="relative z-10 flex items-center gap-2">
            Free Consultation
            <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </span>
        </button>
      </div>

      <!-- Right Column: Marquee Scrolling Down -->
      <div class="hidden lg:block w-1/4 h-[120vh] -my-[10vh] opacity-60 hover:opacity-100 transition-opacity duration-700 mask-image-vertical relative z-20">
        <MarqueeColumn direction="down" />
      </div>

    </div>
    
    <!-- Seamless transition to the black Services section below -->
    <div class="absolute bottom-0 inset-x-0 h-48 md:h-64 bg-gradient-to-b from-transparent to-black z-30 pointer-events-none"></div>
  </section>
</template>

<script setup>
import MarqueeColumn from './MarqueeColumn.vue'
import DottedGlobe from '../ui/DottedGlobe.vue'
import HeroOrbitingBackground from './HeroOrbitingBackground.vue'
</script>

<style scoped>
.mask-image-vertical {
  mask-image: linear-gradient(to bottom, transparent, white 15%, white 85%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, white 15%, white 85%, transparent);
}
</style>
