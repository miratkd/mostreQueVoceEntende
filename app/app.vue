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
import { GoogleGenAI } from '@google/genai';
import * as z from "zod";

const triviaJsonSchema:any = {
  type: "array",
  items: {
    type: "object",
    properties: {
      question: { type: "string", description: "The trivia question." },
      right_answer: { type: "string", description: "The correct answer to the trivia question." },
      wrong_answers: {
        type: "array",
        items: { type: "string" },
        description: "A list of incorrect answers to the trivia question."
      }
    },
    required: ["question", "right_answer", "wrong_answers"]
  }
}

const subject = ref('');
const loading = ref(false);
const questions = ref<any[]>([]);
const config = useRuntimeConfig()


const showVariable = () => {
  console.log(config.public.test);
  
}
  const handleClick = async () => {
    console.log('Button clicked')
    loading.value = true;
    
    const ai = new GoogleGenAI({ apiKey: config.public.test });
    const prompt = `create a list of trivia questions with the following subject for my quiz game: ${subject.value}`;


    const interaction = await ai.interactions.create({
      model: 'gemini-3.1-flash-lite',
      input: prompt,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: triviaJsonSchema
      },
    });

    const triviaSchema = z.fromJSONSchema(triviaJsonSchema);
    const triviaQuestions = triviaSchema.parse(JSON.parse(interaction.output_text!));
    console.log(triviaQuestions);
    questions.value = triviaQuestions as any[];
    loading.value = false;
  }

</script>
