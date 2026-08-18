"use client";

import Image from "next/image";
import type { Song } from "@/lib/data";
import { PlayIcon, PauseIcon, HeartIcon, FireIcon } from "./Icons";
import WaveBar from "./WaveBar";

type SongCardProps = {
  song: Song;
  isPlaying: boolean;
  onPlay: (song: Song) => void;
  liked: boolean;
  onLike: (id: number) => void;
};

export default function SongCard({
  song,
  isPlaying,
  onPlay,
  liked,
  onLike,
}: SongCardProps) {
  return (
    <div
      className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl bg-surface-card"
      onClick={() => onPlay(song)}
    >
      {/* Cover art */}
      <div className="relative overflow-hidden aspect-square">
        <Image
          src={song.cover}
          alt={song.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {song.promoted && (
            <span
              className="px-2 py-0.5 rounded-full text-xs font-bold text-white"
              style={{ background: song.color }}
            >
              PROMOTED
            </span>
          )}
          {song.isNew && (
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white text-black">
              NEW
            </span>
          )}
        </div>

        {/* Trending badge */}
        {song.trending && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/90 text-white text-xs font-semibold">
            <FireIcon /> HOT
          </div>
        )}

        {/* Play overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
            isPlaying ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <button
            className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl transition-transform active:scale-95 hover:scale-110"
            style={{ background: song.color }}
            onClick={(e) => {
              e.stopPropagation();
              onPlay(song);
            }}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
        </div>

        {/* Wave indicator */}
        {isPlaying && (
          <div className="absolute bottom-3 left-3">
            <WaveBar active color={song.color} />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-bold text-white text-sm truncate">{song.title}</h3>
            <p className="text-gray-400 text-xs mt-0.5 truncate">{song.artist}</p>
          </div>
          <button
            className={`flex-shrink-0 transition-colors ${
              liked ? "text-red-400" : "text-gray-600 hover:text-red-400"
            }`}
            onClick={(e) => {
              e.stopPropagation();
              onLike(song.id);
            }}
          >
            <HeartIcon filled={liked} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <span
            className="text-xs px-2 py-0.5 rounded-full font-medium"
            style={{ background: `${song.color}22`, color: song.color }}
          >
            {song.genre}
          </span>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span>{song.plays}</span>
            <span>{song.duration}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
