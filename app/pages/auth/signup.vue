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
const confirmPassword = ref('')
const fullName = ref('')
const loading = ref(false)
const error = ref<string | undefined>(undefined)
const success = ref(false)

// ログイン済みの場合はリダイレクト
watch(user, (newUser) => {
  if (newUser) {
    navigateTo('/')
  }
}, { immediate: true })

// バリデーション
const isValid = computed(() => {
  return email.value && 
         password.value && 
         confirmPassword.value && 
         password.value === confirmPassword.value &&
         password.value.length >= 6
})

// サインアップ処理
const handleSignup = async () => {
  if (!isValid.value) {
    error.value = 'すべてのフィールドを正しく入力してください'
    return
  }

  loading.value = true
  error.value = undefined

  try {
    const { error: signupError } = await supabase.auth.signUp({
      email: email.value,
      password: password.value,
      options: {
        data: {
          full_name: fullName.value
        }
      }
    })

    if (signupError) {
      throw signupError
    }

    success.value = true
  } catch (err: unknown) {
    // Supabaseエラーの安全な処理
    let errorMessage = 'サインアップに失敗しました'
    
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

// Googleサインアップ
const _handleGoogleSignup = async () => {
  loading.value = true
  error.value = undefined

  try {
    const { error: signupError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${import.meta.client ? window.location.origin : 'http://localhost:3001'}/auth/callback`
      }
    })

    if (signupError) {
      throw signupError
    }
  } catch (err: unknown) {
    // Supabaseエラーの安全な処理
    let errorMessage = 'Googleサインアップに失敗しました'
    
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
  title: 'サインアップ - ポケモン図鑑',
  description: 'ポケモン図鑑のアカウントを作成して、捕獲状況を管理しましょう'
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
          アカウントを作成して図鑑を始めましょう
        </p>
      </div>

      <!-- サインアップフォーム -->
      <UCard class="shadow-lg">
        <template #header>
          <h2 class="text-xl font-semibold text-center">アカウント作成</h2>
        </template>

        <!-- 成功メッセージ -->
        <div v-if="success" class="text-center py-6">
          <div class="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full mx-auto mb-4 flex items-center justify-center">
            <UIcon name="i-heroicons-check" class="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 class="text-lg font-semibold text-green-600 dark:text-green-400 mb-2">
            登録完了！
          </h3>
          <p class="text-gray-600 dark:text-gray-400 mb-4">
            確認メールを送信しました。<br>
            メール内のリンクをクリックしてアカウントを有効化してください。
          </p>
          <UButton variant="outline" @click="navigateTo('/auth/login')">
            ログインページへ
          </UButton>
        </div>

        <form v-else class="space-y-4" @submit.prevent="handleSignup">
          <!-- エラー表示 -->
          <div v-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
            <p class="text-red-600 dark:text-red-400 text-sm">{{ error }}</p>
          </div>

          <!-- 名前 -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              お名前
            </label>
            <UInput
              v-model="fullName"
              type="text"
              placeholder="山田太郎"
              required
              :disabled="loading"
              class="w-full"
            />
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
              placeholder="6文字以上のパスワード"
              required
              :disabled="loading"
              class="w-full"
            />
          </div>

          <!-- パスワード確認 -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              パスワード確認
            </label>
            <UInput
              v-model="confirmPassword"
              type="password"
              placeholder="パスワードを再入力"
              required
              :disabled="loading"
              class="w-full"
            />
            <p
v-if="confirmPassword && password !== confirmPassword" 
               class="text-red-500 text-xs mt-1">
              パスワードが一致しません
            </p>
          </div>

          <!-- サインアップボタン -->
          <UButton
            type="submit"
            block
            :loading="loading"
            :disabled="!isValid"
          >
            アカウント作成
          </UButton>
        </form>

        <!-- OAuth（成功メッセージ表示時は非表示） -->
        <div v-if="!success">
          <!-- 区切り線 -->
          <!-- <div class="relative my-6">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-300 dark:border-gray-600"/>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white dark:bg-gray-800 text-gray-500">または</span>
            </div>
          </div> -->

          <!-- Googleサインアップ -->
          <!-- <UButton
            variant="outline"
            block
            :loading="loading"
            icon="i-logos-google-icon"
            @click="handleGoogleSignup"
          >
            Googleで登録
          </UButton> -->

          <!-- ログインリンク -->
          <div class="text-center mt-6">
            <p class="text-sm text-gray-600 dark:text-gray-400">
              既にアカウントをお持ちの方は
              <NuxtLink to="/auth/login" class="text-blue-600 hover:text-blue-500 font-medium">
                ログイン
              </NuxtLink>
            </p>
          </div>
        </div>
      </UCard>
    </div>
  </div>
</template>