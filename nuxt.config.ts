// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  css: [
    '@/assets/css/global.css',
    '@/assets/css/tailwind.css'
  ],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  app:{
    head: {
      meta: [
        {name: "charset", content: 'utf-8'}
      ],
      link:[
        {
          rel:"preconnect", 
          href:"https://fonts.googleapis.com"
        },
        {
          rel:"preconnect", 
          href:"https://fonts.gstatic.com", 
          crossorigin: 'anonymous'
        },
        {
          href:"https://fonts.googleapis.com/css2?family=Wix+Madefor+Display:wght@400..800&display=swap",
          rel:"stylesheet"
        }
      ]
    }
  }
})
