<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div class="w-full min-h-screen bg-slate-950">
    <NavBar />
    <main class="flex flex-col justify-start items-center w-full">
      <RouterView />
    </main>
  </div>
</template>

<style scoped></style>
