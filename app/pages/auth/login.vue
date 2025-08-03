<script setup lang="ts">
// ページメタデータ
definePageMeta({
  layout: false,
  middleware: 'guest'
})

// 認証状態
const user = useSupabaseUser()
const supabase = useSupabaseClient()

// フォーム状態（Composition API）
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref<string | undefined>(undefined)

// ログイン済みの場合はリダイレクト
watch(user, (newUser) => {
  if (newUser) {
    navigateTo('/')
  }
}, { immediate: true })

// ログイン処理
const handleLogin = async () => {
  loading.value = true
  error.value = undefined

  try {
    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value
    })

    if (loginError) {
      throw loginError
    }

    // ログイン成功時は自動でリダイレクトされる
  } catch (err: unknown) {
    // Supabaseエラーの安全な処理
    let errorMessage = 'ログインに失敗しました'
    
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
}

// Googleログイン
const _handleGoogleLogin = async () => {
  loading.value = true
  error.value = undefined

  try {
    const { error: loginError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${import.meta.client ? window.location.origin : 'http://localhost:3001'}/auth/callback`
      }
    })

    if (loginError) {
      throw loginError
    }
  } catch (err: unknown) {
    // Supabaseエラーの安全な処理
    let errorMessage = 'Googleログインに失敗しました'
    
    if (err && typeof err === 'object') {
      if ('message' in err && typeof err.message === 'string') {
        errorMessage = err.message
      } else if ('error_description' in err && typeof err.error_description === 'string') {
        errorMessage = err.error_description
      }
    }
    
    error.value = errorMessage
    loading.value = false
  }
}

// メタデータ設定
useSeoMeta({
  title: 'ログイン - ポケモン図鑑',
  description: 'ポケモン図鑑にログインして、捕獲状況を管理しましょう'
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
    <div class="max-w-md w-full">
      <!-- ロゴエリア -->
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
          <span class="text-white text-2xl font-bold">図</span>
        </div>
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          ポケモン図鑑
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          ログインして図鑑を管理しましょう
        </p>
      </div>

      <!-- ログインフォーム -->
      <UCard class="shadow-lg">
        <template #header>
          <h2 class="text-xl font-semibold text-center">ログイン</h2>
        </template>

        <form class="space-y-4" @submit.prevent="handleLogin">
          <!-- エラー表示 -->
          <div v-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
            <p class="text-red-600 dark:text-red-400 text-sm">{{ error }}</p>
          </div>

          <!-- メールアドレス -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              メールアドレス
            </label>
            <UInput
              v-model="email"
              type="email"
              placeholder="your@email.com"
              required
              :disabled="loading"
              class="w-full"
            />
          </div>

          <!-- パスワード -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              パスワード
            </label>
            <UInput
              v-model="password"
              type="password"
              placeholder="パスワードを入力"
              required
              :disabled="loading"
              class="w-full"
            />
          </div>

          <!-- ログインボタン -->
          <UButton
            type="submit"
            block
            :loading="loading"
            :disabled="!email || !password"
          >
            ログイン
          </UButton>
        </form>

        <!-- 区切り線 -->
        <!-- <div class="relative my-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-300 dark:border-gray-600"/>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white dark:bg-gray-800 text-gray-500">または</span>
          </div>
        </div> -->

        <!-- Googleログイン -->
        <!-- <UButton
          variant="outline"
          block
          :loading="loading"
          icon="i-logos-google-icon"
          @click="handleGoogleLogin"
        >
          Googleでログイン
        </UButton> -->

        <!-- サインアップリンク -->
        <div class="text-center mt-6">
          <p class="text-sm text-gray-600 dark:text-gray-400">
            アカウントをお持ちでない方は
            <NuxtLink to="/auth/signup" class="text-blue-600 hover:text-blue-500 font-medium">
              サインアップ
            </NuxtLink>
          </p>
        </div>
      </UCard>
    </div>
  </div>
</template>