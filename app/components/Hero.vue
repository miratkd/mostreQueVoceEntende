<template>
  <div class="hero">
    <div class="eyebrow">✦ {{ languageStore.heroText }} ✦</div>
    <h1>{{ languageStore.heroTitle }}<br><span class="lime">{{ languageStore.heroTitleLime }}</span></h1>
    <p class="muted">{{ languageStore.heroSubtitle }}<br>{{ languageStore.heroSubtitle2 }}</p>
    <button class="btn" id="surprise" @click="$router.push('/quiz')">{{ languageStore.heroButton }}</button>
  </div>
</template>

<script setup lang="ts">
import { useLanguageStore } from '~/stores/languageStore';
const languageStore = useLanguageStore();
</script>

<style scoped>
.hero {
  text-align: center;
  padding: 55px 10px 35px
}

h1 {
  font-size: clamp(36px, 7vw, 66px);
  letter-spacing: -2px;
  line-height: 1.1;
  margin: 12px 0
}

.eyebrow {
  color: #c7a8ff;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px
}

.muted {
  color: #b9b9d0;
  font-size: 14px;
  line-height: 1.6
}
</style>