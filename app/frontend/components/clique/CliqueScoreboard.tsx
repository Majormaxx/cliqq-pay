"use client";

import React from "react";
import { TrendingUp, Award, Zap, Heart, Ghost, ChevronUp } from "lucide-react";
import { CliqCard } from "@/components/ui/CliqCard";

interface Member {
  id: string;
  name: string;
  score: number;
  rank: number;
  title: string;
  avatar?: string;
  isGhost?: boolean;
}

const mockMembers: Member[] = [
  { id: "1", name: "Alex_T", score: 8420, rank: 1, title: "The Legend" },
  { id: "2", name: "Jordan_L", score: 7150, rank: 2, title: "The Generous" },
  { id: "3", name: "Pat_X", score: 6890, rank: 3, title: "The Reliable" },
  { id: "4", name: "Jessica_M", score: 6200, rank: 4, title: "Rising Star" },
  { id: "99", name: "TheGhost", score: 100, rank: 12, title: "The Ghost", isGhost: true },
];

export const CliqueScoreboard: React.FC = () => {
  return (
    <CliqCard className="w-full bg-dark-surface border-white/5 overflow-hidden p-0">
      <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
        <div className="flex items-center space-x-3">
          <TrendingUp className="h-5 w-5 text-neon-cyan" />
          <h3 className="font-heading font-black text-xl tracking-tight uppercase">Scoreboard</h3>
        </div>
        <div className="flex items-center space-x-2 rounded-full bg-neon-cyan/10 px-3 py-1 text-[10px] font-black text-neon-cyan uppercase tracking-widest border border-neon-cyan/20">
            <Zap className="h-3 w-3 animate-pulse" />
            <span>&lt;1s Finality</span>
        </div>
      </div>

      <div className="divide-y divide-white/5">
        {mockMembers.map((member) => {
          const isTop3 = member.rank <= 3;
          const auraClass = 
            member.rank === 1 ? "shadow-neon-gold/40 border-neon-gold" :
            member.rank === 2 ? "shadow-white/20 border-white/50" :
            member.rank === 3 ? "shadow-orange-400/20 border-orange-400/50" : "border-white/10";
            
          const ringColor = 
            member.rank === 1 ? "text-neon-gold" :
            member.rank === 2 ? "text-white/70" :
            member.rank === 3 ? "text-orange-400/70" : "text-white/20";

          return (
            <div 
              key={member.id} 
              className={`flex items-center justify-between p-4 transition-all duration-300 ${
                member.isGhost ? "opacity-30 grayscale hover:opacity-100 hover:grayscale-0" : "hover:bg-white/5"
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className={`h-12 w-12 rounded-full border-2 p-0.5 flex items-center justify-center transition-all ${auraClass} ${isTop3 ? 'shadow-lg' : ''}`}>
                    <div className="h-full w-full rounded-full bg-dark-bg/50 flex items-center justify-center overflow-hidden">
                       {member.isGhost ? <Ghost className="h-6 w-6 text-white/50" /> : <span className="font-black text-xs">{member.name[0]}</span>}
                    </div>
                  </div>
                  {isTop3 && (
                    <div className="absolute -top-1 -right-1 rounded-full bg-dark-bg p-0.5">
                       <Award className={`h-4 w-4 ${ringColor}`} />
                    </div>
                  )}
                </div>

                <div>
                   <div className="flex items-center space-x-2">
                     <span className={`font-bold tracking-tight ${member.isGhost ? 'italic' : ''}`}>@{member.name}</span>
                     {member.rank === 1 && <div className="h-1.5 w-1.5 rounded-full bg-neon-gold animate-pulse" />}
                   </div>
                   <div className={`text-[10px] uppercase tracking-widest font-bold ${ringColor}`}>{member.title}</div>
                </div>
              </div>

              <div className="text-right">
                <div className="font-heading font-black text-lg tracking-tighter text-white">{member.score.toLocaleString()}</div>
                <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest">CliqPoints</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 bg-white/5">
         <CliqCard className="bg-neon-cyan/5 border-neon-cyan/20 p-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                   <div className="h-8 w-8 rounded-full bg-neon-cyan/20 flex items-center justify-center">
                      <ChevronUp className="h-4 w-4 text-neon-cyan" />
                   </div>
                   <div>
                      <div className="text-xs font-bold text-white/60">Your Position</div>
                      <div className="text-sm font-black">4th Place <span className="text-neon-mint text-xs ml-1">+220 pts to 3rd</span></div>
                   </div>
                </div>
                <button className="text-[10px] font-black uppercase tracking-widest text-neon-cyan hover:underline">Settle Now</button>
            </div>
         </CliqCard>
         <p className="mt-3 text-[9px] text-center font-bold text-white/20 uppercase tracking-[0.2em]">
            Rankings update instantly via Movement Events
         </p>
      </div>
    </CliqCard>
  );
};
