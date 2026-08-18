# 🎵 Waveland

> Discover & promote the hottest music.

## Project Structure

```
waveland/
├── app/
│   ├── globals.css       # Tailwind base + custom animations
│   ├── layout.tsx        # Root layout + metadata
│   └── page.tsx          # Main page (all state lives here)
├── components/
│   ├── Header.tsx        # Sticky nav + search bar
│   ├── HeroFeatured.tsx  # Big featured track hero section
│   ├── GenreFilter.tsx   # Horizontal genre pill filters
│   ├── TabBar.tsx        # Discover / Trending / New / Promoted tabs
│   ├── SongGrid.tsx      # Responsive 2-4 column grid
│   ├── SongCard.tsx      # Individual song card with hover play
│   ├── Player.tsx        # Sticky bottom audio player
│   ├── PromoBanner.tsx   # Artist promotion CTA
│   ├── WaveBar.tsx       # Animated equalizer bars
│   └── Icons.tsx         # All SVG icons
├── lib/
│   └── data.ts           # Song data, types, genre/tab lists
├── next.config.mjs
├── tailwind.config.ts
└── vercel.json
```

## Deploy to Vercel in 60 seconds

### Option A — Vercel CLI
```bash
npm i -g vercel
cd waveland
npm install
vercel
```

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo → Vercel auto-detects Next.js
4. Click **Deploy** — done ✅

## Local Development

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Unsplash** for cover art (swap with real assets)
