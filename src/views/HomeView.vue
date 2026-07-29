<template>
  <div
    class="flex flex-col justify-start items-start gap-8 w-full max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8"
  >
    <section class="w-full">
      <h1 class="text-3xl font-bold text-white sm:text-4xl">Track your crypto portfolio</h1>
      <p class="mt-3 max-w-2xl text-slate-400">
        A clean, real-time dashboard for monitoring your digital assets. Login to view your full
        portfolio details.
      </p>
    </section>

    <section class="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
      <SummaryCard
        title="Total Balance"
        icon="💰"
        :value="USD.format(store.totalBalance.amount)"
        :changes="store.totalBalance.percentage"
      />
      <SummaryCard title="Assets Tracked" icon="🪙" :value="store.holdings.length.toString()" />
      <SummaryCard
        title="Top Holding"
        icon="🏆"
        :value="`${store.topHolding.holdings} ${store.topHolding.symbol.toUpperCase()}`"
      />
    </section>

    <section
      class="w-full rounded-2xl border border-slate-800 bg-linear-to-br from-slate-900 to-slate-800/50 p-8 text-center"
    >
      <h2 class="text-xl font-semibold text-white">Ready to see the details?</h2>
      <p class="mt-2 text-slate-400">Login and navigate to your portfolio for a full breakdown.</p>
      <div class="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <RouterLink
          v-if="authStore.isAuthenticated"
          to="/portfolio"
          class="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
        >
          Go to Portfolio
        </RouterLink>
        <button
          v-else
          @click="authStore.login()"
          class="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
        >
          Login to View Portfolio
        </button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useAssetStore } from '@/stores/assetStore'
import { USD } from '@/utils/numFormatter'
import SummaryCard from '@/components/SummaryCard.vue'

const store = useAssetStore()

const authStore = useAuthStore()

onMounted(() => {
  store.updatePrices()
})
</script>

<style scoped></style>
