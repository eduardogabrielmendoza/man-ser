import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

export default defineNuxtConfig({
  compatibilityDate: '2026-08-28',
  devtools: { enabled: true },
  experimental: {
    viewTransition: true,
  },
  css: [
    'lenis/dist/lenis.css',
    '@fontsource-variable/manrope/index.css',
    '~/assets/css/main.css',
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      meta: [
        { name: 'theme-color', content: '#101214' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/inicio/logo2.png' },
      ],
    },
  },
  nitro: {
    publicAssets: [
      { baseURL: '/images', dir: resolve('./images'), maxAge: 31536000 },
    ],
  },
  runtimeConfig: {
    smtpHost: '',
    smtpPort: 587,
    smtpUser: '',
    smtpPass: '',
    mailTo: 'man-ser@man-ser.com.ar',
    public: {
      siteUrl: 'http://localhost:3000',
    },
  },
  typescript: {
    strict: true,
  },
})
