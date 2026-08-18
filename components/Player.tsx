"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import type { Song } from "@/lib/data";
import {
  PlayIcon,
  PauseIcon,
  SkipNextIcon,
  SkipPrevIcon,
  HeartIcon,
  VolumeIcon,
} from "./Icons";

type PlayerProps = {
  song: Song | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  liked: boolean;
  onLike: (id: number) => void;
};

export default function Player({
  song,
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  liked,
  onLike,
}: PlayerProps) {
  const [progress, setProgress] = useState(34);
  const [volume, setVolume] = useState(70);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(
        () => setProgress((p) => (p >= 100 ? 0 : p + 0.3)),
        300
      );
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  if (!song) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pointer-events-none">
      <div
        className="max-w-5xl mx-auto rounded-2xl shadow-2xl border border-white/10 backdrop-blur-xl overflow-hidden pointer-events-auto"
        style={{ background: "linear-gradient(135deg, #0f172a, #1e293b)" }}
      >
        {/* Progress bar */}
        <div
          className="h-1 cursor-pointer transition-all"
          style={{
            background: `linear-gradient(to right, ${song.color} ${progress}%, #374151 ${progress}%)`,
          }}
          onClick={(e) => {
            const rect = (e.target as HTMLElement).getBoundingClientRect();
            setProgress(((e.clientX - rect.left) / rect.width) * 100);
          }}
        />

        <div className="flex items-center gap-4 px-5 py-3">
          {/* Song info */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Image
              src={song.cover}
              alt={song.title}
              width={44}
              height={44}
              className="rounded-xl object-cover flex-shrink-0"
            />
            <div className="min-w-0">
              <p className="text-white font-semibold text-sm truncate">
                {song.title}
              </p>
              <p className="text-gray-400 text-xs truncate">{song.artist}</p>
            </div>
            <button
              className={`flex-shrink-0 ml-2 transition-colors ${
                liked ? "text-red-400" : "text-gray-600 hover:text-red-400"
              }`}
              onClick={() => onLike(song.id)}
            >
              <HeartIcon filled={liked} />
            </button>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              className="text-gray-400 hover:text-white transition-colors"
              onClick={onPrev}
            >
              <SkipPrevIcon />
            </button>
            <button
              className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95"
              style={{ background: song.color }}
              onClick={onPlayPause}
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button
              className="text-gray-400 hover:text-white transition-colors"
              onClick={onNext}
            >
              <SkipNextIcon />
            </button>
          </div>

          {/* Volume */}
          <div className="hidden md:flex items-center gap-2 flex-1 justify-end">
            <VolumeIcon />
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-20"
              style={{ accentColor: song.color }}
            />
            <span className="text-gray-500 text-xs w-7">{volume}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
