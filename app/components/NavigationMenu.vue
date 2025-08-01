<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

// 認証状態
const user = useSupabaseUser()
const supabase = useSupabaseClient()

// ユーザー進捗データ（仮）
const userProgress = ref({
  caught: 45,
  total: 151,
  percentage: 29.8
})

// ログアウト処理
const handleLogout = async () => {
  try {
    await supabase.auth.signOut()
    await navigateTo('/auth/login')
  } catch (error) {
    console.error('ログアウトエラー:', error)
  }
}

// メニューアイテム
const items = computed<NavigationMenuItem[][]>(() => [
  [
    {
      label: 'ポケモン図鑑',
      type: 'label'
    },
    {
      label: '図鑑',
      icon: 'i-lucide-book-open',
      to: '/',
      description: '全てのポケモンを確認'
    },
    {
      label: 'マイコレクション',
      icon: 'i-lucide-star',
      to: '/collection',
      description: '捕獲したポケモン一覧'
    },
    {
      label: '進捗',
      icon: 'i-lucide-trending-up',
      to: '/progress',
      description: '図鑑完成度の確認',
      badge: `${userProgress.value.percentage}%`
    }
  ],
  [
    {
      label: '世代別',
      type: 'label'
    },
    {
      label: '第1世代',
      icon: 'i-lucide-circle',
      to: '/generation/1',
      description: 'カントー地方のポケモン'
    },
    {
      label: '第2世代',
      icon: 'i-lucide-circle',
      to: '/generation/2',
      description: 'ジョウト地方のポケモン'
    },
    {
      label: '第3世代',
      icon: 'i-lucide-circle',
      to: '/generation/3',
      description: 'ホウエン地方のポケモン'
    },
    {
      label: '第4世代',
      icon: 'i-lucide-circle',
      to: '/generation/4',
      description: 'シンオウ地方のポケモン'
    },
    {
      label: '第5世代',
      icon: 'i-lucide-circle',
      to: '/generation/5',
      description: 'イッシュ地方のポケモン'
    }
  ],
  [
    {
      label: user.value?.user_metadata?.full_name || user.value?.email || 'ユーザー',
      type: 'label'
    },
    {
      label: 'プロフィール',
      icon: 'i-lucide-user',
      to: '/profile',
      description: 'プロフィール設定'
    },
    {
      label: '設定',
      icon: 'i-lucide-settings',
      to: '/settings',
      description: 'アプリケーション設定'
    },
    {
      label: 'ログアウト',
      icon: 'i-lucide-log-out',
      click: handleLogout,
      description: 'アカウントからログアウト'
    }
  ]
])
</script>

<template>
  <div class="h-full flex flex-col">
    <!-- ユーザー情報ヘッダー -->
    <div class="p-4 border-b border-gray-200 dark:border-gray-700">
      <div class="flex items-center space-x-3">
        <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
          <span class="text-white font-semibold text-sm">
            {{ (user?.user_metadata?.full_name || user?.email || 'U').charAt(0).toUpperCase() }}
          </span>
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
            {{ user?.user_metadata?.full_name || 'ユーザー' }}
          </p>
          <p class="text-xs text-gray-500 dark:text-gray-400 truncate">
            {{ userProgress.caught }}/{{ userProgress.total }} 匹捕獲
          </p>
        </div>
      </div>
    </div>

    <!-- ナビゲーションメニュー -->
    <div class="flex-1 overflow-y-auto">
      <UNavigationMenu 
        orientation="vertical" 
        :items="items" 
        class="data-[orientation=vertical]:w-full p-2"
      />
    </div>
  </div>
</template>
