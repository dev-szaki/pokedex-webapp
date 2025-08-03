<script setup lang="ts">
// ページメタデータ
definePageMeta({
  layout: false
})

// 認証状態
const user = useSupabaseUser()
const supabase = useSupabaseClient()

// コンポーネント状態
const loading = ref(true)
const confirmed = ref(false)
const error = ref<string | undefined>(undefined)
const countdown = ref(5)

// 確認処理
onMounted(async () => {
  try {
    // URLからパラメータを取得
    const { searchParams } = new URL(window.location.href)
    const verified = searchParams.get('verified')
    const token = searchParams.get('token')
    const type = searchParams.get('type')
    const errorParam = searchParams.get('error')

    // エラーがある場合
    if (errorParam) {
      error.value = decodeURIComponent(errorParam)
      return
    }

    // callback経由で来た場合（Supabaseで既に検証済み）
    if (verified === 'true') {
      confirmed.value = true
    }
    // 直接トークンが渡された場合（手動検証）
    else if (token && type) {      
      // メール確認トークンを検証
      const { error: verifyError } = await supabase.auth.verifyOtp({
        token_hash: token,
        type: type as 'signup' | 'recovery' | 'email_change'
      })

      console.log('verifyOtp result - error:', verifyError)

      if (verifyError) {
        throw verifyError
      }

      confirmed.value = true
    } else {
      // 既にログイン済みかチェック
      if (user.value) {
        confirmed.value = true
      } else {
        throw new Error('確認トークンが見つかりませんでした')
      }
    }
  } catch (err: unknown) {
    console.error('アカウント確認エラー:', err)
    
    let errorMessage = 'アカウント確認中にエラーが発生しました'
    
    if (err && typeof err === 'object') {
      if ('message' in err && typeof err.message === 'string') {
        errorMessage = err.message
      } else if ('error_description' in err && typeof err.error_description === 'string') {
        errorMessage = err.error_description
      }
    }
    
    error.value = errorMessage
  } finally {
    loading.value = false
  }
})

// 確認成功時のカウントダウン
watch(confirmed, (isConfirmed) => {
  if (isConfirmed) {
    const timer = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(timer)
        // ユーザーがログイン済みの場合はホームに、そうでなければログインページに
        navigateTo(user.value ? '/' : '/auth/login')
      }
    }, 1000)
    
    onUnmounted(() => {
      clearInterval(timer)
    })
  }
})

// メタデータ設定
useSeoMeta({
  title: 'アカウント確認 - ポケモン図鑑',
  description: 'アカウントの確認を行っています'
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
    <div class="max-w-md w-full text-center">
      <!-- ローディング表示 -->
      <div v-if="loading" class="space-y-4">
        <div class="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-white"/>
        </div>
        <h1 class="text-xl font-semibold text-gray-900 dark:text-white">
          アカウント確認中...
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          確認処理を行っています
        </p>
      </div>

      <!-- 確認成功表示 -->
      <div v-else-if="confirmed && !error" class="space-y-6">
        <div class="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full mx-auto mb-6 flex items-center justify-center">
          <svg class="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>
        </div>
        
        <div class="space-y-4">
          <h1 class="text-2xl font-bold text-green-600 dark:text-green-400">
            アカウント確認完了！
          </h1>
          <p class="text-gray-600 dark:text-gray-400">
            メールアドレスの確認が完了しました。<br>
            ポケモン図鑑をお楽しみください！
          </p>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">
            {{ countdown }}秒後に自動的にリダイレクトします
          </p>
          <div class="space-y-3">
            <UButton 
              v-if="user" 
              block 
              @click="navigateTo('/')"
            >
              図鑑を見る
            </UButton>
            <UButton 
              v-else 
              block 
              @click="navigateTo('/auth/login')"
            >
              ログインする
            </UButton>
          </div>
        </div>
      </div>

      <!-- エラー表示 -->
      <div v-else class="space-y-6">
        <div class="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full mx-auto mb-6 flex items-center justify-center">
          <svg class="w-10 h-10 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"/>
          </svg>
        </div>
        
        <div class="space-y-4">
          <h1 class="text-2xl font-bold text-red-600 dark:text-red-400">
            確認に失敗しました
          </h1>
          <p class="text-gray-600 dark:text-gray-400">
            {{ error }}
          </p>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div class="space-y-3">
            <UButton 
              variant="outline" 
              block 
              @click="navigateTo('/auth/signup')"
            >
              新規登録に戻る
            </UButton>
            <UButton 
              variant="ghost" 
              block 
              @click="navigateTo('/auth/login')"
            >
              ログインページへ
            </UButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>