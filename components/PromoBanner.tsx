export default function PromoBanner() {
  return (
    <div
      className="mt-10 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 border border-orange-500/30"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,107,53,0.07), rgba(124,58,237,0.07))",
      }}
    >
      <div className="text-4xl">🎤</div>
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-white font-black text-xl mb-1">
          Promote Your Music
        </h2>
        <p className="text-gray-400 text-sm">
          Get your tracks in front of millions of listeners. Upload, promote,
          and grow your audience today.
        </p>
      </div>
      <button
        className="flex-shrink-0 px-6 py-3 rounded-full font-bold text-white transition-all hover:scale-105 active:scale-95"
        style={{
          background: "linear-gradient(135deg, #FF6B35, #7C3AED)",
        }}
      >
        Get Promoted →
      </button>
    </div>
  );
}
