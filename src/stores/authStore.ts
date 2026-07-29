import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import router from '../router'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || null)

  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value)

  async function login() {
    loading.value = true
    error.value = null
    try {
      token.value = 'qwertyuiop'

      localStorage.setItem('token', token.value)
    } catch (err) {
      error.value = (err as Error).message || 'Login failed. Please try again.'
      throw err
    } finally {
      loading.value = false
    }
  }

  function logout() {
    token.value = null

    localStorage.removeItem('token')

    router.push('/')
  }

  return { token, loading, error, isAuthenticated, login, logout }
})
