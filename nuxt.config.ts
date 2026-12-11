// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: true,
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxt/fonts',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots'
  ],
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  fonts: {
    families: [
      { name: 'Anton', provider: 'google' },
      { name: 'Inter', provider: 'google' },
      { name: 'Bebas Neue', provider: 'google' }
    ]
  },
  runtimeConfig: {
    resendApiKey: process.env.RESEND_API_KEY || '',
    leadToEmail: process.env.LEAD_TO_EMAIL || '',
    public: {
      whatsappNumber: '234XXXXXXXXXX',
      whatsappDefaultMessage: 'Hi Eazy Fit, I want to swiftly get fit. Please share more details about your programs.',
      siteUrl: 'https://eazyfit.example'
    }
  },
  sitemap: { hostname: 'https://eazyfit.example' },
  robots: { sitemap: 'https://eazyfit.example/sitemap.xml' },
  image: { domains: ['images.unsplash.com'], format: ['webp'] },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'theme-color', content: '#0A0A0A' }, { name: 'viewport', content: 'width=device-width, initial-scale=1' }]
    }
  }
})
