<template>
  <header>
    <div class="logo" @click="$router.push('/')">⚡ MostreQueVocê<span class="lime">Entende</span></div>
    <div class="pill" id="points">🏆 {{ basicStore.scoore }} pts</div>
  </header>
</template>

<script setup lang="ts">
import { useBasicStore } from '~/stores/basicStore';
const basicStore = useBasicStore();
</script>

<style scoped>
.logo {
  font-weight: 900;
  font-size: 25px;
  cursor: pointer;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 15px 10vw;
}

.pill {
  border: 1px solid #505075;
  background: #252640;
  border-radius: 30px;
  padding: 9px 14px;
  font-size: 13px
}
</style>