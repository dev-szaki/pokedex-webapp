// 認証が必要なページを保護するミドルウェア
export default defineNuxtRouteMiddleware(async () => {
  const nuxtApp = useNuxtApp()
  
  // サーバーサイドでは認証チェックをスキップ
  if (nuxtApp.ssrContext) {
    return
  }

  const supabase = useSupabaseClient()
  
  try {
    console.log('Auth middleware - checking authentication')
    
    // セッション状態を強制的にリフレッシュして最新状態を取得
    const { data: { session }, error } = await supabase.auth.refreshSession()
    
    if (error) {
      console.error('Auth middleware - session refresh error:', error)
      // セッションリフレッシュエラーの場合は強制ログアウト
      await supabase.auth.signOut({ scope: 'local' })
      return navigateTo('/auth/login')
    }
    
    if (!session || !session.user) {
      console.log('Auth middleware - no valid session after refresh, redirecting to login')
      // セッションがない場合は強制ログアウト
      await supabase.auth.signOut({ scope: 'local' })
      return navigateTo('/auth/login')
    }
    
    // ユーザーの存在確認（アカウント削除チェック）
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser()
      
      if (userError || !userData.user) {
        console.log('Auth middleware - user no longer exists, signing out')
        await supabase.auth.signOut({ scope: 'local' })
        return navigateTo('/auth/login')
      }
    } catch (userCheckError) {
      console.error('Auth middleware - user check failed:', userCheckError)
      await supabase.auth.signOut({ scope: 'local' })
      return navigateTo('/auth/login')
    }
    
    console.log('Auth middleware - valid session and user found, allowing access')
    
  } catch (error) {
    console.error('Auth middleware - unexpected error:', error)
    await supabase.auth.signOut({ scope: 'local' })
    return navigateTo('/auth/login')
  }
})