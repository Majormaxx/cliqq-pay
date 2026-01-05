"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CliqCardProps {
  children: React.ReactNode;
  className?: string;
  status?: "pending" | "approved" | "settled" | "default";
  glass?: boolean;
  onClick?: () => void;
}

export const CliqCard: React.FC<CliqCardProps> = ({
  children,
  className,
  status = "default",
  glass = true,
  onClick,
}) => {
  const statusStyles = {
    default: "border-transparent",
    pending: "border-neon-gold animate-pulse shadow-[0_0_10px_rgba(255,184,0,0.3)]",
    approved: "border-neon-mint shadow-[0_0_10px_rgba(0,255,136,0.3)]",
    settled: "border-neon-cyan shadow-[0_0_10px_rgba(0,212,255,0.3)]",
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "relative rounded-3xl border-2 p-6 transition-all duration-300",
        glass ? "glass-dark" : "bg-dark-surface",
        statusStyles[status],
        className
      )}
    >
      {children}
    </div>
  );
};
