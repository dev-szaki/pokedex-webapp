import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { mockNuxtImport } from '@nuxt/test-utils/utils'
import NavigationMenu from '~/components/NavigationMenu.vue'

// Supabaseモック
mockNuxtImport('useSupabaseUser', () => {
  return () => ({
    value: {
      email: 'test@example.com',
      user_metadata: {
        full_name: 'テストユーザー'
      }
    }
  })
})

mockNuxtImport('useSupabaseClient', () => {
  return () => ({
    auth: {
      signOut: vi.fn().mockResolvedValue({ error: undefined })
    }
  })
})

describe('NavigationMenu', () => {
  it('ユーザー情報が正しく表示される', () => {
    const wrapper = mount(NavigationMenu)
    
    expect(wrapper.text()).toContain('テストユーザー')
    expect(wrapper.text()).toContain('45/151 匹捕獲')
  })

  it('メニューアイテムが表示される', () => {
    const wrapper = mount(NavigationMenu)
    
    expect(wrapper.text()).toContain('図鑑')
    expect(wrapper.text()).toContain('マイコレクション')
    expect(wrapper.text()).toContain('進捗')
    expect(wrapper.text()).toContain('第1世代')
    expect(wrapper.text()).toContain('ログアウト')
  })
})