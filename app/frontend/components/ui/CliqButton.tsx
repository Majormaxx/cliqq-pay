"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CliqButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "neon" | "danger" | "ghost";
  size?: "sm" | "md" | "lg" | "xl";
  loading?: boolean;
}

export const CliqButton: React.FC<CliqButtonProps> = ({
  variant = "primary",
  size = "md",
  loading,
  className,
  children,
  ...props
}) => {
  const baseStyles = "btn-base font-heading transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-pro-blue text-white shadow-[0_4px_12px_rgba(0,102,204,0.3)] hover:shadow-[0_6px_16px_rgba(0,102,204,0.4)] dark:bg-neon-cyan dark:text-dark-bg dark:shadow-neon-cyan/40 dark:hover:shadow-neon-cyan/60 dark:hover:scale-[1.02]",
    secondary: "border-2 border-pro-blue text-pro-blue hover:bg-pro-blue/5 dark:border-neon-cyan dark:text-neon-cyan dark:hover:bg-neon-cyan/10",
    neon: "bg-neon-gradient text-white shadow-neon-violet/40 hover:shadow-neon-violet/60 hover:scale-[1.05] dark:shadow-neon-violet/20",
    danger: "bg-pro-red text-white shadow-pro-red/30 hover:bg-pro-red/90 dark:bg-neon-coral dark:text-dark-bg",
    ghost: "bg-transparent hover:bg-[var(--secondary-bg)]/10 text-[var(--text-primary)]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
};
