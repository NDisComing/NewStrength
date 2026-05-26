<template>
  <main class="bg-white text-black min-h-screen">
    <HeroSection />
    
    <div class="flex flex-col space-y-12">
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
</template>

<script setup>
import HeroSection from '~/components/hero/HeroSection.vue'
import ServiceGrid from '~/components/services/ServiceGrid.vue'
import PortfolioGrid from '~/components/portfolio/PortfolioGrid.vue'
import WhatsAppForm from '~/components/form/WhatsAppForm.vue'
</script>
