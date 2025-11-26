'use server';

/**
 * @fileOverview AI Chatbot Assistance Flow.
 *
 * This file defines a Genkit flow for providing AI chatbot assistance to users.
 * It includes the `provideChatbotAssistance` function, the `ChatbotAssistanceInput` type, and the `ChatbotAssistanceOutput` type.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotAssistanceInputSchema = z.object({
  query: z.string().describe('The user query for the chatbot assistance.'),
});

export type ChatbotAssistanceInput = z.infer<typeof ChatbotAssistanceInputSchema>;

const ChatbotAssistanceOutputSchema = z.object({
  response: z.string().describe('The response from the AI chatbot.'),
});

export type ChatbotAssistanceOutput = z.infer<typeof ChatbotAssistanceOutputSchema>;

export async function provideChatbotAssistance(input: ChatbotAssistanceInput): Promise<ChatbotAssistanceOutput> {
  return chatbotAssistanceFlow(input);
}

const chatbotAssistancePrompt = ai.definePrompt({
  name: 'chatbotAssistancePrompt',
  input: {schema: ChatbotAssistanceInputSchema},
  output: {schema: ChatbotAssistanceOutputSchema},
  prompt: `You are a helpful AI chatbot assistant for an electronics e-commerce website. Answer the user's question to the best of your ability.\n\nUser Query: {{{query}}}`,
});

const chatbotAssistanceFlow = ai.defineFlow(
  {
    name: 'chatbotAssistanceFlow',
    inputSchema: ChatbotAssistanceInputSchema,
    outputSchema: ChatbotAssistanceOutputSchema,
  },
  async input => {
    const {output} = await chatbotAssistancePrompt(input);
    return output!;
  }
);
