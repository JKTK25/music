'use server';

/**
 * @fileOverview Generates playlists based on mood, activity, or listening history.
 *
 * - generatePlaylist - A function that generates a playlist.
 * - AiPlaylistInput - The input type for the generatePlaylist function.
 * - AiPlaylistOutput - The return type for the generatePlaylist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPlaylistInputSchema = z.object({
  criteria: z
    .string()
    .describe(
      'The criteria for generating the playlist (mood, activity, or listening history).' 
    ),
});
export type AiPlaylistInput = z.infer<typeof AiPlaylistInputSchema>;

const AiPlaylistOutputSchema = z.object({
  playlist: z.array(z.string()).describe('The generated playlist of songs.'),
});
export type AiPlaylistOutput = z.infer<typeof AiPlaylistOutputSchema>;

export async function generatePlaylist(input: AiPlaylistInput): Promise<AiPlaylistOutput> {
  return generatePlaylistFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPlaylistPrompt',
  input: {schema: AiPlaylistInputSchema},
  output: {schema: AiPlaylistOutputSchema},
  prompt: `You are a playlist generation expert. Generate a playlist of songs based on the following criteria: {{{criteria}}}. Return a JSON array of song names.  Do not include any additional information other than the songs. Enclose each song title in quotes.

For example:

["Song 1", "Song 2", "Song 3"]`,
});

const generatePlaylistFlow = ai.defineFlow(
  {
    name: 'generatePlaylistFlow',
    inputSchema: AiPlaylistInputSchema,
    outputSchema: AiPlaylistOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
