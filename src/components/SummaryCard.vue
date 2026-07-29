<template>
  <div
    class="flex flex-col justify-start items-start w-full h-full rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-all hover:border-slate-700"
  >
    <div class="flex items-center justify-between w-full">
      <p class="text-sm font-medium text-slate-400">{{ title }}</p>
      <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-blue-400">
        <span class="text-base">{{ icon }}</span>
      </div>
    </div>
    <p class="mt-3 text-2xl font-bold text-white">
      {{ value }}
    </p>
    <div v-if="changes" class="flex flex-row justify-start items-end gap-1 w-full mt-2 text-sm">
      <span v-if="changes > 0" class="text-emerald-400">▲ {{ changes }}%</span>
      <span v-else-if="changes < 0" class="text-red-400">▼ {{ changes }}%</span>
      <span v-else class="text-slate-400">{{ changes }}%</span>

      <span class="text-slate-500">24h</span>
    </div>
  </div>
</template>

<script setup lang="ts">
interface ICardContent {
  title: string
  icon: string
  value: string
  changes?: number
}

defineProps<ICardContent>()
</script>

<style scoped></style>
