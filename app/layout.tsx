import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Waveland – Discover & Promote Music",
  description:
    "The home for discovering trending Afrobeats, Afropop, Highlife, Trap and more. Promote your music to millions.",
  openGraph: {
    title: "Waveland",
    description: "Discover & promote the hottest tracks.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
