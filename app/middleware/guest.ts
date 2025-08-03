// ログイン済みユーザーを認証ページから保護するミドルウェア
export default defineNuxtRouteMiddleware(async () => {
  const nuxtApp = useNuxtApp()
  
  // サーバーサイドでは認証チェックをスキップ
  if (nuxtApp.ssrContext) {
    return
  }

  const supabase = useSupabaseClient()
  
  try {
    // セッション状態を確認
    const { data: { session }, error } = await supabase.auth.getSession()
    
    if (error) {
      console.error('Guest middleware - session check error:', error)
      return // エラーの場合はそのまま認証ページを表示
    }
    
    if (session && session.user) {
      console.log('Guest middleware - user already authenticated, redirecting to home')
      return navigateTo('/')
    }
    
    console.log('Guest middleware - no session, allowing access to auth page')
    
  } catch (error) {
    console.error('Guest middleware - unexpected error:', error)
    return // エラーの場合はそのまま認証ページを表示
  }
})