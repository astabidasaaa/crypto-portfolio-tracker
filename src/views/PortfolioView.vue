<template>
  <div
    class="flex flex-col justify-start items-start gap-8 w-full max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8"
  >
    <section class="w-full">
      <h1 class="text-3xl font-bold text-white sm:text-4xl">Portfolio Details</h1>
      <p class="mt-3 max-w-2xl text-slate-400">Real-time breakdown of your crypto holdings.</p>
    </section>

    <div
      v-if="store.isFetching"
      class="flex flex-col justify-center items-center gap-3 w-full h-full py-16"
    >
      <svg width="50" height="50" viewBox="0 0 50 50">
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="#3498db"
          stroke-width="5"
          stroke-dasharray="31.4 31.4"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 25 25"
            to="360 25 25"
            dur="1s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
      <span class="text-slate-300">Fetching live prices...</span>
    </div>

    <template v-else-if="!store.isFetching">
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 w-full">
        <SummaryCard
          title="Total Balance"
          icon="💰"
          :value="USD.format(store.totalBalance.amount)"
          :changes="store.totalBalance.percentage"
        />
        <SummaryCard
          title="Best Performer"
          icon="📈"
          :value="`${store.assetsPerformance.bestPerformer.priceChange.toString()}%`"
          :changes="store.assetsPerformance.bestPerformer.priceChange"
        />
        <SummaryCard
          title="Worst Performer"
          icon="📉"
          :value="`${store.assetsPerformance.worstPerformer.priceChange.toString()}%`"
          :changes="store.assetsPerformance.worstPerformer.priceChange"
        />
        <SummaryCard title="Assets" icon="🪙" :value="store.holdings.length.toString()" />
      </section>

      <section class="w-full">
        <h2 class="mb-4 text-lg font-semibold text-white">Your Assets</h2>
        <div class="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          <div class="overflow-x-auto">
            <table class="w-full text-left">
              <thead>
                <tr
                  class="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400"
                >
                  <th class="px-6 py-4 font-medium">Asset</th>
                  <th class="px-6 py-4 text-right font-medium">Price</th>
                  <th class="px-6 py-4 text-right font-medium">24h</th>
                  <th class="px-6 py-4 text-right font-medium">Holdings</th>
                  <th class="px-6 py-4 text-right font-medium">Value</th>
                  <th class="px-6 py-4 text-right font-medium">Allocation</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="asset in store.valuedAssets"
                  v-bind:key="asset.id"
                  class="border-b border-slate-800/50 transition-colors hover:bg-slate-800/30 group/data-row"
                >
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                      <div
                        class="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white group-nth-[4n+1]/data-row:bg-amber-500 group-nth-[4n+2]/data-row:bg-indigo-500 group-nth-[4n+3]/data-row:bg-purple-500 group-nth-[4n+4]/data-row:bg-blue-500"
                      >
                        {{ asset.symbol.toUpperCase() }}
                      </div>
                      <div>
                        <p class="font-semibold text-white">{{ asset.symbol.toUpperCase() }}</p>
                        <p class="text-xs text-slate-500 capitalize">{{ asset.name }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-right text-slate-200">
                    {{ USD.format(asset.currentPrice) }}
                  </td>
                  <td class="px-6 py-4 text-right">
                    <span
                      :class="
                        asset.priceChange > 0
                          ? 'text-emerald-400'
                          : asset.priceChange < 0
                            ? 'text-red-400'
                            : 'text-slate-500'
                      "
                      >{{ addSign.format(asset.priceChange) }}%</span
                    >
                  </td>
                  <td class="px-6 py-4 text-right text-slate-200">{{ asset.holdings }}</td>
                  <td class="px-6 py-4 text-right font-semibold text-white">
                    {{ USD.format(asset.totalValue) }}
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex items-center justify-end gap-2">
                      <div class="h-2 w-20 overflow-hidden rounded-full bg-slate-800">
                        <div
                          class="h-full rounded-full bg-blue-500 transition-all"
                          :style="{ width: `${asset.allocation}%` }"
                        ></div>
                      </div>
                      <span class="w-12 text-right text-xs text-slate-400"
                        >{{ asset.allocation }}%</span
                      >
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAssetStore } from '@/stores/assetStore'
import { addSign, USD } from '@/utils/numFormatter'
import SummaryCard from '@/components/SummaryCard.vue'

const store = useAssetStore()

onMounted(() => {
  store.updatePrices()
})
</script>

<style scoped></style>
