<template>
    <div>
        <h1>Quiz</h1>
        <nuxt-link to="/">Home</nuxt-link>
        <button @click="test()">test</button>
    </div>
</template>
<script setup lang="ts">
import axios from 'axios';
import { ref } from 'vue';
import { useBasicStore } from '~/stores/basicStore';
const basicStore = useBasicStore();
const subject = ref('');
const questions = ref<any[]>([]);

const test = () => {
    console.log('test');
    basicStore.updateScoore( basicStore.scoore + 100);

}

const handleClick = async () => {
    axios.post('/api/create-questions', { subject: subject.value })
        .then(response => {
            questions.value = response.data;
        })
        .catch(error => {
            console.error('Error fetching trivia questions:', error);
        });
}
</script>