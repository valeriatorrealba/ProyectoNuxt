// nuxt.config.js

export default defineNuxtConfig({
  compatibilityDate: '2025-10-18', 
  devtools: { enabled: true },
  modules: [
      '@bootstrap-vue-next/nuxt' 
  ],
  css: [
      'bootstrap/dist/css/bootstrap.min.css',
      'bootstrap-icons/font/bootstrap-icons.css'
  ],
})