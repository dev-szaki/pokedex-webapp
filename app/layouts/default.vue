<script setup lang="ts">
const isDesktop = ref(true)

onMounted(() => {
  const updateScreenSize = () => {
    isDesktop.value = window.innerWidth >= 768
  }
  
  updateScreenSize()
  window.addEventListener('resize', updateScreenSize)
  
  onUnmounted(() => {
    window.removeEventListener('resize', updateScreenSize)
  })
})
</script>

<template>
  <div class="min-h-screen">
    <!-- デスクトップレイアウト -->
    <div v-if="isDesktop" class="flex">
      <!-- 固定サイドバー -->
      <aside class="fixed left-0 top-0 h-screen w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-y-auto">
        <NavigationMenu />
      </aside>
      
      <!-- メインコンテンツエリア -->
      <main class="flex-1 ml-64 p-6">
        <slot />
      </main>
    </div>

    <!-- モバイルレイアウト -->
    <div v-else class="flex flex-col">
      <!-- モバイルヘッダー -->
      <header class="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4">
        <div class="flex items-center justify-between">
          <h1 class="text-lg font-semibold">ポケモン図鑑</h1>
          <!-- ハンバーガーメニューボタン（今後実装予定） -->
          <button class="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>
      
      <!-- モバイルメインコンテンツ -->
      <main class="flex-1 p-4">
        <slot />
      </main>
    </div>
  </div>
</template>