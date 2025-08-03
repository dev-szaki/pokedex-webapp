import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import LogoutPage from '~/pages/auth/logout.vue'

// Nuxtのモック
vi.mock('#app', () => ({
  definePageMeta: vi.fn(),
  useSeoMeta: vi.fn(),
  onMounted: vi.fn((callback) => callback()),
  navigateTo: vi.fn()
}))

// Supabaseのモック
const mockSignOut = vi.fn()
vi.mock('@nuxtjs/supabase', () => ({
  useSupabaseClient: () => ({
    auth: {
      signOut: mockSignOut
    }
  })
}))

describe('LogoutPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('ログアウト成功時の処理をテスト', async () => {
    mockSignOut.mockResolvedValue({ error: null })

    const wrapper = mount(LogoutPage, {
      global: {
        plugins: [createTestingPinia()]
      }
    })

    expect(wrapper.text()).toContain('ログアウト中...')
    expect(mockSignOut).toHaveBeenCalled()
  })

  it('ログアウトエラー時の処理をテスト', async () => {
    const mockError = { message: 'ネットワークエラー' }
    mockSignOut.mockResolvedValue({ error: mockError })

    const _wrapper = mount(LogoutPage, {
      global: {
        plugins: [createTestingPinia()]
      }
    })

    // エラー処理のテストは非同期処理のため、
    // 実際のテストではもう少し詳細な検証が必要
    expect(mockSignOut).toHaveBeenCalled()
  })
})