// This is a server-side file.
'use server';

/**
 * @fileOverview AI-powered music recommendation flow.
 *
 * This file defines a Genkit flow that suggests songs based on the user's listening history and preferences.
 *
 * @exports {
 *   intelligentMusicRecommendations,
 *   IntelligentMusicRecommendationsInput,
 *   IntelligentMusicRecommendationsOutput,
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {getTrendingMusic} from '@/ai/tools/music-tools';

// Define the input schema
const IntelligentMusicRecommendationsInputSchema = z.object({
  listeningHistory: z
    .string()
    .describe(
      'A detailed history of the user’s recent listening activity, including song titles, artists, genres, and listening timestamps.'
    ),
  preferredGenres: z
    .string()
    .describe(
      'A comma-separated list of the user’s preferred music genres (e.g., Pop, Rock, Hip Hop).'
    ),
  mood: z
    .string()
    .optional()
    .describe(
      'The user’s current mood (e.g., happy, sad, energetic).  If provided, the recommendations should align with this mood.'
    ),
});
export type IntelligentMusicRecommendationsInput = z.infer<
  typeof IntelligentMusicRecommendationsInputSchema
>;

// Define the output schema
const IntelligentMusicRecommendationsOutputSchema = z.object({
  recommendedSongs: z
    .string()
    .describe(
      'A comma-separated list of song recommendations tailored to the user’s listening habits, preferred genres, and current mood.'
    ),
  reasoning: z
    .string()
    .describe(
      'A brief explanation of why these songs were recommended, referencing the user’s listening history, preferred genres, and mood.'
    ),
});
export type IntelligentMusicRecommendationsOutput = z.infer<
  typeof IntelligentMusicRecommendationsOutputSchema
>;

// Define the prompt
const intelligentMusicRecommendationsPrompt = ai.definePrompt({
  name: 'intelligentMusicRecommendationsPrompt',
  input: {schema: IntelligentMusicRecommendationsInputSchema},
  output: {schema: IntelligentMusicRecommendationsOutputSchema},
  tools: [getTrendingMusic],
  prompt: `You are an AI music expert. Based on the user's listening history, preferred genres, and current mood, you will suggest songs that they might enjoy.

You have access to a tool to get the current trending music. Use it to provide up-to-date recommendations.

User Listening History: {{{listeningHistory}}}
User Preferred Genres: {{{preferredGenres}}}
Current Mood: {{#if mood}}{{{mood}}}{{else}}Not specified{{/if}}

Recommended Songs:`,
});

// Define the flow
const intelligentMusicRecommendationsFlow = ai.defineFlow(
  {
    name: 'intelligentMusicRecommendationsFlow',
    inputSchema: IntelligentMusicRecommendationsInputSchema,
    outputSchema: IntelligentMusicRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await intelligentMusicRecommendationsPrompt(input);
    return output!;
  }
);

/**
 * Recommends songs based on the user's listening history and preferences.
 * @param input - The input containing the user's listening history, preferred genres, and mood.
 * @returns A list of recommended songs and a reasoning for the recommendations.
 */
export async function intelligentMusicRecommendations(
  input: IntelligentMusicRecommendationsInput
): Promise<IntelligentMusicRecommendationsOutput> {
  return intelligentMusicRecommendationsFlow(input);
}
