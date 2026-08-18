"use client";

import type { Song } from "@/lib/data";
import SongCard from "./SongCard";

type SongGridProps = {
  songs: Song[];
  playingId: number | null;
  isPlaying: boolean;
  onPlay: (song: Song) => void;
  liked: Set<number>;
  onLike: (id: number) => void;
};

export default function SongGrid({
  songs,
  playingId,
  isPlaying,
  onPlay,
  liked,
  onLike,
}: SongGridProps) {
  if (songs.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500">
        <div className="text-5xl mb-4">🎶</div>
        <p className="text-lg font-semibold text-gray-400">No songs found</p>
        <p className="text-sm mt-1">Try a different genre or search term</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {songs.map((song) => (
        <SongCard
          key={song.id}
          song={song}
          isPlaying={playingId === song.id && isPlaying}
          onPlay={onPlay}
          liked={liked.has(song.id)}
          onLike={onLike}
        />
      ))}
    </div>
  );
}
