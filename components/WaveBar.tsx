"use client";

const HEIGHTS = [3, 5, 7, 4, 6, 8, 5, 3];

type WaveBarProps = {
  active: boolean;
  color: string;
  className?: string;
};

export default function WaveBar({ active, color, className = "" }: WaveBarProps) {
  return (
    <div className={`flex items-end gap-0.5 h-4 ${className}`}>
      {HEIGHTS.map((h, i) => (
        <div
          key={i}
          className="w-0.5 rounded-full transition-all duration-300"
          style={{
            height: active ? `${h}px` : "3px",
            backgroundColor: active ? color : "#374151",
            animation: active
              ? `wave ${0.5 + i * 0.08}s ease-in-out infinite alternate`
              : "none",
          }}
        />
      ))}
    </div>
  );
}
