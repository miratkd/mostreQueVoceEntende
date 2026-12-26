<template>
  <div>
    <h1>Mostr que você é o Cara!</h1>
    <label for="subject">Digite o assunto que você entende muito!:</label>
    <input type="text" placeholder="carros esportivos" v-model="subject" />
    <button @click="handleClick">vamos la!</button>
    <p><button @click="showVariable">show variable</button></p>
    <p>
      <h1 v-if="loading">Carregando...</h1>
      <ul>
        <li v-for="question in questions" :key="question.question">
          <p>{{ question.question }}</p>
          <p>Resposta correta: {{ question.right_answer }}</p>
          <p>Respostas incorretas:</p>
          <ul>
            <li v-for="answer in question.wrong_answers" :key="answer">
              {{ answer }}
            </li>
          </ul>
        </li>
      </ul>
    </p>
  </div>
</template>

<script setup lang="ts">
import axios from 'axios';

const subject = ref('');
const loading = ref(false);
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
