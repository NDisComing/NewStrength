// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss'
  ],
  css: ['~/assets/css/tailwind.css'],
  // Removed experimental appManifest and vite fix-app-manifest plugins as they cause import errors
  compatibilityDate: '2024-07-04'
})
