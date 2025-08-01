// API レスポンス型定義
export type Pokemon = {
  id: number
  name: string
  nameJa: string
  height: number
  weight: number
  types: PokemonType[]
  abilities: PokemonAbility[]
  stats: PokemonStat[]
  sprites: PokemonSprites
  generation: number
  region: string
  species: string
  evolutionChain?: Evolution[]
}

export type PokemonType = {
  id: number
  name: string
  nameJa: string
  color: string
}

export type PokemonAbility = {
  id: number
  name: string
  nameJa: string
  description: string
  isHidden: boolean
}

export type PokemonStat = {
  name: string
  nameJa: string
  value: number
}

export type PokemonSprites = {
  front: string
  back?: string
  shiny?: string
  artwork?: string
}

export type Evolution = {
  from: number
  to: number
  method: string
  level?: number
  item?: string
}

// ユーザーデータ関連
export type UserPokemon = {
  pokemonId: number
  caught: boolean
  caughtDate?: string
  games: GameCaughtStatus[]
  notes?: string
}

export type GameCaughtStatus = {
  gameId: string
  gameName: string
  caught: boolean
  caughtDate?: string
}

// API リクエスト・レスポンス
export type PokemonListRequest = {
  page?: number
  limit?: number
  search?: string
  types?: number[]
  generation?: number
  region?: string
  sortBy?: 'id' | 'name' | 'height' | 'weight'
  sortOrder?: 'asc' | 'desc'
}

export type PokemonListResponse = {
  pokemon: Pokemon[]
  total: number
  page: number
  limit: number
  hasNext: boolean
  hasPrev: boolean
}

export type UserProgressResponse = {
  total: number
  caught: number
  percentage: number
  byGeneration: GenerationProgress[]
  byType: TypeProgress[]
}

export type GenerationProgress = {
  generation: number
  total: number
  caught: number
  percentage: number
}

export type TypeProgress = {
  type: PokemonType
  total: number
  caught: number
  percentage: number
}