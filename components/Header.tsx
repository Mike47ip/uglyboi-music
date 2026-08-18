"use client";

import { SearchIcon } from "./Icons";

type HeaderProps = {
  search: string;
  onSearchChange: (val: string) => void;
};

export default function Header({ search, onSearchChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 backdrop-blur-xl bg-surface-overlay">
      <div className="max-w-6xl mx-auto flex items-center gap-4 px-4 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center text-lg"
            style={{
              background: "linear-gradient(135deg, #FF6B35, #7C3AED)",
            }}
          >
            🎵
          </div>
          <span className="text-white font-black text-xl tracking-tight">
            ARMSTRONG
          </span>
        </div>

        {/* Search */}
        <div className="flex-1 relative max-w-sm mx-auto">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
            <SearchIcon />
          </div>
          <input
            type="text"
            className="w-full pl-9 pr-4 py-2 rounded-full text-sm text-white placeholder-gray-500 bg-white/5 border border-white/10 focus:outline-none focus:border-white/30 transition-colors"
            placeholder="Search songs or artists…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6 ml-auto">
          {["Charts", "Artists", "Upload"].map((n) => (
            <button
              key={n}
              className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
              {n}
            </button>
          ))}
          <button
            className="px-4 py-2 rounded-full text-sm font-bold text-white"
            style={{
              background: "linear-gradient(135deg, #FF6B35, #7C3AED)",
            }}
          >
            Sign Up
          </button>
        </nav>
      </div>
    </header>
  );
}
