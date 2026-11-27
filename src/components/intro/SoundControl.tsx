"use client";

import { Volume2, VolumeX } from "lucide-react";

interface SoundControlProps {
  muted: boolean;
  onToggle: () => void;
}

export function SoundControl({ muted, onToggle }: SoundControlProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={muted ? "Unmute intro audio" : "Mute intro audio"}
      className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-black/75 px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:border-white/60 hover:bg-white/10"
    >
      {muted ? <VolumeX className="h-4 w-4 text-[#B3B3B3]" /> : <Volume2 className="h-4 w-4 text-[#E50914]" />}
      <span>{muted ? "Sound Off" : "Sound On"}</span>
    </button>
  );
}
