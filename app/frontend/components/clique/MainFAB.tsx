"use client";

import React from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface MainFABProps {
  onClick: () => void;
  pulse?: boolean;
}

export const MainFAB: React.FC<MainFABProps> = ({ onClick, pulse = true }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "fixed bottom-8 right-8 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-neon-gradient text-white shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 shadow-neon-violet/40",
        pulse && "animate-pulse"
      )}
    >
      <div className="absolute inset-0 rounded-full bg-neon-violet animate-ping opacity-20" />
      <Plus className="h-8 w-8" />
    </button>
  );
};
