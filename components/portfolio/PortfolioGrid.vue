<template>
  <section class="py-20 md:py-32 bg-[#fafafa] text-black relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <div class="max-w-2xl">
          <h2 class="text-5xl md:text-6xl font-black tracking-tighter uppercase mb-6 text-black">Our Work</h2>
          <p class="text-xl text-gray-500 font-light leading-relaxed">
            A showcase of impactful campaigns. Where creative vision meets analytical precision.
          </p>
        </div>
        <div class="shrink-0">
          <button class="inline-flex items-center justify-center gap-3 font-bold uppercase tracking-widest text-sm px-6 py-4 border-2 border-black rounded-full hover:bg-black hover:text-white transition-colors duration-300">
            View Full Archive <Icon name="lucide:arrow-right" class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Asymmetric Creative Grid -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]">
        
        <div v-for="(item, index) in portfolio" :key="index"
             class="group relative overflow-hidden rounded-3xl md:rounded-[2rem] shadow-sm hover:shadow-lg transition-shadow duration-300"
             :class="item.colSpan">
          
          <!-- Static Gradient Mesh Background (Removed scale animation for performance) -->
          <div class="absolute inset-0 bg-gradient-to-br"
               :class="item.bgGradient">
            <!-- Fluid overlay (Removed mix-blend-overlay for massive performance gain, using simple opacity instead) -->
            <div class="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          </div>
          
          <!-- Category Watermark -->
          <div class="absolute top-6 left-6 md:top-8 md:left-8">
             <span class="text-xs md:text-sm font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-black/60 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-black/10 bg-white/40">{{ item.category }}</span>
          </div>

          <!-- Content (Always Visible) -->
          <div class="absolute inset-0 flex flex-col justify-end p-6 md:p-10 z-20">
            <!-- Glass panel that slides up slightly on hover for extra contrast -->
            <div class="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/90 via-white/50 to-transparent translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.2,1,0.2,1)]"></div>
            
            <div class="relative z-30 mb-1 md:mb-2 transform group-hover:-translate-y-2 transition-transform duration-500">
              <h3 class="text-2xl md:text-4xl font-bold uppercase text-black">{{ item.client }}</h3>
            </div>
            
            <div class="relative z-30 mb-4 md:mb-6 transform group-hover:-translate-y-2 transition-transform duration-500 delay-75">
              <p class="text-gray-800 text-sm md:text-lg">{{ item.campaign }}</p>
            </div>
            
            <div class="relative z-30 mt-auto hidden md:block transform group-hover:-translate-y-2 transition-transform duration-500 delay-150">
              <div class="inline-block bg-black text-white px-5 py-2.5 md:px-6 md:py-3 rounded-full shadow-lg">
                <span class="font-bold tracking-wider text-sm md:text-base">{{ item.roi }}</span>
              </div>
            </div>
          </div>
          
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
const portfolio = [
  {
    client: 'Apex Tech',
    campaign: 'B2B Lead Generation',
    category: 'SEO',
    roi: '+300% Leads',
    colSpan: 'md:col-span-7 row-span-1 md:row-span-2',
    bgGradient: 'from-orange-100 via-rose-100 to-pink-200'
  },
  {
    client: 'Lumina Fashion',
    campaign: 'Holiday Ad Campaign',
    category: 'PAID ADS',
    roi: '4.5x ROAS',
    colSpan: 'md:col-span-5 row-span-1',
    bgGradient: 'from-indigo-100 via-purple-100 to-fuchsia-200'
  },
  {
    client: 'Eco Eats',
    campaign: 'Brand Awareness',
    category: 'SOCIAL',
    roi: '+500% Engagement',
    colSpan: 'md:col-span-5 row-span-1',
    bgGradient: 'from-emerald-100 via-teal-100 to-cyan-200'
  },
  {
    client: 'FinServe Plus',
    campaign: 'Content Strategy',
    category: 'CONTENT',
    roi: '+150% Traffic',
    colSpan: 'md:col-span-4 row-span-1',
    bgGradient: 'from-blue-100 via-sky-100 to-indigo-200'
  },
  {
    client: 'Urban Living',
    campaign: 'Social Overhaul',
    category: 'SOCIAL',
    roi: '+2M Views',
    colSpan: 'md:col-span-4 row-span-1',
    bgGradient: 'from-amber-100 via-yellow-100 to-orange-200'
  },
  {
    client: 'Global Logistics',
    campaign: 'Search Domination',
    category: 'SEO',
    roi: '#1 Rankings',
    colSpan: 'md:col-span-4 row-span-1',
    bgGradient: 'from-slate-200 via-gray-200 to-zinc-300'
  }
]
</script>
