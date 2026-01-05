"use client";

import React, { useState } from "react";
import { Users, Sparkles, ChevronRight, Hash, Loader2, ExternalLink, CheckCircle } from "lucide-react";
import { CliqButton } from "@/components/ui/CliqButton";
import { useCreateGroup } from "@/hooks/useCreateGroup";
import { usePrivyAuth } from "@/hooks/usePrivyAuth";
import { MovementUtils } from "@/lib/movement-client";

interface CliqueCreationProps {
  onComplete: (data: any) => void;
}

export const CliqueCreation: React.FC<CliqueCreationProps> = ({ onComplete }) => {
  const [name, setName] = useState("");
  const [type, setType] = useState<"friend" | "community">("friend");
  const [emoji, setEmoji] = useState("");

  const { authenticated, login, address } = usePrivyAuth();
  const { createGroup, isPending, isSuccess, error, txHash } = useCreateGroup();

  const emojis = ["", "", "", "", "", "", "", ""];

  const handleCreate = async () => {
    if (!name.trim()) return;

    // If not authenticated, prompt login
    if (!authenticated) {
      login();
      return;
    }

    try {
      // Create the group on-chain
      const result = await createGroup(
        name,
        `${emoji} ${type === "friend" ? "Friend Clique" : "Community"} - Created with CliqPay`,
        "Founder" // Creator's nickname
      );

      if (result.success) {
        // Pass data to parent with transaction info
        onComplete({ 
          name, 
          type, 
          emoji, 
          txHash: result.hash,
          address: address,
        });
      }
    } catch (err) {
      console.error("Failed to create group:", err);
    }
  };

  // Success state
  if (isSuccess && txHash) {
    return (
      <div className="flex flex-col items-center max-w-lg mx-auto text-center px-4">
        <div className="mb-8 inline-flex items-center justify-center h-20 w-20 rounded-full bg-neon-emerald/20 border border-neon-emerald/40">
          <CheckCircle className="h-10 w-10 text-neon-emerald" />
        </div>

        <h2 className="text-3xl font-black font-heading mb-4">
          Clique <span className="text-neon-violet">Created!</span>
        </h2>
        
        <p className="text-white/60 mb-6">
          Your clique "{name}" is now live on Movement.
        </p>

        <a 
          href={MovementUtils.getTransactionUrl(txHash)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-neon-cyan text-sm mb-8 hover:underline"
        >
          View on Explorer
          <ExternalLink className="h-4 w-4 ml-1" />
        </a>

        <CliqButton
          variant="neon"
          size="lg"
          className="w-full"
          onClick={() => onComplete({ name, type, emoji, txHash })}
        >
          Continue to Dashboard
          <ChevronRight className="ml-2 h-5 w-5" />
        </CliqButton>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center max-w-lg mx-auto text-center px-4">
      <div className="mb-8 inline-flex items-center space-x-2 rounded-full border border-neon-violet/20 bg-neon-violet/5 px-4 py-1.5 backdrop-blur-md">
        <Sparkles className="h-4 w-4 text-neon-violet" />
        <span className="text-xs font-bold uppercase tracking-widest text-neon-violet">Final Step 4/4</span>
      </div>

      <h2 className="text-3xl font-black font-heading mb-4">Create your <span className="text-neon-violet">first clique.</span></h2>
      <p className="text-white/60 mb-10">This is your core group. Friends, family, or your community. Earn <span className="text-neon-violet font-bold">+50 CliqPoints</span> & the &quot;Founder&quot; badge.</p>

      {/* Error message */}
      {error && (
        <div className="w-full mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
          {error.message}
        </div>
      )}

      <div className="w-full space-y-6 mb-12">
        <div className="text-left">
          <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-3 px-1">Clique Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Napa Trip 2024"
            disabled={isPending}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-bold placeholder:text-white/20 focus:outline-none focus:border-neon-violet/50 focus:ring-4 focus:ring-neon-violet/10 transition-all disabled:opacity-50"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setType("friend")}
            disabled={isPending}
            className={`flex flex-col items-center p-4 rounded-2xl border-2 transition-all disabled:opacity-50 ${
              type === "friend" ? "border-neon-violet bg-neon-violet/5" : "border-white/5 bg-white/5 hover:border-white/20"
            }`}
          >
            <Users className="h-6 w-6 mb-2" />
            <span className="font-bold text-sm">Friend Clique</span>
            <span className="text-[10px] opacity-40 uppercase tracking-tighter">1-10 Members</span>
          </button>
          <button
            onClick={() => setType("community")}
            disabled={isPending}
            className={`flex flex-col items-center p-4 rounded-2xl border-2 transition-all disabled:opacity-50 ${
              type === "community" ? "border-neon-violet bg-neon-violet/5" : "border-white/5 bg-white/5 hover:border-white/20"
            }`}
          >
            <Hash className="h-6 w-6 mb-2" />
            <span className="font-bold text-sm">Community</span>
            <span className="text-[10px] opacity-40 uppercase tracking-tighter">11-50 Members</span>
          </button>
        </div>

        <div className="text-left">
          <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-3 px-1">Choose Vibe (Emoji)</label>
          <div className="flex flex-wrap gap-3 justify-between">
            {emojis.map((e) => (
              <button
                key={e}
                onClick={() => setEmoji(e)}
                disabled={isPending}
                className={`text-2xl p-2 rounded-xl transition-all hover:scale-110 disabled:opacity-50 ${
                  emoji === e ? "bg-white/10 scale-125 shadow-neon-violet/20 shadow-lg" : "grayscale opacity-50 hover:grayscale-0 hover:opacity-100"
                }`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>
      </div>

      <CliqButton
        variant="neon"
        size="lg"
        className="w-full group shadow-[0_0_20px_rgba(217,70,239,0.3)] shadow-neon-violet/40"
        onClick={handleCreate}
        disabled={!name.trim() || isPending}
      >
        {isPending ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin mr-2" />
            Creating on Movement...
          </>
        ) : !authenticated ? (
          <>
            <span>Connect to Create</span>
            <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </>
        ) : (
          <>
            <span>Launch My Clique</span>
            <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </CliqButton>
    </div>
  );
};
