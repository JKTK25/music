import { PlaylistGenerator } from "@/components/playlist-generator";
import { Sparkles } from "lucide-react";

export default function AiPlaylistPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <Sparkles className="mx-auto h-12 w-12 text-accent mb-4" />
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">AI Playlist Generator</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Describe the vibe, and let AI curate the perfect playlist for you. Try "a rainy day coffee shop," "upbeat 80s workout," or "instrumental study music."
        </p>
      </div>
      <PlaylistGenerator />
    </div>
  );
}
