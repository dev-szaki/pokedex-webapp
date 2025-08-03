<script setup lang="ts">
// 認証状態の全体管理
const supabase = useSupabaseClient()

// 認証状態の変更を監視
onMounted(() => {
  // クライアントサイドでのみ監視
  if (typeof window !== 'undefined') {
    supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('App.vue - auth state change:', event, !!session)
      
      if (event === 'SIGNED_OUT') {
        // ログアウト時は強制的にログインページへ
        console.log('App.vue - user signed out, redirecting to login')
        await navigateTo('/auth/login')
      }
      
      if (event === 'TOKEN_REFRESHED' && !session) {
        // トークンリフレッシュ失敗時
        console.log('App.vue - token refresh failed, redirecting to login')
        await navigateTo('/auth/login')
      }
      
      if (event === 'SIGNED_IN' && session) {
        console.log('App.vue - user signed in successfully')
      }
    })
  }
})
</script>

<template>
  <UApp>
    <NuxtLayout >
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
