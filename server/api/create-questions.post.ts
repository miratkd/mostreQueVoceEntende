import { defineHandler, readBody, useRuntimeConfig } from 'nuxt/server'
import { GoogleGenAI } from '@google/genai';
import * as z from "zod";

export default defineHandler(async (event) => {
const { geminiApiKey } = useRuntimeConfig()


  const triviaJsonSchema: any = {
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
  const body: { subject: string } = await readBody(event);

  const ai = new GoogleGenAI({ apiKey: geminiApiKey });
  const prompt = `create a list of trivia questions with the following subject for my quiz game: ${body.subject}`;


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
  return triviaQuestions as any[];
})