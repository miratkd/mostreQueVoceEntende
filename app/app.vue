<template>
  <main>
    <AppHeader />
    <NuxtPage />
  </main>
</template>

<script setup lang="ts">
</script>

<style>
body {
  margin: 0;
  background: #0d1024;
  color: #f7f7ff;
  font-family: system-ui, Arial, sans-serif
}

main {
  min-height: 100vh;
  background: radial-gradient(circle at 90% 0%, #392576, transparent 45%)
}
</style>
