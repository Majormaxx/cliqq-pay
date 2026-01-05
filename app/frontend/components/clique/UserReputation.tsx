"use client";

import React from "react";
import { Zap, Activity, ShieldCheck, Flame } from "lucide-react";
import { CliqCard } from "@/components/ui/CliqCard";
import { CliqBadge } from "@/components/ui/Badge";

export const UserReputation: React.FC = () => {
  return (
    <div className="space-y-6">
      <CliqCard className="border-neon-mint/20 bg-neon-mint/5 overflow-hidden group">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-neon-mint/20 flex items-center justify-center animate-pulse">
              <Zap className="h-5 w-5 text-neon-mint" />
            </div>
            <div>
              <h4 className="font-heading font-black text-lg tracking-tight">Movement Speed</h4>
              <p className="text-[10px] text-neon-mint font-bold uppercase tracking-widest">Supersonic</p>
            </div>
          </div>
          <div className="text-right">
             <div className="text-2xl font-black font-heading text-white">1.4h</div>
             <div className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Avg. Settle</div>
          </div>
        </div>

        {/* Velocity Indicator */}
        <div className="relative h-4 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
           <div className="absolute inset-y-0 left-0 bg-neon-mint shadow-[0_0_15px_rgba(0,255,136,0.5)] transition-all duration-1000 group-hover:w-[85%]" style={{ width: '82%' }} />
           <div className="absolute inset-0 flex items-center justify-around">
              {[...Array(10)].map((_, i) => <div key={i} className="h-1 w-px bg-white/10" />)}
           </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
           <div className="flex items-center space-x-2">
              <Flame className="h-4 w-4 text-orange-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white/50">8 Day Streak</span>
           </div>
           <span className="text-[10px] font-black uppercase tracking-widest text-neon-mint">+5% Points Boost</span>
        </div>
      </CliqCard>

      <div className="px-2 space-y-4">
        <h3 className="text-xs font-black text-white/30 uppercase tracking-[0.2em]">Your Badges</h3>
        <div className="flex flex-wrap gap-2">
           <CliqBadge type="founder" />
           <CliqBadge type="speed" />
           <CliqBadge type="legend" className="opacity-40 grayscale" />
           <CliqBadge type="mvp" className="opacity-40 grayscale" />
        </div>
        <button className="text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">View All Collections →</button>
      </div>

      <CliqCard className="border-white/5 bg-white/5 p-4 flex items-center justify-between">
         <div className="flex items-center space-x-3">
            <ShieldCheck className="h-5 w-5 text-neon-cyan" />
            <span className="text-xs font-bold">Reputation Score</span>
         </div>
         <span className="font-black text-neon-cyan">94/100</span>
      </CliqCard>
    </div>
  );
};
