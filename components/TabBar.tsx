"use client";

import { TABS, type Tab } from "@/lib/data";

type TabBarProps = {
  active: Tab;
  onChange: (tab: Tab) => void;
};

export default function TabBar({ active, onChange }: TabBarProps) {
  return (
    <div
      className="flex gap-1 mb-6 p-1 rounded-xl w-fit overflow-x-auto scrollbar-none"
      style={{ background: "rgba(255,255,255,0.05)" }}
    >
      {TABS.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className="px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap"
          style={
            active === key
              ? { background: "#FF6B35", color: "#fff" }
              : { color: "#6b7280" }
          }
        >
          {label}
        </button>
      ))}
    </div>
  );
}
