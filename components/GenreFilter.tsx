"use client";

import { GENRES } from "@/lib/data";

type GenreFilterProps = {
  active: string;
  onChange: (genre: string) => void;
};

export default function GenreFilter({ active, onChange }: GenreFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
      {GENRES.map((g) => (
        <button
          key={g}
          onClick={() => onChange(g)}
          className="flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-all"
          style={
            active === g
              ? { background: "#FF6B35", color: "#fff" }
              : { background: "rgba(255,255,255,0.05)", color: "#9ca3af" }
          }
        >
          {g}
        </button>
      ))}
    </div>
  );
}
