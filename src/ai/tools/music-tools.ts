'use server';
/**
 * @fileOverview Music-related tools for Genkit flows.
 *
 * This file defines tools that can be used by AI agents to fetch
 * music-related information, such as trending songs.
 */
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const getTrendingMusic = ai.defineTool(
  {
    name: 'getTrendingMusic',
    description: 'Returns a list of currently trending songs.',
    inputSchema: z.object({}),
    outputSchema: z.array(
      z.object({
        rank: z.number(),
        title: z.string(),
        artist: z.string(),
      })
    ),
  },
  async () => {
    // In a real application, you would fetch this data from a music API.
    return [
      {rank: 1, title: 'Stardust Echoes', artist: 'Cosmic Voyagers'},
      {rank: 2, title: 'Neon Sunset', artist: 'Digital Nomads'},
      {rank: 3, title: 'Oceanic Drift', artist: 'Tidal Waves'},
      {rank: 4, title: 'Metropolis Groove', artist: 'Urban Knights'},
      {rank: 5, title: 'Whispering Pines', artist: 'Forest Dwellers'},
    ];
  }
);
