// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/supabase'],

  supabase: {
    // Redirect to login page if not authenticated
    redirect: false, // จัดการ redirect เองใน middleware
    redirectOptions: {
      login: '/auth/login',
      callback: '/auth/confirm',
      exclude: ['/invite/*'] // หน้า invite ไม่ต้อง auth
    }
  },

  app: {
    head: {
      title: 'PoolVilla Vibes 🏖️ - Party & Trip Planner',
      meta: [
        { name: 'description', content: 'เว็บแอปวางแผนทริปเที่ยวพูลวิลล่า โหวตที่พักยอดนิยม และหารค่าใช้จ่ายกับเพื่อน ๆ' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap' }
      ]
    }
  }
})