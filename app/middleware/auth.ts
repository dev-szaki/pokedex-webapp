// 認証が必要なページを保護するミドルウェア
export default defineNuxtRouteMiddleware(() => {
  const user = useSupabaseUser()

  // ユーザーが認証されていない場合はログインページへリダイレクト
  if (!user.value) {
    return navigateTo('/auth/login')
  }
})