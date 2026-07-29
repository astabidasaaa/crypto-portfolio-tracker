import { ref } from 'vue'

interface ICryptoData {
  symbol: string
  name: string
  current_price: number
  price_change_24h: number
}

const CRYPTO_API_URL =
  'https://api.coingecko.com/api/v3/coins/markets?ids=bitcoin,ethereum,solana,cardano&vs_currency=usd'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const useCryptoApi = () => {
  const marketData = ref<ICryptoData[]>([])
  const isFetching = ref<boolean>(false)
  const fetchError = ref<string | null>(null)

  const fetchPrices = async () => {
    isFetching.value = true
    fetchError.value = null

    const controller = new AbortController()
    const id = setTimeout(() => controller.abort(), 3000)

    try {
      const [res] = await Promise.all([
        fetch(CRYPTO_API_URL, { signal: controller.signal }),
        delay(2000),
      ])

      clearTimeout(id)

      if (!res.ok) throw new Error()

      const json = await res.json()

      marketData.value = json
    } catch (err) {
      fetchError.value = 'Failed to fetch market data.'
    } finally {
      isFetching.value = false
    }
  }

  return {
    marketData,
    isFetching,
    fetchError,
    fetchPrices,
  }
}
