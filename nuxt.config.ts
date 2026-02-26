import { defineNuxtConfig } from 'nuxt/config';

export default defineNuxtConfig({
  devtools: { enabled: true },
  compatibilityDate: '2026-02-25',
  typescript: {
    strict: true,
    typeCheck: true
  },
  modules: [
    '@nuxtjs/tailwindcss',
    'shadcn-nuxt'
  ],
  css: ['~/assets/css/tailwind.css', 'leaflet/dist/leaflet.css'],
  tailwindcss: {
    viewer: false
  },
  shadcn: {
    /**
     * Directory where shadcn-vue components will be generated.
     * You can change this later if you run the shadcn CLI.
     */
    componentDir: './components/shadcn'
  },
  app: {
    head: {
      title: 'Laundry Portal',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  }
});
