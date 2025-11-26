'use server';
/**
 * @fileOverview Provides AI-powered gadget recommendations based on the currently viewed product.
 *
 * - getGadgetRecommendations - A function that retrieves gadget recommendations.
 * - GadgetRecommendationsInput - The input type for the getGadgetRecommendations function.
 * - GadgetRecommendationsOutput - The return type for the getGadgetRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GadgetRecommendationsInputSchema = z.object({
  productDescription: z
    .string()
    .describe('The description of the product for which recommendations are needed.'),
  userPreferences: z
    .string()
    .optional()
    .describe('Optional: User preferences or past purchase history to tailor recommendations.'),
});
export type GadgetRecommendationsInput = z.infer<typeof GadgetRecommendationsInputSchema>;

const GadgetRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('An array of recommended gadgets based on the input product description.'),
});
export type GadgetRecommendationsOutput = z.infer<typeof GadgetRecommendationsOutputSchema>;

export async function getGadgetRecommendations(
  input: GadgetRecommendationsInput
): Promise<GadgetRecommendationsOutput> {
  return gadgetRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'gadgetRecommendationsPrompt',
  input: {schema: GadgetRecommendationsInputSchema},
  output: {schema: GadgetRecommendationsOutputSchema},
  prompt: `You are an expert recommendation system for electronics gadgets.

  Based on the description of the product the user is currently viewing, provide a list of similar gadgets they might be interested in.
  Consider the user preferences if available to make the recommendations more relevant.

  Product Description: {{{productDescription}}}
  User Preferences: {{{userPreferences}}}

  Provide a list of gadget recommendations:
  `,
});

const gadgetRecommendationsFlow = ai.defineFlow(
  {
    name: 'gadgetRecommendationsFlow',
    inputSchema: GadgetRecommendationsInputSchema,
    outputSchema: GadgetRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
