<template>
  <div class="relative w-80 h-80 md:w-[32rem] md:h-[32rem] flex items-center justify-center perspective-[1200px]">
    <!-- Glowing Backdrop (Static for performance) -->
    <div class="absolute inset-0 bg-black/5 rounded-full blur-2xl opacity-50 translate-z-0"></div>

    <!-- 3D Scene Wrapper -->
    <div class="relative w-full h-full preserve-3d flex items-center justify-center">
      
      <!-- Globe Image -->
      <div class="absolute inset-0 flex items-center justify-center translate-z-0 overflow-hidden rounded-full">
        <!-- Scaled down globe so it doesn't clip the icons -->
        <img src="~/assets/images/globe.png" alt="World Globe" class="w-full h-full object-cover scale-90 relative z-10 opacity-90 mix-blend-multiply" />
      </div>

      <!-- Rotating Ring containing the icons -->
      <div class="absolute inset-0 preserve-3d animate-spin-3d">
        
        <!-- Each item wrapper provides the initial angle offset -->
        <div v-for="(icon, index) in icons" :key="index"
             class="absolute inset-0 preserve-3d"
             :style="{ transform: `rotateY(${index * (360 / icons.length)}deg)` }">
          
          <!-- This div translates out to the radius -->
          <div class="absolute top-1/2 left-1/2 -mt-6 -ml-6 md:-mt-8 md:-ml-8 w-12 h-12 md:w-16 md:h-16 preserve-3d"
               :style="{ transform: `translateZ(${orbitRadius}px)` }">
            
            <!-- This div mathematically reverses the initial offset so the counter-spin works perfectly -->
            <div class="absolute inset-0 preserve-3d"
                 :style="{ transform: `rotateY(-${index * (360 / icons.length)}deg)` }">
              
              <!-- This div reverses the ring's rotation and the camera tilt -->
              <div class="w-full h-full bg-white border border-black/10 rounded-full flex items-center justify-center shadow-lg animate-counter-spin-3d overflow-hidden">
                <img :src="icon.src" :alt="icon.alt" class="w-full h-full object-cover" />
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Import the images directly so Vite bundles them properly
import instaLogo from '~/assets/images/insta_logo.svg'
import facebookLogo from '~/assets/images/facebook_logo.webp'
import tiktokLogo from '~/assets/images/tiktok_logo.png'
import xhsLogo from '~/assets/images/xhs_logo.png'

const orbitRadius = ref(170) // Mobile radius

onMounted(() => {
  if (window.innerWidth >= 768) {
    orbitRadius.value = 250 // Desktop radius
  }
})

const icons = [
  { src: instaLogo, alt: 'Instagram' },
  { src: facebookLogo, alt: 'Facebook' },
  { src: tiktokLogo, alt: 'TikTok' },
  { src: xhsLogo, alt: 'XiaoHongShu' }
]
</script>

<style scoped>
.preserve-3d {
  transform-style: preserve-3d;
  will-change: transform;
}

.perspective-\[1200px\] {
  perspective: 1200px;
}

.translate-z-0 {
  transform: translateZ(0);
}

.animate-spin-3d {
  animation: spin-3d 25s linear infinite;
}

.animate-counter-spin-3d {
  animation: counter-spin-3d 25s linear infinite;
}

@keyframes spin-3d {
  from { transform: rotateX(-15deg) rotateY(0deg); }
  to { transform: rotateX(-15deg) rotateY(360deg); }
}

@keyframes counter-spin-3d {
  from { transform: rotateY(0deg) rotateX(15deg); }
  to { transform: rotateY(-360deg) rotateX(15deg); }
}
</style>
