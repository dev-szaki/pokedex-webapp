import type { 
  Pokemon, 
  PokemonListRequest, 
  PokemonListResponse,
  UserPokemon,
  UserProgressResponse
} from '~/types/api'

export const useApi = () => {
  // API ベース URL と認証情報（runtimeConfigから取得）
  const config = useRuntimeConfig()
  const API_BASE_URL = config.public.apiBaseUrl
  const supabase = useSupabaseClient()
  
  // 認証ヘッダーを取得（バックエンドAPI対応）
  const getAuthHeaders = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    const headers: Record<string, string> = {}
    
    // Supabase anon key（必須 - API認証用）
    headers['apikey'] = config.public.supabaseAnonKey || ''
    
    // JWT token（ユーザー認証用）
    if (session?.access_token) {
      headers['Authorization'] = `Bearer ${session.access_token}`
    }
    
    return headers
  }

  // ポケモン一覧取得
  const fetchPokemonList = async (params: PokemonListRequest = {}): Promise<PokemonListResponse> => {
    const query = new URLSearchParams()
    
    if (params.page) query.append('page', params.page.toString())
    if (params.limit) query.append('limit', params.limit.toString())
    if (params.search) query.append('search', params.search)
    if (params.types?.length) query.append('types', params.types.join(','))
    if (params.generation) query.append('generation', params.generation.toString())
    if (params.region) query.append('region', params.region)
    if (params.sortBy) query.append('sortBy', params.sortBy)
    if (params.sortOrder) query.append('sortOrder', params.sortOrder)

    const url = `${API_BASE_URL}/pokemon?${query.toString()}`
    const headers = await getAuthHeaders()
    
    try {
      const data = await $fetch<PokemonListResponse>(url, { headers })
      return data
    } catch (error) {
      console.error('ポケモン一覧の取得に失敗しました:', error)
      throw error
    }
  }

  // 単体ポケモン取得
  const fetchPokemon = async (id: number): Promise<Pokemon> => {
    const headers = await getAuthHeaders()
    
    try {
      const data = await $fetch<Pokemon>(`${API_BASE_URL}/pokemon/${id}`, { headers })
      return data
    } catch (error) {
      console.error(`ポケモン ID ${id} の取得に失敗しました:`, error)
      throw error
    }
  }

  // ユーザーのポケモン捕獲状態取得
  const fetchUserPokemon = async (pokemonId: number): Promise<UserPokemon | undefined> => {
    const headers = await getAuthHeaders()
    
    try {
      const data = await $fetch<UserPokemon>(`${API_BASE_URL}/user/pokemon/${pokemonId}`, { headers })
      return data
    } catch (error: unknown) {
      // 404の場合は未捕獲として扱う
      if (error && typeof error === 'object' && 'statusCode' in error && error.statusCode === 404) {
        return undefined
      }
      console.error('ユーザーポケモンデータの取得に失敗しました:', error)
      throw error
    }
  }

  // ユーザーのポケモン捕獲状態更新
  const updateUserPokemon = async (pokemonId: number, data: Partial<UserPokemon>): Promise<UserPokemon> => {
    const headers = await getAuthHeaders()
    
    try {
      const result = await $fetch<UserPokemon>(`${API_BASE_URL}/user/pokemon/${pokemonId}`, {
        method: 'PUT',
        headers,
        body: data
      })
      return result
    } catch (error) {
      console.error('ポケモン捕獲状態の更新に失敗しました:', error)
      throw error
    }
  }

  // ユーザーの進捗取得
  const fetchUserProgress = async (): Promise<UserProgressResponse> => {
    const headers = await getAuthHeaders()
    
    try {
      const data = await $fetch<UserProgressResponse>(`${API_BASE_URL}/user/progress`, { headers })
      return data
    } catch (error) {
      console.error('ユーザー進捗の取得に失敗しました:', error)
      throw error
    }
  }

  return {
    fetchPokemonList,
    fetchPokemon,
    fetchUserPokemon,
    updateUserPokemon,
    fetchUserProgress
  }
}