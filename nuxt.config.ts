// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@nuxt/eslint', '@nuxtjs/supabase'],
  css: ['~/assets/css/main.css'],
  
  // SSR設定
  ssr: true,
  
  // レンダリング戦略
  nitro: {
    prerender: {
      routes: ['/'] // 静的プリレンダリング対象
    }
  },
  
  // Supabase設定
  supabase: {
    url: process.env.SUPABASE_URL,
    key: process.env.SUPABASE_ANON_KEY,
    redirectOptions: {
      login: '/auth/login',
      callback: '/auth/callback',
      exclude: ['/auth/*'] // 認証関連ページは除外
    },
    cookieOptions: {
      maxAge: 60 * 60 * 8, // 8 hours
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production'
    }
  },
  
  // API設定
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3001/api',
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY
    }
  },
  
  // SEO設定
  app: {
    head: {
      title: 'ポケモン図鑑',
      meta: [
        { name: 'description', content: 'ポケモン図鑑で全てのポケモンを確認し、捕獲状況を管理できます' },
        { property: 'og:title', content: 'ポケモン図鑑' },
        { property: 'og:description', content: 'ポケモン図鑑で全てのポケモンを確認し、捕獲状況を管理できます' },
        { property: 'og:type', content: 'website' }
      ]
    }
  }
})