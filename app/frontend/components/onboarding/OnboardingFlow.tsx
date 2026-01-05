"use client";

import React, { useState } from "react";
import { SocialSync } from "./SocialSync";
import { CliqueCreation } from "./CliqueCreation";
import { CliqCard } from "@/components/ui/CliqCard";

export const OnboardingFlow: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(3);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-dark-bg/80 backdrop-blur-xl">
      <CliqCard className="w-full max-w-xl border-white/10 p-8 glass-dark animate-fade-in shadow-2xl">
        {step === 3 && (
          <SocialSync onNext={() => setStep(4)} />
        )}
        {step === 4 && (
          <CliqueCreation onComplete={(data) => {
            console.log("Clique created:", data);
            onComplete();
          }} />
        )}
      </CliqCard>
    </div>
  );
};
