<template>
  <div class="relative w-full bg-neutral-950">
    <!-- Main Content Layer -->
    <main class="relative z-10 bg-white text-black min-h-screen rounded-b-[2rem] md:rounded-b-[3rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden">
      <HeroSection />
      
      <div class="flex flex-col">
        <section id="services">
          <ServiceGrid />
        </section>

        <section id="portfolio">
          <PortfolioGrid />
        </section>

        <section id="contact">
          <WhatsAppForm />
        </section>
      </div>
    </main>

    <!-- Hover Footer Reveal Wrapper (uses clip-path trick to keep fixed element bounded) -->
    <div class="relative z-0 h-[800px] md:h-[550px] w-full" style="clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);">
      <div class="fixed bottom-0 left-0 w-full h-[800px] md:h-[550px] bg-neutral-950">
        <HoverFooter />
      </div>
    </div>
  </div>
</template>

<script setup>
import HeroSection from '~/components/hero/HeroSection.vue'
import ServiceGrid from '~/components/services/ServiceGrid.vue'
import PortfolioGrid from '~/components/portfolio/PortfolioGrid.vue'
import WhatsAppForm from '~/components/form/WhatsAppForm.vue'
import HoverFooter from '~/components/layout/HoverFooter.vue'
</script>
