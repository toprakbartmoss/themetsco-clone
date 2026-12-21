// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', '@nuxt/eslint'],

  css: [
    '@fontsource/space-grotesk/400.css',
    '@fontsource/space-grotesk/500.css',
    '@fontsource/space-grotesk/600.css',
    '@fontsource/space-grotesk/700.css',
    '~/assets/css/tokens.css',
    '~/assets/css/base.css',
  ],

  // <AtomsBaseButton> yerine <BaseButton>
  components: [{ path: '~/components', pathPrefix: false }],

  typescript: { strict: true, typeCheck: false },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | THEMETSCO',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  runtimeConfig: {
    // sunucu tarafı (SSR) istekleri için
    apiBaseServer: process.env.NUXT_API_BASE_SERVER || 'http://localhost:3001/api',
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001/api',
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseStorageBucket: '',
      firebaseMessagingSenderId: '',
      firebaseAppId: '',
      firebaseUseEmulator: '',
    },
  },

  // Render stratejisi: README'deki tabloyla birebir aynı olmalı
  routeRules: {
    // SSR — SEO gerekir, içerik sık değişir
    '/': { ssr: true },
    '/koleksiyon/**': { ssr: true },
    '/seri': { ssr: true },
    '/seri/**': { ssr: true },
    '/urun/**': { ssr: true },
    '/arama': { ssr: true },
    '/yeni-gelenler': { ssr: true },
    '/kampanyalar': { ssr: true },
    '/kampanya/**': { ssr: true },
    // SSG — build sırasında HTML üretilir
    '/bilgi/**': { prerender: true },
    '/iletisim': { prerender: true },
    '/rehber': { prerender: true },
    '/rehber/**': { prerender: true },
    // CSR — kullanıcıya özel, SEO gerekmez
    '/sepet': { ssr: false },
    '/odeme/**': { ssr: false },
    '/siparis-onay/**': { ssr: false },
    '/hesabim': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/giris': { ssr: false },
    '/uye-ol': { ssr: false },
    '/sifremi-unuttum': { ssr: false },
  },

  nitro: {
    prerender: { crawlLinks: true, routes: ['/bilgi/sss', '/iletisim', '/rehber'] },
  },
})
