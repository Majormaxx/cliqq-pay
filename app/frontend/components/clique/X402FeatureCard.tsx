"use client";

import React from "react";
import { Cpu, Zap, ArrowRight, Layers } from "lucide-react";
import { CliqCard } from "@/components/ui/CliqCard";

export const X402FeatureCard: React.FC = () => {
  return (
    <CliqCard className="border-neon-cyan/20 bg-gradient-to-br from-neon-cyan/10 to-transparent p-6 overflow-hidden relative group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
         <Layers className="h-24 w-24 text-neon-cyan" />
      </div>
      
      <div className="relative z-10">
        <div className="mb-4 inline-flex items-center space-x-2 rounded-full border border-neon-cyan/20 bg-neon-cyan/5 px-3 py-1 backdrop-blur-md">
          <Cpu className="h-3 w-3 text-neon-cyan" />
          <span className="text-[9px] font-black uppercase tracking-widest text-neon-cyan">Future Roadmap</span>
        </div>

        <h3 className="font-heading font-black text-2xl mb-2 tracking-tight">x402 Integration</h3>
        <p className="text-sm text-white/60 mb-6 leading-relaxed">
          The first Move-native Account Abstraction standard. Upcoming integration will enable <span className="text-white font-bold">gas-free clique operations</span> and social recovery.
        </p>

        <div className="grid grid-cols-2 gap-4 mb-6">
           <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
              <div className="text-[10px] font-black text-neon-cyan uppercase tracking-widest mb-1">Standard</div>
              <div className="text-xs font-bold text-white/40">Move-Native AA</div>
           </div>
           <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
              <div className="text-[10px] font-black text-neon-cyan uppercase tracking-widest mb-1">Status</div>
              <div className="text-xs font-bold text-white/40">Researching</div>
           </div>
        </div>

        <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-neon-cyan transition-colors">
           <span>Read Pitch Deck</span>
           <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </CliqCard>
  );
};
