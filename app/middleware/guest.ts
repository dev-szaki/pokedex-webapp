// ログイン済みユーザーを認証ページから保護するミドルウェア
export default defineNuxtRouteMiddleware(() => {
  const user = useSupabaseUser()

  // ユーザーが既にログインしている場合はホームページへリダイレクト
  if (user.value) {
    return navigateTo('/')
  }
})