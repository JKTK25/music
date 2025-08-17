
export type Song = {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  albumArtUrl: string;
};

export const recentlyPlayed: Song[] = [
  { id: 1, title: 'Crimson Horizon', artist: 'Stellar Drifters', album: 'Galactic Echoes', duration: '3:45', albumArtUrl: 'https://placehold.co/300x300.png', },
  { id: 2, title: 'Midnight Bloom', artist: 'Luna Waves', album: 'Nocturnal Garden', duration: '4:12', albumArtUrl: 'https://placehold.co/300x300.png', },
  { id: 3, title: 'Echoes in Rain', artist: 'Urban Nomad', album: 'City Soundscapes', duration: '2:58', albumArtUrl: 'https://placehold.co/300x300.png', },
  { id: 4, title: 'Solar Flare', artist: 'Astro Beats', album: 'Cosmic Grooves', duration: '3:30', albumArtUrl: 'https://placehold.co/300x300.png', },
  { id: 5, title: 'Forest Lullaby', artist: 'Willow Creek', album: 'Whispering Woods', duration: '4:02', albumArtUrl: 'https://placehold.co/300x300.png', },
  { id: 6, title: 'Ocean Drive', artist: 'Coastal Keys', album: 'Tidal Rhythms', duration: '3:55', albumArtUrl: 'https://placehold.co/300x300.png', },
];

export const madeForYou = [
  { id: 1, name: 'Chill Vibes Mix', description: 'Relax and unwind with these mellow tracks.', artUrl: 'https://placehold.co/400x400.png', },
  { id: 2, name: 'Focus Flow', description: 'Instrumental beats to help you concentrate.', artUrl: 'https://placehold.co/400x400.png', },
  { id: 3, name: 'Energy Boost', description: 'Upbeat anthems to get you moving.', artUrl: 'https://placehold.co/400x400.png', },
];

export const recommendedAlbums = [
  { id: 1, name: 'Celestial Paths', artist: 'Orion\'s Belt', artUrl: 'https://placehold.co/400x400.png' },
  { id: 2, name: 'Digital Dreams', artist: 'Glitch Garden', artUrl: 'https://placehold.co/400x400.png' },
  { id: 3, name: 'Urban Folklore', artist: 'The Metro Bards', artUrl: 'https://placehold.co/400x400.png' },
  { id: 4, name: 'Tidal Tales', artist: 'The Seaweeds', artUrl: 'https://placehold.co/400x400.png' },
];

export const recommendedArtists = [
    { id: 1, name: 'Echo Collective', artUrl: 'https://placehold.co/400x400.png' },
    { id: 2, name: 'Static Motion', artUrl: 'https://placehold.co/400x400.png' },
    { id: 3, name: 'Chroma Keys', artUrl: 'https://placehold.co/400x400.png' },
];

export const recommendedGenres = [
    { id: 1, name: 'Ambient Lo-fi', artUrl: 'https://placehold.co/400x400.png' },
    { id: 2, name: 'Synthwave', artUrl: 'https://placehold.co/400x400.png' },
    { id: 3, name: 'Indie Folk', artUrl: 'https://placehold.co/400x400.png' },
    { id: 4, name: 'Future Funk', artUrl: 'https://placehold.co/400x400.png' },
];

export const currentSong: Song = {
  id: 1,
  title: 'Crimson Horizon',
  artist: 'Stellar Drifters',
  album: 'Galactic Echoes',
  duration: '3:45',
  albumArtUrl: 'https://placehold.co/300x300.png',
};
