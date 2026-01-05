"use client";

import React from "react";
import { QrCode, ShieldCheck, Share2, CheckCircle2, Trophy, Clock } from "lucide-react";
import { CliqCard } from "@/components/ui/CliqCard";

export const ProofOfJoyCard: React.FC = () => {
  const txHash = "0x" + Math.random().toString(16).slice(2, 64);
  const winners = ["@Alex_T", "@Jessica_M", "@Pat_X"];

  return (
    <CliqCard className="border-neon-violet/20 bg-neon-violet/5 p-8 relative overflow-hidden group">
      {/* Background Decor */}
      <div className="absolute -top-10 -right-10 h-40 w-40 bg-neon-violet/10 blur-[60px] rounded-full" />
      
      <div className="relative z-10 text-center">
        <div className="mb-6 inline-flex items-center space-x-2 rounded-full border border-neon-violet/30 bg-neon-violet/10 px-4 py-1.5 shadow-lg shadow-neon-violet/20">
          <Trophy className="h-4 w-4 text-neon-violet" />
          <span className="text-xs font-black uppercase tracking-[0.2em] text-neon-violet">Proof of Joy</span>
        </div>

        <h3 className="font-heading font-black text-3xl mb-2 italic">Giveaway Verified</h3>
        <p className="text-sm text-white/40 mb-8 uppercase tracking-widest font-bold">Immutably stored on Movement</p>

        {/* The QR Code Placeholder */}
        <div className="mx-auto mb-8 h-48 w-48 rounded-3xl bg-white p-4 shadow-2xl relative group-hover:scale-105 transition-transform duration-500">
           <div className="h-full w-full bg-dark-bg rounded-xl flex items-center justify-center border-4 border-dark-bg">
              <QrCode className="h-32 w-32 text-white opacity-90" />
           </div>
           <div className="absolute -bottom-3 -right-3 h-10 w-10 bg-neon-violet rounded-xl flex items-center justify-center shadow-lg shadow-neon-violet/50 border-4 border-white">
              <CheckCircle2 className="h-5 w-5 text-white" />
           </div>
        </div>

        <div className="space-y-4 text-left max-w-xs mx-auto mb-8">
           <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Winners</span>
              <span className="text-xs font-bold text-neon-violet">{winners.join(", ")}</span>
           </div>
           <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Total Distributed</span>
              <span className="text-xs font-bold">450 MOVE</span>
           </div>
           <div className="flex items-center justify-between py-2 border-b border-white/5">
              <div className="flex items-center space-x-2">
                 <Clock className="h-3 w-3 text-white/20" />
                 <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">Timestamp</span>
              </div>
              <span className="text-xs font-bold">Dec 30, 01:51 AM</span>
           </div>
        </div>

        <div className="p-3 rounded-2xl bg-white/5 border border-white/5 mb-8 overflow-hidden">
           <div className="text-[9px] font-black text-white/20 uppercase tracking-widest mb-1 text-left">Movement TX Hash</div>
           <div className="text-[10px] font-mono text-neon-mint truncate">{txHash}</div>
        </div>

        <div className="flex space-x-4">
           <button className="flex-1 flex items-center justify-center space-x-2 rounded-2xl bg-white/5 py-4 border border-white/10 hover:bg-white/10 transition-colors text-xs font-black uppercase tracking-widest">
              <ShieldCheck className="h-4 w-4 text-neon-cyan" />
              <span>Verify Data</span>
           </button>
           <button className="flex-1 flex items-center justify-center space-x-2 rounded-2xl bg-neon-gradient py-4 shadow-neon-violet/30 hover:scale-105 transition-all text-xs font-black uppercase tracking-widest text-white">
              <Share2 className="h-4 w-4" />
              <span>Share Card</span>
           </button>
        </div>
      </div>
    </CliqCard>
  );
};
