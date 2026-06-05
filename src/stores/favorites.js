import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { setLocalStorage, getLocalStorage } from '@/utils/storage'

const FAVORITES_KEY = 'favorite_items'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref([])

  const totalCount = computed(() => items.value.length)

  const loadFavorites = () => {
    const saved = getLocalStorage(FAVORITES_KEY)
    if (saved) {
      items.value = saved
    }
  }

  const saveFavorites = () => {
    setLocalStorage(FAVORITES_KEY, items.value)
  }

  const addFavorite = (product) => {
    const existing = items.value.find(item => item.id === product.id)
    if (!existing) {
      items.value.push(product)
      saveFavorites()
    }
  }

  const removeFavorite = (productId) => {
    items.value = items.value.filter(item => item.id !== productId)
    saveFavorites()
  }

  const toggleFavorite = (product) => {
    if (isFavorite(product.id)) {
      removeFavorite(product.id)
      return false
    } else {
      addFavorite(product)
      return true
    }
  }

  const isFavorite = (productId) => {
    return items.value.some(item => item.id === productId)
  }

  const clearFavorites = () => {
    items.value = []
    saveFavorites()
  }

  return {
    items,
    totalCount,
    loadFavorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    clearFavorites
  }
})
