import { ref, watch, onMounted } from 'vue'
import { getItem, setItem } from '@/helpers/localStorageHelper'

const THEME_KEY = 'dimendes_theme'
type Theme = 'light' | 'dark'

const theme = ref<Theme>(getItem<Theme>(THEME_KEY, 'light'))

function applyTheme(isDark: boolean) {
  if (typeof document === 'undefined') return
  if (isDark) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

export function useTheme() {
  const isDark = ref(theme.value === 'dark')

  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    isDark.value = theme.value === 'dark'
    setItem(THEME_KEY, theme.value)
  }

  watch(theme, (t) => {
    applyTheme(t === 'dark')
  }, { immediate: false })

  onMounted(() => {
    applyTheme(theme.value === 'dark')
  })

  return { isDark, toggle }
}
