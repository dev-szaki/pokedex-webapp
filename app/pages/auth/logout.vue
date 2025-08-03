<script setup lang="ts">
// ページメタデータ
definePageMeta({
  layout: false
})

// 認証状態
const supabase = useSupabaseClient()
const loading = ref(true)
const error = ref<string | undefined>(undefined)

// ログアウト処理を実行
onMounted(async () => {
  try {
    const { error: logoutError } = await supabase.auth.signOut()
    
    if (logoutError) {
      throw logoutError
    }
    
    // 少し待ってからログインページにリダイレクト
    setTimeout(() => {
      navigateTo('/auth/login')
    }, 1500)
  } catch (err: unknown) {
    console.error('ログアウトエラー:', err)
    
    let errorMessage = 'ログアウト中にエラーが発生しました'
    
    if (err && typeof err === 'object') {
      if ('message' in err && typeof err.message === 'string') {
        errorMessage = err.message
      } else if ('error_description' in err && typeof err.error_description === 'string') {
        errorMessage = err.error_description
      }
    }
    
    error.value = errorMessage
    loading.value = false
    
    // エラーが発生してもログインページにリダイレクト
    setTimeout(() => {
      navigateTo('/auth/login')
    }, 3000)
  }
})

// メタデータ設定
useSeoMeta({
  title: 'ログアウト中 - ポケモン図鑑',
  description: 'ログアウト処理を行っています'
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
    <div class="text-center max-w-md mx-auto p-6">
      <!-- ローディング表示 -->
      <div v-if="loading && !error" class="space-y-4">
        <div class="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-white"/>
        </div>
        <h1 class="text-xl font-semibold text-gray-900 dark:text-white">
          ログアウト中...
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          しばらくお待ちください
        </p>
      </div>

      <!-- エラー表示 -->
      <div v-else-if="error" class="space-y-4">
        <div class="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full mx-auto mb-4 flex items-center justify-center">
          <svg class="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"/>
          </svg>
        </div>
        <h1 class="text-xl font-semibold text-red-600 dark:text-red-400">
          ログアウトエラー
        </h1>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          {{ error }}
        </p>
        <p class="text-sm text-gray-500 dark:text-gray-400">
          自動的にログインページにリダイレクトします...
        </p>
      </div>

      <!-- 成功表示 -->
      <div v-else class="space-y-4">
        <div class="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full mx-auto mb-4 flex items-center justify-center">
          <svg class="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        <h1 class="text-xl font-semibold text-green-600 dark:text-green-400">
          ログアウト完了
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          ご利用ありがとうございました
        </p>
        <p class="text-sm text-gray-500 dark:text-gray-400">
          ログインページにリダイレクトします...
        </p>
      </div>
    </div>
  </div>
</template>