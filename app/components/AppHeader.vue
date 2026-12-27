<template>
    <header>
        <div class="logo" @click="$router.push('/')">⚡ Quiz<span class="lime">Quest</span></div>
        <div class="pill" id="points">🏆 {{ basicStore.scoore }} pts</div>
    </header>
</template>

<script setup lang="ts">
import { useBasicStore } from '~/stores/basicStore';
const basicStore = useBasicStore();

onMounted(() => {
    console.log(basicStore.scoore);
    
});
</script>

<style scoped>
.logo {
    font-weight: 900;
    font-size: 25px;
    cursor: pointer;
}

.lime {
    color: #b9ff66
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