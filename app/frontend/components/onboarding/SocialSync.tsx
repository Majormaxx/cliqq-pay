"use client";

import React, { useState } from "react";
import { Twitter, Mail, MessageSquare, Phone, CheckCircle2, Sparkles, ChevronRight } from "lucide-react";
import { CliqButton } from "@/components/ui/CliqButton";
import { CliqCard } from "@/components/ui/CliqCard";

interface SocialSyncProps {
  onNext: () => void;
}

export const SocialSync: React.FC<SocialSyncProps> = ({ onNext }) => {
  const [synced, setSynced] = useState<string[]>([]);

  const syncOptions = [
    { id: "twitter", name: "Twitter / X", icon: Twitter, color: "hover:text-[#1DA1F2]" },
    { id: "google", name: "Google / Gmail", icon: Mail, color: "hover:text-[#EA4335]" },
    { id: "discord", name: "Discord", icon: MessageSquare, color: "hover:text-[#5865F2]" },
    { id: "contacts", name: "Phone Contacts", icon: Phone, color: "hover:text-neon-mint" },
  ];

  const toggleSync = (id: string) => {
    if (synced.includes(id)) {
      setSynced(synced.filter((s) => s !== id));
    } else {
      setSynced([...synced, id]);
    }
  };

  return (
    <div className="flex flex-col items-center max-w-lg mx-auto text-center px-4">
      <div className="mb-8 inline-flex items-center space-x-2 rounded-full border border-neon-mint/20 bg-neon-mint/5 px-4 py-1.5 backdrop-blur-md">
        <Sparkles className="h-4 w-4 text-neon-mint" />
        <span className="text-xs font-bold uppercase tracking-widest text-neon-mint">Onboarding Step 3/4</span>
      </div>

      <h2 className="text-3xl font-black font-heading mb-4">Let&apos;s find <span className="text-neon-cyan">your friends.</span></h2>
      <p className="text-white/60 mb-10">Connect your socials to see who&apos;s already on Cliqpay. You&apos;ll earn <span className="text-neon-mint font-bold">+20 CliqPoints</span> for finishing your profile!</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-12">
        {syncOptions.map((option) => (
          <CliqCard
            key={option.id}
            onClick={() => toggleSync(option.id)}
            className={`cursor-pointer border-white/5 transition-all duration-300 hover:scale-[1.02] ${
              synced.includes(option.id) ? "border-neon-mint/50 bg-neon-mint/5" : "hover:border-white/20"
            }`}
          >
            <div className={`flex items-center justify-between ${option.color}`}>
              <div className="flex items-center space-x-3">
                <option.icon className="h-6 w-6" />
                <span className="font-bold text-sm tracking-tight">{option.name}</span>
              </div>
              {synced.includes(option.id) && <CheckCircle2 className="h-5 w-5 text-neon-mint animate-fade-in" />}
            </div>
          </CliqCard>
        ))}
      </div>

      {synced.length > 0 && (
        <div className="mb-8 animate-fade-in text-sm font-semibold text-neon-mint">
             ✨ 14 of your friends found on Cliqpay!
        </div>
      )}

      <CliqButton variant="neon" size="lg" className="w-full group" onClick={onNext}>
        <span>Continue to My First Clique</span>
        <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
      </CliqButton>
    </div>
  );
};
