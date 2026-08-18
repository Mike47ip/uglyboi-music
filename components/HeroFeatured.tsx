"use client";

import Image from "next/image";
import type { Song } from "@/lib/data";
import { PlayIcon, PauseIcon, ShareIcon } from "./Icons";
import WaveBar from "./WaveBar";

type HeroFeaturedProps = {
  song: Song;
  isPlaying: boolean;
  onPlay: (song: Song) => void;
};

export default function HeroFeatured({
  song,
  isPlaying,
  onPlay,
}: HeroFeaturedProps) {
  return (
    <div className="relative w-full rounded-3xl overflow-hidden mb-10 min-h-[340px]">
      {/* Blurred BG */}
      <Image
        src={song.cover}
        alt=""
        fill
        className="object-cover scale-105"
        style={{ filter: "blur(4px)", opacity: 0.35 }}
        priority
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(120deg, ${song.color}44 0%, #000000ee 60%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 p-8 md:p-12">
        {/* Album art */}
        <div className="relative flex-shrink-0">
          <Image
            src={song.cover}
            alt={song.title}
            width={176}
            height={176}
            className="rounded-2xl object-cover shadow-2xl"
            style={{ border: `3px solid ${song.color}` }}
            priority
          />
          {isPlaying && (
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
              <WaveBar active color={song.color} />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start mb-3">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ background: song.color }}
            >
              🔥 FEATURED
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white">
              {song.genre}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-1">
            {song.title}
          </h1>
          <p className="text-xl text-gray-300 mb-4">{song.artist}</p>
          <div className="flex items-center gap-4 mb-6 justify-center md:justify-start text-gray-400 text-sm">
            <span>🎵 {song.plays} plays</span>
            <span>⏱ {song.duration}</span>
          </div>
          <div className="flex gap-3 justify-center md:justify-start flex-wrap">
            <button
              onClick={() => onPlay(song)}
              className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white transition-all hover:scale-105 active:scale-95 shadow-lg"
              style={{ background: song.color }}
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
              {isPlaying ? "Pause" : "Play Now"}
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white bg-white/10 hover:bg-white/20 transition-all">
              <ShareIcon /> Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
