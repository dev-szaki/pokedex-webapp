import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import ConfirmPage from '~/pages/auth/confirm.vue'

// Nuxtのモック
vi.mock('#app', () => ({
  definePageMeta: vi.fn(),
  useSeoMeta: vi.fn(),
  onMounted: vi.fn((callback) => callback()),
  onUnmounted: vi.fn(),
  navigateTo: vi.fn(),
  watch: vi.fn()
}))

// Supabaseのモック
const mockVerifyOtp = vi.fn()
const mockUser = ref(null)

vi.mock('@nuxtjs/supabase', () => ({
  useSupabaseClient: () => ({
    auth: {
      verifyOtp: mockVerifyOtp
    }
  }),
  useSupabaseUser: () => mockUser
}))

// URL APIのモック
Object.defineProperty(window, 'location', {
  value: {
    href: 'http://localhost:3000/auth/confirm?token=test-token&type=signup'
  }
})

describe('ConfirmPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // URLのモックを設定
    global.URL = vi.fn().mockImplementation((_url) => ({
      searchParams: new URLSearchParams('token=test-token&type=signup')
    })) as unknown as typeof URL
  })

  it('確認成功時の処理をテスト', async () => {
    mockVerifyOtp.mockResolvedValue({ error: null })

    const wrapper = mount(ConfirmPage, {
      global: {
        plugins: [createTestingPinia()]
      }
    })

    expect(mockVerifyOtp).toHaveBeenCalledWith({
      token_hash: 'test-token',
      type: 'signup'
    })
    expect(wrapper.text()).toContain('アカウント確認中...')
  })

  it('確認エラー時の処理をテスト', async () => {
    const mockError = { message: '無効なトークンです' }
    mockVerifyOtp.mockResolvedValue({ error: mockError })

    const _wrapper = mount(ConfirmPage, {
      global: {
        plugins: [createTestingPinia()]
      }
    })

    expect(mockVerifyOtp).toHaveBeenCalled()
  })

  it('ログイン済みユーザーの処理をテスト', async () => {
    mockUser.value = { id: 'test-user' }
    // tokenがない場合のテスト
    global.URL = vi.fn().mockImplementation(() => ({
      searchParams: new URLSearchParams('')
    })) as unknown as typeof URL

    const _wrapper = mount(ConfirmPage, {
      global: {
        plugins: [createTestingPinia()]
      }
    })

    // ログイン済みユーザーは確認成功として扱われる
    expect(mockVerifyOtp).not.toHaveBeenCalled()
  })
})