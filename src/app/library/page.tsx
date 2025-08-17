import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { madeForYou, recentlyPlayed } from '@/lib/data';
import { ListMusic, Music } from 'lucide-react';
import Link from 'next/link';

export default function LibraryPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">Library</h1>
        <p className="text-muted-foreground mt-2 text-lg">Your personal collection of music.</p>
      </header>
      
      <Tabs defaultValue="playlists" className="space-y-4">
        <TabsList>
          <TabsTrigger value="playlists">Playlists</TabsTrigger>
          <TabsTrigger value="songs">Recently Played</TabsTrigger>
        </TabsList>
        <TabsContent value="playlists" className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {madeForYou.map((playlist) => (
              <div key={playlist.id} className="space-y-2 group">
                 <div className="overflow-hidden rounded-lg aspect-square">
                  <Image
                    src={playlist.artUrl}
                    alt={playlist.name}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    data-ai-hint="playlist cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-sm truncate">{playlist.name}</h3>
                  <p className="text-xs text-muted-foreground truncate">{playlist.description}</p>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="songs">
          <ul className="space-y-2">
            {recentlyPlayed.map((song) => (
              <li key={song.id} className="flex items-center gap-4 p-2 rounded-md hover:bg-muted/50">
                <Image
                  src={song.albumArtUrl}
                  alt={song.album}
                  width={40}
                  height={40}
                  className="rounded"
                  data-ai-hint="album cover"
                />
                <div className="flex-1">
                  <p className="font-semibold truncate">{song.title}</p>
                  <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                </div>
                <div className="hidden sm:block text-sm text-muted-foreground">
                  {song.album}
                </div>
                <div className="text-sm text-muted-foreground">
                  {song.duration}
                </div>
              </li>
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  );
}
