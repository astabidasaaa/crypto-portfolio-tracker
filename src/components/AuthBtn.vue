<template>
  <div>
    <button
      v-if="authStore.isAuthenticated"
      @click="authStore.logout()"
      :disabled="authStore.loading"
      class="rounded-lg px-4 py-2 text-sm font-semibold transition-all bg-slate-800 text-slate-200 hover:bg-slate-700"
    >
      Logout
    </button>
    <button
      v-else
      @click="authStore.login()"
      :disabled="authStore.loading"
      class="rounded-lg px-4 py-2 text-sm font-semibold transition-all bg-blue-600 text-white hover:bg-blue-500"
    >
      Login
    </button>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
</script>

<style scoped></style>
