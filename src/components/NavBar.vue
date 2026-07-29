<template>
  <header class="flex flex-col justify-center items-center w-full py-4 bg-slate-900/80">
    <div
      class="flex flex-row justify-between items-center w-full max-w-7xl px-4 sm:px-6 lg:px-8 text-white"
    >
      <RouterLink to="/" class="flex items-center gap-2">
        <div
          class="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-blue-400 to-blue-600"
        >
          <svg class="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.236L19.764 8 12 11.764 4.236 8 12 4.236zM4 9.618l7 3.5v7.764l-7-3.5V9.618zm9 11.264v-7.764l7-3.5v7.764l-7 3.5z"
            ></path>
          </svg>
        </div>
        <span class="text-lg font-semibold text-white">CryptoDash</span>
      </RouterLink>
      <nav class="hidden sm:flex items-center gap-1">
        <RouterLink
          to="/"
          active-class="bg-slate-800"
          class="rounded-md px-3 py-2 text-sm font-medium transition-colors text-white"
          >Home</RouterLink
        >
        <RouterLink
          to="/portfolio"
          active-class="bg-slate-800"
          class="rounded-md px-3 py-2 text-sm font-medium transition-colors text-slate-300 hover:text-white"
          >Portfolio</RouterLink
        >
      </nav>
      <AuthBtn />
    </div>
  </header>
</template>

<script setup lang="ts">
import AuthBtn from './AuthBtn.vue'
</script>

<style scoped></style>
