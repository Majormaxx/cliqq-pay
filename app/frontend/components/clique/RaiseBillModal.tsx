"use client";

import React, { useState } from "react";
import { X, Receipt, Users, ChevronRight, DollarSign, Wallet } from "lucide-react";
import { CliqButton } from "@/components/ui/CliqButton";
import { CliqCard } from "@/components/ui/CliqCard";

interface RaiseBillModalProps {
  onClose: () => void;
  onSuccess: (data: any) => void;
}

export const RaiseBillModal: React.FC<RaiseBillModalProps> = ({ onClose, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [splitType, setSplitType] = useState<"even" | "manual">("even");

  const cliques = [
    { id: "1", name: "Napa Trip", emoji: "🍷", members: 6 },
    { id: "2", name: "Roomies", emoji: "🏠", members: 3 },
    { id: "3", name: "The Squad", emoji: "🔥", members: 8 },
  ];

  const handleRaise = () => {
    onSuccess({ amount, description, splitType });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-dark-bg/90 backdrop-blur-2xl animate-fade-in">
      <CliqCard className="w-full max-w-lg border-white/10 p-0 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/5">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-neon-cyan/20 flex items-center justify-center">
              <Receipt className="h-5 w-5 text-neon-cyan" />
            </div>
            <div>
              <h3 className="font-heading font-black text-xl uppercase tracking-tight">Raise a Bill</h3>
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Step {step} of 2</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="h-6 w-6 text-white/40" />
          </button>
        </div>

        <div className="p-8">
          {step === 1 ? (
            <div className="space-y-8 animate-slide-up">
              <div className="text-center">
                <label className="block text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-4">Amount (MOVE)</label>
                <div className="relative inline-block">
                   <input
                     type="number"
                     value={amount}
                     onChange={(e) => setAmount(e.target.value)}
                     placeholder="0.00"
                     className="w-full bg-transparent text-6xl font-black font-heading text-center focus:outline-none placeholder:text-white/5"
                   />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-3">What is this for?</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Sushi Dinner 🍣"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold focus:outline-none focus:border-neon-cyan/50 transition-all"
                />
              </div>

              <CliqButton
                variant="primary"
                size="lg"
                className="w-full"
                disabled={!amount || !description}
                onClick={() => setStep(2)}
              >
                Next: Choose Clique
              </CliqButton>
            </div>
          ) : (
            <div className="space-y-8 animate-slide-up">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Select Clique</label>
                <div className="grid grid-cols-1 gap-3">
                   {cliques.map(clique => (
                     <button
                        key={clique.id}
                        className="flex items-center justify-between p-4 rounded-2xl border border-white/5 bg-white/5 hover:border-neon-cyan/50 hover:bg-neon-cyan/5 transition-all group text-left"
                     >
                        <div className="flex items-center space-x-4">
                           <span className="text-2xl">{clique.emoji}</span>
                           <div>
                              <div className="font-bold text-sm group-hover:text-neon-cyan transition-colors">{clique.name}</div>
                              <div className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{clique.members} members</div>
                           </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-white/20 group-hover:text-neon-cyan transition-all" />
                     </button>
                   ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                 <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-white/40" />
                    <span className="text-sm font-bold">Split Evenly</span>
                 </div>
                 <div className="h-6 w-12 rounded-full bg-neon-cyan p-1 flex items-center justify-end">
                    <div className="h-4 w-4 rounded-full bg-dark-bg" />
                 </div>
              </div>

              <div className="flex space-x-3">
                 <CliqButton variant="ghost" className="flex-1" onClick={() => setStep(1)}>Back</CliqButton>
                 <CliqButton variant="neon" className="flex-[2] shadow-neon-cyan/30" onClick={handleRaise}>
                    Raise {amount} MOVE
                 </CliqButton>
              </div>
            </div>
          )}
        </div>
      </CliqCard>
    </div>
  );
};
