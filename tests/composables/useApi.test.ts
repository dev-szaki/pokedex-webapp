import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useApi } from '~/composables/useApi'

// $fetchのモック
const mockFetch = vi.fn()
vi.mock('#app/composables/fetch', () => ({
  $fetch: mockFetch
}))

// Nuxt composablesのモック
vi.mock('#app', () => ({
  useRuntimeConfig: () => ({
    public: {
      apiBaseUrl: 'http://localhost:3001/api'
    }
  }),
  useSupabaseClient: () => ({
    auth: {
      getSession: vi.fn().mockResolvedValue({
        data: {
          session: {
            access_token: 'mock-token'
          }
        }
      })
    }
  })
}))

describe('useApi', () => {
  const api = useApi()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('fetchPokemonList', () => {
    it('正常にポケモン一覧を取得できる', async () => {
      const mockResponse = {
        pokemon: [
          {
            id: 1,
            name: 'bulbasaur',
            nameJa: 'フシギダネ',
            types: []
          }
        ],
        total: 1,
        page: 1,
        limit: 20,
        hasNext: false,
        hasPrev: false
      }

      mockFetch.mockResolvedValue(mockResponse)

      const result = await api.fetchPokemonList({ page: 1, limit: 20 })

      expect(result).toEqual(mockResponse)
      expect(mockFetch).toHaveBeenCalledWith(
        'http://localhost:3001/api/pokemon?page=1&limit=20',
        { headers: { 'Authorization': 'Bearer mock-token' } }
      )
    })

    it('エラー発生時に適切にエラーをスローする', async () => {
      mockFetch.mockRejectedValue(new Error('Network error'))

      await expect(api.fetchPokemonList()).rejects.toThrow('Network error')
    })
  })

  describe('fetchUserPokemon', () => {
    it('404エラーの場合はundefinedを返す', async () => {
      const error = new Error('Not Found')
      ;(error as unknown as { statusCode: number }).statusCode = 404
      mockFetch.mockRejectedValue(error)

      const result = await api.fetchUserPokemon(1)

      expect(result).toBeUndefined()
    })

    it('その他のエラーはそのままスローする', async () => {
      mockFetch.mockRejectedValue(new Error('Server error'))

      await expect(api.fetchUserPokemon(1)).rejects.toThrow('Server error')
    })
  })
})