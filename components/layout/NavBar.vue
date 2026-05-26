<template>
  <nav class="fixed top-6 left-0 w-[95%] max-w-6xl z-50 flex items-center justify-between pl-8 md:pl-12 pr-6 md:pr-8 py-3 md:py-4 bg-white/70 backdrop-blur-xl border border-l-0 border-white/50 rounded-r-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300">
    <!-- Left: Branding aligned to the far left -->
    <div class="flex-1 flex items-center">
      <span class="font-black tracking-[0.2em] uppercase text-xs md:text-sm text-black">NS Media</span>
    </div>

    <!-- Center: The invisible slot where the 3D star will perfectly land -->
    <!-- We make this precisely sized so the GSAP animation knows exactly where to shrink it -->
    <div id="star-nav-slot" class="w-12 h-12 rounded-full flex items-center justify-center opacity-0 pointer-events-none">
      <!-- Star lands here -->
    </div>

    <!-- Right: Navigation Links & CTA -->
    <div class="flex-1 flex items-center justify-end gap-2 md:gap-6 font-semibold text-[10px] md:text-xs tracking-widest uppercase text-black/70">
      <a href="#services" class="hidden md:block hover:text-black transition-colors px-4 py-2 hover:bg-black/5 rounded-full">Services</a>
      <a href="#portfolio" class="hidden md:block hover:text-black transition-colors px-4 py-2 hover:bg-black/5 rounded-full">Work</a>
      <a href="#contact" class="bg-black text-white px-5 md:px-6 py-2.5 rounded-full hover:bg-black/80 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">Let's Talk</a>
    </div>
  </nav>
</template>

<script setup>
</script>
