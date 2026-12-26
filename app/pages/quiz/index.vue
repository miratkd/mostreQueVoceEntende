<template>
    <div>
        <h1>Quiz</h1>
    </div>
</template>
<script setup lang="ts">
import axios from 'axios';
import { ref } from 'vue';
const subject = ref('');
const questions = ref<any[]>([]);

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