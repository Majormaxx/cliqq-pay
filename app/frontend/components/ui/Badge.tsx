"use client";

import React from "react";
import { Award, Zap, Shield, Crown, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export type BadgeType = "founder" | "speed" | "legend" | "mvp" | "rising";

interface BadgeProps {
  type: BadgeType;
  className?: string;
  showLabel?: boolean;
}

const badgeConfig = {
  founder: {
    icon: Shield,
    label: "Founder",
    color: "text-neon-cyan",
    bg: "bg-neon-cyan/10",
    border: "border-neon-cyan/30",
    shadow: "shadow-neon-cyan/20",
  },
  speed: {
    icon: Zap,
    label: "Speed Demon",
    color: "text-neon-mint",
    bg: "bg-neon-mint/10",
    border: "border-neon-mint/30",
    shadow: "shadow-neon-mint/20",
  },
  legend: {
    icon: Crown,
    label: "The Legend",
    color: "text-neon-gold",
    bg: "bg-neon-gold/10",
    border: "border-neon-gold/30",
    shadow: "shadow-neon-gold/20",
  },
  mvp: {
    icon: Award,
    label: "Clique MVP",
    color: "text-neon-violet",
    bg: "bg-neon-violet/10",
    border: "border-neon-violet/30",
    shadow: "shadow-neon-violet/20",
  },
  rising: {
    icon: Star,
    label: "Rising Star",
    color: "text-white",
    bg: "bg-white/10",
    border: "border-white/20",
    shadow: "shadow-white/10",
  },
};

export const CliqBadge: React.FC<BadgeProps> = ({ type, className, showLabel = true }) => {
  const config = badgeConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "inline-flex items-center space-x-1.5 rounded-full border px-2 py-0.5 backdrop-blur-md transition-all hover:scale-110",
        config.bg,
        config.border,
        config.shadow,
        "shadow-lg",
        className
      )}
      title={config.label}
    >
      <Icon className={cn("h-3 w-3", config.color)} />
      {showLabel && (
        <span className={cn("text-[9px] font-black uppercase tracking-widest", config.color)}>
          {config.label}
        </span>
      )}
    </div>
  );
};
