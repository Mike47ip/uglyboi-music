"use client";

import { useState } from "react";
import { SONGS, type Song, type Tab } from "@/lib/data";
import Header from "@/components/Header";
import HeroFeatured from "@/components/HeroFeatured";
import GenreFilter from "@/components/GenreFilter";
import TabBar from "@/components/TabBar";
import SongGrid from "@/components/SongGrid";
import PromoBanner from "@/components/PromoBanner";
import Player from "@/components/Player";

export default function Home() {
  const [playing, setPlaying] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [genre, setGenre] = useState("All");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<Tab>("discover");

  const featured =
    SONGS.find((s) => s.promoted && s.trending) ?? SONGS[0];

  const filtered = SONGS.filter((s) => {
    const matchGenre = genre === "All" || s.genre === genre;
    const matchSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.artist.toLowerCase().includes(search.toLowerCase());
    return matchGenre && matchSearch;
  });

  const tabSongs: Record<Tab, Song[]> = {
    discover: filtered,
    trending: filtered.filter((s) => s.trending),
    new: filtered.filter((s) => s.isNew),
    promoted: filtered.filter((s) => s.promoted),
  };

  function handlePlay(song: Song) {
    if (playing?.id === song.id) {
      setIsPlaying((p) => !p);
    } else {
      setPlaying(song);
      setIsPlaying(true);
    }
  }

  function handleLike(id: number) {
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function handleNext() {
    const idx = SONGS.findIndex((s) => s.id === playing?.id);
    const next = SONGS[(idx + 1) % SONGS.length];
    setPlaying(next);
    setIsPlaying(true);
  }

  function handlePrev() {
    const idx = SONGS.findIndex((s) => s.id === playing?.id);
    const prev = SONGS[(idx - 1 + SONGS.length) % SONGS.length];
    setPlaying(prev);
    setIsPlaying(true);
  }

  return (
    <>
      <Header search={search} onSearchChange={setSearch} />

      <main className="max-w-6xl mx-auto px-4 pt-8 pb-36">
        <HeroFeatured
          song={featured}
          isPlaying={playing?.id === featured.id && isPlaying}
          onPlay={handlePlay}
        />

        <GenreFilter active={genre} onChange={setGenre} />
        <TabBar active={tab} onChange={setTab} />

        <SongGrid
          songs={tabSongs[tab]}
          playingId={playing?.id ?? null}
          isPlaying={isPlaying}
          onPlay={handlePlay}
          liked={liked}
          onLike={handleLike}
        />

        <PromoBanner />
      </main>

      <Player
        song={playing}
        isPlaying={isPlaying}
        onPlayPause={() => setIsPlaying((p) => !p)}
        onNext={handleNext}
        onPrev={handlePrev}
        liked={playing ? liked.has(playing.id) : false}
        onLike={handleLike}
      />
    </>
  );
}
