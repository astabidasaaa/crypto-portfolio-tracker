import { ref, onMounted } from 'vue'

export const useFetch = <T>(url: string) => {
  const data = ref<T | null>(null)
  const loading = ref<boolean>(true)
  const error = ref<string | null>(null)

  const fetchData = async () => {
    loading.value = true
    error.value = null

    try {
      const res = await fetch(url)

      if (!res.ok) throw new Error('Gagal mengambil data dari server')

      data.value = (await res.json()) as T
    } catch (err: any) {
      error.value = err.message || 'Terjadi kesalahan'
    } finally {
      loading.value = false
    }
  }

  onMounted(() => {
    fetchData()
  })

  return { data, loading, error, refetch: fetchData }
}
