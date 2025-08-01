<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps({
  error: {
    type: Object as () => NuxtError,
    default: () => ({ statusCode: 500, message: 'エラーが発生しました' })
  }
})
</script>

<template>
  <NuxtExample>
    <div class="relative font-sans">
      <div class="container max-w-200 mx-auto py-10 px-4">
        <div class="w-full">
          <code>{{ error?.statusCode}} {{ error?.message }}</code>
        </div>
        <ULink to="/" active-class="font-bold" inactive-class="text-muted">Go back home</ULink>
      </div>
    </div>
  </NuxtExample>
</template>
