
"use server";

import { generatePlaylist, AiPlaylistInput } from "@/ai/flows/ai-playlist-generation";
import { intelligentMusicRecommendations, IntelligentMusicRecommendationsInput } from "@/ai/flows/intelligent-music-recommendations";
import { z } from "zod";

const playlistSchema = z.object({
  criteria: z.string().min(10, { message: "Please describe your playlist in at least 10 characters." }),
});

const recommendationSchema = z.object({
  mood: z.string().optional(),
});

type PlaylistState = {
  message?: string | null;
  playlist?: string[];
  errors?: {
    criteria?: string[];
  }
}

export async function generatePlaylistAction(
  prevState: PlaylistState,
  formData: FormData,
): Promise<PlaylistState> {
  const validatedFields = playlistSchema.safeParse({
    criteria: formData.get('criteria'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid input. Please check your submission.',
    };
  }
  
  try {
    const input: AiPlaylistInput = { criteria: validatedFields.data.criteria };
    const result = await generatePlaylist(input);
    return { message: "Playlist generated successfully!", playlist: result.playlist };
  } catch (error) {
    console.error(error);
    return { message: "An error occurred while generating the playlist. Please try again." };
  }
}


type RecommendationState = {
  message?: string | null;
  recommendations?: {
    recommendedSongs: string;
    reasoning: string;
  };
  errors?: {
    mood?: string[];
  }
}

export async function getRecommendationsAction(
  prevState: RecommendationState,
  formData: FormData,
): Promise<RecommendationState> {
  const validatedFields = recommendationSchema.safeParse({
    mood: formData.get('mood'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid input.',
    };
  }

  try {
    const input: IntelligentMusicRecommendationsInput = {
      listeningHistory: "User has been listening to Lo-fi beats, indie pop, and classical music.",
      preferredGenres: "Indie, Lo-fi, Ambient",
      mood: validatedFields.data.mood || undefined,
    };
    const result = await intelligentMusicRecommendations(input);
    return { message: "Here are your recommendations!", recommendations: result };
  } catch (error) {
    console.error(error);
    return { message: "An error occurred while getting recommendations. Please try again." };
  }
}
