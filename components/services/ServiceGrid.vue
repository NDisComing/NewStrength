<template>
  <section class="py-20 md:py-32 bg-black text-white relative overflow-hidden">
    
    <!-- Removed the harsh top gradient to let HeroSection's gradient blend seamlessly -->

    <!-- Static ambient background (Dark mode version) -->
    <div class="absolute top-0 left-1/4 w-[150vw] h-[150vw] md:w-[50vw] md:h-[50vw] bg-gradient-to-tr from-purple-900/40 via-blue-900/40 to-transparent rounded-full blur-[80px] z-0 translate-z-0 pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-16 md:mb-24">
        <h2 class="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4 md:mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">Our Services</h2>
        <p class="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light">
          Comprehensive digital solutions engineered for scale and designed to captivate.
        </p>
      </div>

      <!-- Bento Grid Layout (All cards are White with Colored Glows) -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 auto-rows-auto md:auto-rows-[250px]">
        
        <!-- Medium Item (SEO) -->
        <div class="col-span-1 row-span-1 relative group">
          <!-- Colored Glow Behind Card -->
          <div class="absolute -inset-2 md:-inset-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-[2.5rem] blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 z-0"></div>
          
          <div class="relative w-full h-full bg-white text-black rounded-[2rem] p-8 md:p-10 overflow-hidden border border-white z-10 flex flex-col justify-between">
            <div class="absolute inset-0 bg-gradient-to-br from-transparent to-blue-50/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-z-0"></div>
            <span class="absolute -bottom-4 -right-2 md:-bottom-8 md:-right-4 text-[8rem] md:text-[12rem] font-black text-black/[0.03] select-none pointer-events-none transition-transform duration-500 ease-out leading-none">01</span>
            
            <div class="relative z-10">
              <div class="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:rotate-12">
                <Icon name="lucide:search" class="w-6 h-6" />
              </div>
              <h3 class="text-xl md:text-2xl font-bold mb-2 tracking-tight">Search Engine Optimization</h3>
              <p class="text-gray-600 text-sm md:text-base leading-relaxed">Dominate search rankings and drive organic, high-intent traffic with technical SEO.</p>
            </div>
          </div>
        </div>

        <!-- Large Item (Spans 2 columns, Social Media) -->
        <div class="md:col-span-2 row-span-1 md:row-span-2 relative group">
          <!-- Colored Glow Behind Card -->
          <div class="absolute -inset-2 md:-inset-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-[2.5rem] blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 z-0"></div>
          
          <div class="relative w-full h-full bg-white text-black rounded-[2rem] p-8 md:p-10 overflow-hidden border border-white z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 md:gap-8">
            <div class="absolute inset-0 bg-gradient-to-br from-transparent to-purple-50/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-z-0"></div>
            <span class="absolute -bottom-6 -right-4 md:-bottom-10 md:-right-6 text-[10rem] md:text-[18rem] font-black text-black/[0.03] select-none pointer-events-none transition-transform duration-500 ease-out leading-none">02</span>
            
            <!-- Left Info & CTA -->
            <div class="relative z-10 flex flex-col justify-between h-full max-w-xs md:max-w-sm">
              <div>
                <div class="w-14 h-14 md:w-16 md:h-16 bg-black text-white rounded-2xl flex items-center justify-center shadow-md mb-6 md:mb-8 transition-transform duration-300 group-hover:-translate-y-1">
                  <Icon name="lucide:share-2" class="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <h3 class="text-2xl md:text-3xl font-bold mb-3 tracking-tight">Social Media Management</h3>
                <p class="text-gray-600 text-base md:text-lg leading-relaxed mb-6">Build vibrant communities, amplify your reach, and cultivate brand loyalty with engaging, data-driven social media campaigns.</p>
              </div>

              <div class="relative z-10 flex items-center gap-3 font-semibold uppercase tracking-widest text-xs md:text-sm cursor-pointer w-max mt-4 group/btn">
                Explore 
                <span class="w-8 h-8 rounded-full border border-black flex items-center justify-center group-hover/btn:bg-black group-hover/btn:text-white transition-colors duration-300">
                  <Icon name="lucide:arrow-right" class="w-4 h-4" />
                </span>
              </div>
            </div>

            <!-- Right iPhone Mockup Component -->
            <div class="relative z-10 sm:self-center shrink-0">
              <SocialMediaIphoneMockup />
            </div>
          </div>
        </div>

        <!-- Medium Item 2 -->
        <div class="col-span-1 row-span-1 relative group">
          <!-- Colored Glow Behind Card -->
          <div class="absolute -inset-2 md:-inset-3 bg-gradient-to-br from-rose-500 to-orange-500 rounded-[2.5rem] blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 z-0"></div>
          
          <div class="relative w-full h-full bg-white text-black rounded-[2rem] p-8 md:p-10 overflow-hidden border border-white z-10 flex flex-col justify-between">
             <div class="absolute inset-0 bg-gradient-to-br from-transparent to-rose-50/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-z-0"></div>
            <span class="absolute -bottom-4 -right-2 md:-bottom-8 md:-right-4 text-[8rem] md:text-[12rem] font-black text-black/[0.03] select-none pointer-events-none transition-transform duration-500 ease-out leading-none">03</span>
            
            <div class="relative z-10">
              <div class="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:-rotate-12">
                <Icon name="lucide:pen-tool" class="w-6 h-6" />
              </div>
              <h3 class="text-xl md:text-2xl font-bold mb-2 tracking-tight">Content Marketing</h3>
              <p class="text-gray-600 text-sm md:text-base leading-relaxed">Compelling narratives that convert visitors into loyal customers.</p>
            </div>
          </div>
        </div>

        <!-- Wide Item -->
        <div class="md:col-span-3 row-span-1 relative group">
          <!-- Colored Glow Behind Card -->
          <div class="absolute -inset-2 md:-inset-3 bg-gradient-to-br from-zinc-300 to-zinc-500 rounded-[2.5rem] blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 z-0"></div>
          
          <div class="relative w-full h-full bg-white text-black rounded-[2rem] p-8 md:p-10 overflow-hidden border border-white z-10 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-8 md:gap-12">
            <div class="absolute inset-0 bg-gradient-to-br from-transparent to-zinc-50/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-z-0"></div>
            <span class="absolute -left-6 -bottom-6 md:-left-10 md:-bottom-10 text-[10rem] md:text-[18rem] font-black text-black/[0.03] select-none pointer-events-none transition-transform duration-500 ease-out leading-none z-0">04</span>
            
            <div class="relative z-10 max-w-md shrink-0">
              <div class="w-12 h-12 md:w-14 md:h-14 bg-black text-white rounded-xl flex items-center justify-center mb-6 shadow-md transition-transform duration-300 group-hover:scale-110">
                <Icon name="lucide:mouse-pointer-click" class="w-6 h-6 md:w-7 md:h-7" />
              </div>
              <h3 class="text-3xl md:text-4xl font-bold mb-3 md:mb-4 tracking-tight">Performance Ads</h3>
              <p class="text-gray-600 text-base md:text-lg leading-relaxed">Targeted ad campaigns across platforms designed to maximize your ROI and scale rapidly through continuous optimization.</p>
            </div>

            <!-- Meshed Sparkline Area -->
            <div class="relative z-10 flex-1 w-full">
              <AdsSparkline />
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import AdsSparkline from './AdsSparkline.vue'
import SocialMediaIphoneMockup from './SocialMediaIphoneMockup.vue'
</script>

<style scoped>
.translate-z-0 {
  transform: translateZ(0);
}
</style>
