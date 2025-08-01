<script setup lang="ts">
// ページメタデータ
definePageMeta({
  layout: false
})

// 認証処理
const supabase = useSupabaseClient()

// 認証コードを処理してトークンを交換
onMounted(async () => {
  try {
    // URLからコードとセッション情報を取得
    const { searchParams } = new URL(window.location.href)
    const code = searchParams.get('code')

    if (code) {
      // 認証コードをセッションに交換
      const { error } = await supabase.auth.exchangeCodeForSession(code)
      
      if (error) {
        console.error('認証エラー:', error)
        throw error
      }
    }

    // ホームページにリダイレクト
    await navigateTo('/')
  } catch (error) {
    console.error('認証処理中にエラーが発生しました:', error)
    // エラーがあってもログインページにリダイレクト
    await navigateTo('/auth/login')
  }
})

// メタデータ設定
useSeoMeta({
  title: '認証処理中 - ポケモン図鑑',
  description: '認証処理を行っています'
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
    <div class="text-center">
      <div class="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-white"/>
      </div>
      <h1 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        認証処理中...
      </h1>
      <p class="text-gray-600 dark:text-gray-400">
        しばらくお待ちください
      </p>
    </div>
  </div>
</template>