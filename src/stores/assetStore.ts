import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useCryptoApi } from '@/composable/useCryptoApi'

interface IAsset {
  id: string
  symbol: string
  holdings: number
}

export const useAssetStore = defineStore('assetStore', () => {
  const { marketData, isFetching, fetchError, fetchPrices } = useCryptoApi()

  const assets = ref<IAsset[]>([
    { id: 'bitcoin', symbol: 'btc', holdings: 0.5 },
    { id: 'ethereum', symbol: 'eth', holdings: 4.2 },
    { id: 'solana', symbol: 'sol', holdings: 120 },
    { id: 'cardano', symbol: 'ada', holdings: 8500 },
  ])

  const totalBalance = computed(() => {
    const { amount, priceChange } = assets.value.reduce(
      (total, asset) => {
        const coin = marketData.value.find((coin) => coin.symbol === asset.symbol)

        if (coin) {
          total.amount += asset.holdings * coin.current_price
          total.priceChange += asset.holdings * coin.price_change_24h
        }

        return total
      },
      {
        amount: 0,
        priceChange: 0,
      },
    )

    const percentage = Number(((priceChange / amount) * 100).toFixed(2))

    return {
      amount,
      percentage,
    }
  })

  const valuedAssets = computed(() => {
    return assets.value.map((asset) => {
      const liveMarket = marketData.value.find((coin) => coin.symbol === asset.symbol) || {
        symbol: asset.symbol,
        name: asset.symbol,
        current_price: 0,
        price_change_24h: 0,
      }

      const priceChange = Number(
        ((liveMarket.price_change_24h / liveMarket.current_price) * 100).toFixed(2),
      )
      const totalValue = Number((asset.holdings * liveMarket.current_price).toFixed(2))
      const allocation = Number(((totalValue / totalBalance.value.amount) * 100).toFixed(1))

      return {
        ...asset,
        name: liveMarket.name,
        currentPrice: liveMarket.current_price,
        priceChange,
        totalValue,
        allocation,
      }
    })
  })

  const topHolding = computed(() => {
    const asset = valuedAssets.value.reduce((best, current) => {
      return current.totalValue > best.totalValue ? current : best
    })

    return asset
  })

  const assetsPerformance = computed(() => {
    const bestPerformer = valuedAssets.value.reduce((best, current) => {
      return current.priceChange > best.priceChange ? current : best
    })

    const worstPerformer = valuedAssets.value.reduce((worst, current) => {
      return current.priceChange < worst.priceChange ? current : worst
    })

    return {
      bestPerformer,
      worstPerformer,
    }
  })

  return {
    holdings: assets,
    totalBalance,
    topHolding,
    assetsPerformance,
    valuedAssets,
    isFetching,
    fetchError,
    updatePrices: fetchPrices,
  }
})
