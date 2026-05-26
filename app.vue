<template>
  <div class="bg-white text-black min-h-screen font-sans relative">
    <NavBar />
    <ThreeStarOverlay />
    <NuxtPage />
  </div>
</template>

<script setup>
import NavBar from '~/components/layout/NavBar.vue'
import ThreeStarOverlay from '~/components/hero/ThreeStarOverlay.vue'

useSeoMeta({
  title: 'NewStrength Media Malaysia | Top Digital Marketing Agency',
  description: 'Elevate your brand with NewStrength Media Malaysia. We specialize in high-performance digital marketing, social media strategies, and ROI-driven campaigns. Free consultation available.',
  ogTitle: 'NewStrength Media Malaysia',
  ogDescription: 'Elevate your brand with high-performance digital marketing and ROI-driven campaigns.',
  ogImage: '/og-image.jpg',
  ogUrl: 'https://newstrength.media',
  twitterTitle: 'NewStrength Media Malaysia',
  twitterDescription: 'Elevate your brand with high-performance digital marketing.',
  twitterCard: 'summary_large_image',
})
</script>
