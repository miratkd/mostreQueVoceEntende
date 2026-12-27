<template>
  <main>
    <AppHeader />
    <NuxtPage />
  </main>
</template>

<script setup lang="ts">
import { useLanguageStore } from '~/stores/languageStore';
const languageStore = useLanguageStore();
onMounted(() => {
  languageStore.toggleLanguage(navigator.language === 'pt-BR');
});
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

.lime {
  color: #b9ff66
}

.btn {
  border: 0;
  background: #b9ff66;
  color: #15200e;
  padding: 14px 24px;
  border-radius: 12px;
  font-weight: 800;
  cursor: pointer
}

.btn:focus-visible,
.card:focus-visible,
.answer:focus-visible {
  outline: 3px solid #b9ff66;
  outline-offset: 3px
}
</style>
