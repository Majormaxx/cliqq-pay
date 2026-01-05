"use client";

import React, { useState } from "react";
import { X, Gift, Sparkles, ChevronRight, Dices, Users, MessageSquare } from "lucide-react";
import { CliqButton } from "@/components/ui/CliqButton";
import { CliqCard } from "@/components/ui/CliqCard";

interface GiftModalProps {
  onClose: () => void;
  onSuccess: (data: any) => void;
}

export const GiftModal: React.FC<GiftModalProps> = ({ onClose, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState("");
  const [giftType, setGiftType] = useState<"even" | "mystery">("even");
  const [message, setMessage] = useState("");

  const handleSend = () => {
    onSuccess({ amount, giftType, message });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-dark-bg/90 backdrop-blur-2xl animate-fade-in">
      <CliqCard className="w-full max-w-lg border-white/10 p-0 overflow-hidden shadow-[0_0_50px_rgba(217,70,239,0.3)]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/5">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-neon-violet/20 flex items-center justify-center">
              <Gift className="h-5 w-5 text-neon-violet" />
            </div>
            <div>
              <h3 className="font-heading font-black text-xl uppercase tracking-tight">Send a Gift</h3>
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Mystery Box Mode</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="h-6 w-6 text-white/40" />
          </button>
        </div>

        <div className="p-8">
          {step === 1 ? (
            <div className="space-y-8 animate-slide-up">
              <div className="grid grid-cols-2 gap-4">
                 <button 
                   onClick={() => setGiftType("even")}
                   className={`flex flex-col items-center p-6 rounded-3xl border-2 transition-all ${
                     giftType === "even" ? "border-neon-violet bg-neon-violet/5 scale-[1.02]" : "border-white/5 bg-white/5 opacity-50 gray"
                   }`}
                 >
                    <Users className="h-8 w-8 mb-3" />
                    <span className="font-bold text-sm">Split Evenly</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-40 mt-1">Standard</span>
                 </button>
                 <button 
                   onClick={() => setGiftType("mystery")}
                   className={`flex flex-col items-center p-6 rounded-3xl border-2 transition-all ${
                     giftType === "mystery" ? "border-neon-violet bg-neon-violet/5 scale-[1.02] shadow-[0_0_20px_rgba(217,70,239,0.2)]" : "border-white/5 bg-white/5 opacity-50"
                   }`}
                 >
                    <Dices className="h-8 w-8 mb-3 text-neon-violet" />
                    <span className="font-bold text-sm">Mystery Box</span>
                    <span className="text-[10px] uppercase tracking-widest text-neon-violet font-bold mt-1">Randomized</span>
                 </button>
              </div>

              <div className="text-center">
                <label className="block text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-4">Total Gift Amount (MOVE)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-transparent text-6xl font-black font-heading text-center focus:outline-none placeholder:text-white/5"
                />
              </div>

              <CliqButton
                variant="neon"
                size="lg"
                className="w-full"
                disabled={!amount}
                onClick={() => setStep(2)}
              >
                Continue to Message
              </CliqButton>
            </div>
          ) : (
            <div className="space-y-8 animate-slide-up">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Add a Personal Note</label>
                <div className="relative">
                   <textarea
                     value={message}
                     onChange={(e) => setMessage(e.target.value)}
                     placeholder="Happy Holidays! 🎄"
                     rows={4}
                     className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold focus:outline-none focus:border-neon-violet/50 transition-all resize-none"
                   />
                   <div className="absolute bottom-4 right-4 text-[10px] font-bold text-white/20 uppercase">
                      +15 CliqPoints for gifting
                   </div>
                </div>
              </div>

              <div className="flex space-x-3">
                 <CliqButton variant="ghost" className="flex-1" onClick={() => setStep(1)}>Back</CliqButton>
                 <CliqButton variant="neon" className="flex-[2] shadow-neon-violet/30 group" onClick={handleSend}>
                    <Sparkles className="mr-2 h-5 w-5 animate-pulse" />
                    <span>Send {giftType === 'mystery' ? 'Mystery' : 'Gift'}</span>
                 </CliqButton>
              </div>
              
              <p className="text-center text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">
                 Powered by Movement Network
              </p>
            </div>
          )}
        </div>
      </CliqCard>
    </div>
  );
};
