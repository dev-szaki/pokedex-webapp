<script setup lang="ts">
import type { Pokemon, PokemonListRequest } from '~/types/api'

// ページメタデータ - 認証が必要なページに設定
definePageMeta({
  middleware: 'auth'
})

// 検索・フィルタ状態
const searchQuery = ref('')
const selectedTypes = ref<number[]>([])
const selectedGeneration = ref<number | undefined>(undefined)
const sortBy = ref<'id' | 'name' | 'height' | 'weight'>('id')
const sortOrder = ref<'asc' | 'desc'>('asc')

// ページング状態
const currentPage = ref(1)
const limit = 20

// データ状態
const pokemon = ref<Pokemon[]>([])
const total = ref(0)
const loading = ref(false)
const error = ref<string | undefined>(undefined)

// API
const { fetchPokemonList } = useApi()

// ポケモン一覧取得
const loadPokemon = async () => {
  loading.value = true
  error.value = undefined
  
  try {
    const params: PokemonListRequest = {
      page: currentPage.value,
      limit,
      search: searchQuery.value || undefined,
      types: selectedTypes.value.length > 0 ? selectedTypes.value : undefined,
      generation: selectedGeneration.value ?? undefined,
      sortBy: sortBy.value,
      sortOrder: sortOrder.value
    }
    
    const response = await fetchPokemonList(params)
    pokemon.value = response.pokemon
    total.value = response.total
  } catch (err: unknown) {
    error.value = 'ポケモンデータの読み込みに失敗しました'
    console.error(err)
  } finally {
    loading.value = false
  }
}

// 検索実行
const handleSearch = () => {
  currentPage.value = 1
  loadPokemon()
}

// ページ変更
const handlePageChange = (page: number) => {
  currentPage.value = page
  loadPokemon()
}

// 初期データ読み込み
onMounted(() => {
  loadPokemon()
})

// タイプ一覧（仮データ - 実際はAPIから取得）
const pokemonTypes = readonly([
  { id: 1, name: 'ノーマル', color: '#A8A878' },
  { id: 2, name: 'かくとう', color: '#C03028' },
  { id: 3, name: 'ひこう', color: '#A890F0' },
  { id: 4, name: 'どく', color: '#A040A0' },
  { id: 5, name: 'じめん', color: '#E0C068' },
  { id: 6, name: 'いわ', color: '#B8A038' },
  { id: 7, name: 'むし', color: '#A8B820' },
  { id: 8, name: 'ゴースト', color: '#705898' },
  { id: 9, name: 'はがね', color: '#B8B8D0' },
  { id: 10, name: 'ほのお', color: '#F08030' },
  { id: 11, name: 'みず', color: '#6890F0' },
  { id: 12, name: 'くさ', color: '#78C850' },
  { id: 13, name: 'でんき', color: '#F8D030' },
  { id: 14, name: 'エスパー', color: '#F85888' },
  { id: 15, name: 'こおり', color: '#98D8D8' },
  { id: 16, name: 'ドラゴン', color: '#7038F8' },
  { id: 17, name: 'あく', color: '#705848' },
  { id: 18, name: 'フェアリー', color: '#EE99AC' }
] as const)

const generations = readonly([
  { value: 1, label: '第1世代（カントー）' },
  { value: 2, label: '第2世代（ジョウト）' },
  { value: 3, label: '第3世代（ホウエン）' },
  { value: 4, label: '第4世代（シンオウ）' },
  { value: 5, label: '第5世代（イッシュ）' },
  { value: 6, label: '第6世代（カロス）' },
  { value: 7, label: '第7世代（アローラ）' },
  { value: 8, label: '第8世代（ガラル）' },
  { value: 9, label: '第9世代（パルデア）' }
] as const)
</script>

<template>
  <div class="space-y-6">
    <!-- ページヘッダー -->
    <div class="border-b border-gray-200 dark:border-gray-700 pb-4">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
        ポケモン図鑑
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mt-1">
        {{ total }}匹のポケモンを確認できます
      </p>
    </div>

    <!-- 検索・フィルタセクション -->
    <div class="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 space-y-4">
      <!-- 検索バー -->
      <div class="flex gap-3">
        <UInput
          v-model="searchQuery"
          placeholder="ポケモン名で検索..."
          class="flex-1"
          @keyup.enter="handleSearch"
        />
        <UButton :loading="loading" @click="handleSearch">
          検索
        </UButton>
      </div>

      <!-- フィルタ -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            タイプ
          </label>
          <USelectMenu
            v-model="selectedTypes"
            :options="pokemonTypes"
            multiple
            placeholder="タイプを選択"
            option-attribute="name"
            value-attribute="id"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            世代
          </label>
          <USelect
            v-model="selectedGeneration"
            :options="[{ value: undefined, label: 'すべて' }, ...generations]"
            placeholder="世代を選択"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            並び順
          </label>
          <div class="flex gap-2">
            <USelect
              v-model="sortBy"
              :options="[
                { value: 'id', label: '図鑑番号' },
                { value: 'name', label: '名前' },
                { value: 'height', label: '高さ' },
                { value: 'weight', label: '重さ' }
              ]"
              class="flex-1"
            />
            <USelect
              v-model="sortOrder"
              :options="[
                { value: 'asc', label: '昇順' },
                { value: 'desc', label: '降順' }
              ]"
              class="w-20"
            />
          </div>
        </div>
      </div>

      <UButton color="primary" block @click="handleSearch">
        フィルタを適用
      </UButton>
    </div>

    <!-- エラー表示 -->
    <div v-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
      <p class="text-red-600 dark:text-red-400">{{ error }}</p>
    </div>

    <!-- ローディング表示 -->
    <div v-if="loading" class="flex justify-center py-8">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"/>
    </div>

    <!-- ポケモン一覧 -->
    <div v-else-if="pokemon.length > 0" class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <UCard 
          v-for="poke in pokemon" 
          :key="poke.id"
          class="cursor-pointer hover:shadow-lg transition-shadow duration-200"
        >
          <template #header>
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-500 dark:text-gray-400">
                #{{ poke.id.toString().padStart(3, '0') }}
              </span>
              <!-- 捕獲状態アイコン（今後実装） -->
              <div class="w-4 h-4 rounded-full bg-gray-300"/>
            </div>
          </template>

          <div class="text-center space-y-3">
            <!-- ポケモン画像 -->
            <div class="w-20 h-20 mx-auto bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
              <img 
                v-if="poke.sprites?.front"
                :src="poke.sprites.front"
                :alt="poke.nameJa"
                class="w-16 h-16 object-contain"
              >
              <span v-else class="text-gray-400 text-xs">画像なし</span>
            </div>

            <!-- ポケモン名 -->
            <div>
              <h3 class="font-semibold text-gray-900 dark:text-white">
                {{ poke.nameJa }}
              </h3>
              <p class="text-xs text-gray-500 dark:text-gray-400">
                {{ poke.name }}
              </p>
            </div>

            <!-- タイプ -->
            <div class="flex justify-center gap-1">
              <UBadge
                v-for="type in poke.types"
                :key="type.id"
                :style="{ backgroundColor: type.color }"
                class="text-white text-xs"
              >
                {{ type.nameJa }}
              </UBadge>
            </div>
          </div>
        </UCard>
      </div>

      <!-- ページング -->
      <div class="flex justify-center mt-8">
        <UPagination
          :page-count="Math.ceil(total / limit)"
          :total="total"
          :model-value="currentPage"
          @update:model-value="handlePageChange"
        />
      </div>
    </div>

    <!-- データなし -->
    <div v-else-if="!loading" class="text-center py-12">
      <p class="text-gray-500 dark:text-gray-400">
        条件に一致するポケモンが見つかりませんでした
      </p>
    </div>
  </div>
</template>
