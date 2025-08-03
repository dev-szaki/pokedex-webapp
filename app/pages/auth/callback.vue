<script setup lang="ts">
// ページメタデータ
definePageMeta({
  layout: false
})

// 認証処理
const supabase = useSupabaseClient()

// 認証状態管理
const authStatus = ref<'processing' | 'success' | 'error'>('processing')
const statusMessage = ref('認証処理中...')
const statusDetail = ref('しばらくお待ちください')

// 認証コードを処理してトークンを交換
onMounted(async () => {
  try {
    // URLからパラメータを取得
    const { searchParams } = new URL(window.location.href)
    const code = searchParams.get('code')
    const token = searchParams.get('token')
    const type = searchParams.get('type')

    console.log('Callback parameters:', { code, token, type })
    console.log('Current URL:', window.location.href)
    
    // サーバーサイドでは基本処理をスキップ
    if (typeof window === 'undefined') {
      console.log('Callback - server side, redirecting to login')
      await navigateTo('/auth/login')
      return
    }

    // Supabaseの認証コードがある場合は最優先で処理
    if (code) {
      console.log('Processing Supabase auth code from email verification or OAuth')
      
      // 認証コードをセッションに交換
      const { data, error } = await supabase.auth.exchangeCodeForSession(code)
      
      if (error) {
        console.error('認証コード交換エラー:', error)
        console.error('Error details:', JSON.stringify(error, null, 2))
        
        // エラーがあっても実際のセッション状態を確認
        const { data: { session: currentSession } } = await supabase.auth.getSession()
        
        if (currentSession && currentSession.user) {
          console.log('エラーが出たがセッションは有効、認証成功として処理')
          data.session = currentSession
        } else {
          throw error
        }
      }
      
      console.log('Auth session data:', data)
      
      // 認証成功を表示
      authStatus.value = 'success'
      statusMessage.value = '認証が完了しました！'
      statusDetail.value = 'ポケモン図鑑へ移動します...'
      
      // 認証状態の更新を待つ
      await nextTick()
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // ホームページにリダイレクト
      await navigateTo('/')
      return
    }

    // メール確認トークンが直接渡された場合（古いフロー）
    if (token && type) {
      console.log('Processing direct token verification (legacy flow)')
      await navigateTo(`/auth/confirm?token=${token}&type=${type}`)
      return
    }

    // パラメータがない場合は直接ホームへリダイレクト
    console.log('No authentication parameters found, redirecting to home')
    await navigateTo('/')
    
  } catch (error) {
    console.error('認証処理中にエラーが発生しました:', error)
    console.error('Error details:', JSON.stringify(error, null, 2))
    
    // 認証は成功している可能性があるため、セッション状態を確認
    try {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (session && session.user) {
        console.log('認証実際には成功していました、ホームページに遷移します')
        authStatus.value = 'success'
        statusMessage.value = '認証が完了しました！'
        statusDetail.value = 'ポケモン図鑑へ移動します...'
        
        await new Promise(resolve => setTimeout(resolve, 1000))
        await navigateTo('/')
        return
      }
    } catch (sessionCheckError) {
      console.error('セッション確認エラー:', sessionCheckError)
    }
    
    // 本当に認証に失敗している場合のみエラー表示
    authStatus.value = 'error'
    statusMessage.value = '認証に失敗しました'
    statusDetail.value = 'ログインページに移動します...'
    
    // エラー表示後にログインページにリダイレクト
    await new Promise(resolve => setTimeout(resolve, 2000))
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
      <!-- 認証状態に応じたアイコン表示 -->
      <div v-if="authStatus === 'processing'" class="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-white"/>
      </div>
      
      <div v-else-if="authStatus === 'success'" class="w-16 h-16 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
        </svg>
      </div>
      
      <div v-else-if="authStatus === 'error'" class="w-16 h-16 bg-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </div>

      <h1 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {{ statusMessage }}
      </h1>
      <p class="text-gray-600 dark:text-gray-400">
        {{ statusDetail }}
      </p>
    </div>
  </div>
</template>