import { ref, computed, watch } from 'vue'
import { ProductService } from '@/services/ProductService'
import type { ProductGetParams } from '@/services/ProductService'
import type { ProductCardProps } from '@/components/Product/Card.vue'

const DEBOUNCE_MS = 400
const DEFAULT_TOTAL_ITEMS = 100

function debounce<T extends (...args: unknown[]) => void>(fn: T, ms: number): T {
  let timeoutId: ReturnType<typeof setTimeout>
  return ((...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), ms)
  }) as T
}

export type SortOrder = 'asc' | 'desc' | ''

export interface ProductFilterState {
  search: string
  category: string
  sortPrice: SortOrder
  sortRating: SortOrder
}

const defaultFilterState: ProductFilterState = {
  search: '',
  category: '',
  sortPrice: '',
  sortRating: ''
}

export function useProducts(initialFilter: Partial<ProductFilterState> = {}) {
  const allProducts = ref<ProductCardProps[]>([])
  const categories = ref<string[]>([])
  const loading = ref(false)
  const error = ref<Error | null>(null)
  const filterState = ref<ProductFilterState>({
    ...defaultFilterState,
    ...initialFilter
  })

  const products = computed(() => {
    const state = filterState.value
    let list = [...allProducts.value]

    if (state.search.trim()) {
      const term = state.search.trim().toLowerCase()
      list = list.filter((p) => p.title.toLowerCase().includes(term))
    }

    const sortOrder = state.sortPrice || state.sortRating
    if (sortOrder && state.sortPrice) {
      list.sort((a, b) =>
        sortOrder === 'asc' ? a.price - b.price : b.price - a.price
      )
    } else if (sortOrder && state.sortRating) {
      const rate = (p: ProductCardProps) => p.rating?.rate ?? 0
      list.sort((a, b) =>
        sortOrder === 'asc' ? rate(a) - rate(b) : rate(b) - rate(a)
      )
    }

    return list
  })

  const total = computed(() => products.value.length)

  function filterToParams(state: ProductFilterState): ProductGetParams {
    return {
      category: state.category || undefined,
      page: 1,
      limit: DEFAULT_TOTAL_ITEMS
    }
  }

  async function fetchProducts() {
    loading.value = true
    error.value = null
    try {
      const params = filterToParams(filterState.value)
      const result = await ProductService.get(params)
      allProducts.value = (result.data ?? []) as ProductCardProps[]
    } catch (e) {
      error.value = e instanceof Error ? e : new Error(String(e))
      allProducts.value = []
    } finally {
      loading.value = false
    }
  }

  async function fetchCategories() {
    try {
      categories.value = await ProductService.getCategories()
    } catch {
      categories.value = []
    }
  }

  const debouncedFetchProducts = debounce(fetchProducts, DEBOUNCE_MS)
  let isFirstRun = true

  watch(
    () => filterState.value.category,
    () => {
      if (isFirstRun) {
        isFirstRun = false
        fetchProducts()
      } else {
        debouncedFetchProducts()
      }
    },
    { immediate: true }
  )

  fetchCategories()

  return {
    products,
    categories,
    loading,
    error,
    filterState,
    total,
    fetchProducts,
    fetchCategories
  }
}
