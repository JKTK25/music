import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { recentlyPlayed, madeForYou } from '@/lib/data';
import { ArrowRight, Music, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">Welcome to Harmonia AI</h1>
        <p className="text-muted-foreground mt-2 text-lg">Your personal music universe, powered by artificial intelligence.</p>
      </header>
      
      <section>
        <h2 className="text-2xl font-semibold tracking-tight font-headline">Made for You</h2>
        <div className="grid gap-6 md:grid-cols-2 mt-4">
          <Link href="/ai-playlist">
            <Card className="hover:bg-primary/5 transition-colors h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>AI Playlist Generator</CardTitle>
                  <CardDescription>Create playlists from your mood or activities.</CardDescription>
                </div>
                <Sparkles className="w-8 h-8 text-accent" />
              </CardHeader>
              <CardContent>
                <Button>Create a Playlist <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </CardContent>
            </Card>
          </Link>
          <Link href="/recommendations">
            <Card className="hover:bg-primary/5 transition-colors h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Smart Recommendations</CardTitle>
                  <CardDescription>Discover new music tailored to your taste.</CardDescription>
                </div>
                <Music className="w-8 h-8 text-accent" />
              </CardHeader>
              <CardContent>
                <Button>Get Recommendations <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight font-headline">Recently Played</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-4">
          {recentlyPlayed.map((song) => (
            <div key={song.id} className="space-y-2 group">
              <div className="overflow-hidden rounded-lg aspect-square">
                <Image
                  src={song.albumArtUrl}
                  alt={song.album}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  data-ai-hint="album cover"
                />
              </div>
              <div>
                <h3 className="font-semibold text-sm truncate">{song.title}</h3>
                <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
