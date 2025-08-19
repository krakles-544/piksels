// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/content',
    '@nuxt/image',
    '@nuxtjs/tailwindcss'
  ],

  runtimeConfig: {
    public: {
      contactNumber: '+254112482493'
    }
  },

  app: {
    head: {
      title: 'Piksels | Premium Mirrors',
      meta: [
        { name: 'description', content: 'Discover stylish, high-quality mirrors for your home and office. Browse wall mirrors, floor mirrors, vanity mirrors, and more.' },
        { name: 'keywords', content: 'mirrors, wall mirrors, floor mirrors, vanity mirrors, decorative mirrors, buy mirrors online' },
        { name: 'author', content: 'Piksels' },
        { property: 'og:title', content: 'Piksels | Premium Mirrors' },
        { property: 'og:description', content: 'Shop premium mirrors at Piksels. Modern, decorative, and functional designs to fit every space.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://piksels.com' }, // swap with your real domain
        { property: 'og:image', content: '/og-image.jpg' } // provide a preview image later
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/@mdi/font/css/materialdesignicons.min.css' }
      ]
    }
  }
})
