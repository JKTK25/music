"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { currentSong as initialSongData } from "@/lib/data";
import type { Song } from "@/lib/data";

export function MusicPlayer() {
  const [song, setSong] = useState<Song>(initialSongData);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  if (!isClient) {
    return null; // Don't render on the server
  }

  const formatTime = (percentage: number) => {
    const [minutes, seconds] = song.duration.split(":").map(Number);
    const totalSeconds = minutes * 60 + seconds;
    const currentTime = Math.floor((totalSeconds * percentage) / 100);
    const currentMinutes = Math.floor(currentTime / 60);
    const currentSeconds = currentTime % 60;
    return `${currentMinutes}:${currentSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <footer className="border-t bg-card/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4 w-1/4">
          <div className="w-14 h-14 relative rounded-md overflow-hidden">
            <Image
              src={song.albumArtUrl}
              alt={song.album}
              layout="fill"
              objectFit="cover"
              data-ai-hint="album cover"
            />
          </div>
          <div>
            <p className="font-semibold text-sm truncate">{song.title}</p>
            <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 w-1/2">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
              <Shuffle className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
              <SkipBack className="h-6 w-6" />
            </Button>
            <Button
              variant="default"
              size="icon"
              className="w-12 h-12 rounded-full bg-primary hover:bg-primary/90"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
              <SkipForward className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
              <Repeat className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex items-center gap-2 w-full max-w-md">
            <span className="text-xs text-muted-foreground">{formatTime(progress)}</span>
            <Slider
              defaultValue={[progress]}
              max={100}
              step={1}
              className="w-full"
              onValueChange={(value) => setProgress(value[0])}
              value={[progress]}
            />
            <span className="text-xs text-muted-foreground">{song.duration}</span>
          </div>
        </div>
        <div className="w-1/4" />
      </div>
    </footer>
  );
}
