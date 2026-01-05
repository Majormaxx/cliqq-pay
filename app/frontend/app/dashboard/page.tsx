"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User, Bell, Briefcase, Settings, Search, Sparkles, X, QrCode } from "lucide-react";
import { CliqPayLogoWhite } from "@/components/ui/CliqPayLogo";
import { CliqCard } from "@/components/ui/CliqCard";
import { CliqueScoreboard } from "@/components/clique/CliqueScoreboard";
import { CliqueFeed } from "@/components/clique/CliqueFeed";
import { MainFAB } from "@/components/clique/MainFAB";
import { UserReputation } from "@/components/clique/UserReputation";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { X402FeatureCard } from "@/components/clique/X402FeatureCard";
import { ProofOfJoyCard } from "@/components/clique/ProofOfJoyCard";
import { RaiseBillModal } from "@/components/clique/RaiseBillModal";
import { GiftModal } from "@/components/clique/GiftModal";
import { PrivyLoginButton, AuthGuard } from "@/components/auth/PrivyLoginButton";
import { usePrivyAuth, useUserDisplayName } from "@/hooks/usePrivyAuth";
import { MovementUtils } from "@/lib/movement-client";
import { WalletAddressCard } from "@/components/wallet/WalletAddressCard";

export default function Dashboard() {
  const router = useRouter();
  const { ready, authenticated, address, login } = usePrivyAuth();
  const displayName = useUserDisplayName();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeModal, setActiveModal] = useState<'none' | 'bill' | 'gift' | 'proof'>('none');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Show onboarding for new authenticated users
  useEffect(() => {
    if (ready && authenticated && !localStorage.getItem('cliqpay_onboarded')) {
      setShowOnboarding(true);
    }
  }, [ready, authenticated]);

  // Loading state
  if (!ready || !isMounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-dark-bg">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-neon-cyan border-t-transparent" />
      </div>
    );
  }

  const handleModalSuccess = (data: any) => {
    console.log(`${activeModal} successful:`, data);
    setActiveModal('none');
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('cliqpay_onboarded', 'true');
    setShowOnboarding(false);
  };

  return (
    <div className="min-h-screen bg-dark-bg pb-32 font-sans text-white">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-cyan/10 blur-[150px]" />
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-neon-violet/10 blur-[150px]" />
      </div>

      {/* Header / Nav */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-dark-bg/60 px-6 py-4 backdrop-blur-xl md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <CliqPayLogoWhite size="sm" />
          
          <div className="flex items-center space-x-4">
             <div className="hidden items-center space-x-2 rounded-full bg-white/5 px-4 py-2 md:flex">
                <Search className="h-4 w-4 text-white/40" />
                <input type="text" placeholder="Search cliques..." className="bg-transparent text-sm font-bold focus:outline-none" />
             </div>

             {authenticated && (
               <>
                 <div className="flex items-center space-x-2 rounded-xl bg-neon-mint/10 px-3 py-1.5 border border-neon-mint/20">
                    <Sparkles className="h-4 w-4 text-neon-mint" />
                    <span className="text-xs font-black text-neon-mint">1,250 pts</span>
                 </div>

                 <button 
                   onClick={() => setActiveModal('gift')}
                   className="relative rounded-xl bg-white/5 p-2 transition-colors hover:bg-white/10"
                 >
                    <div className="h-2 w-2 rounded-full bg-neon-violet animate-pulse absolute -top-1 -right-1" />
                    <Settings className="h-5 w-5 text-white/60" />
                 </button>

                 <button className="relative rounded-xl bg-white/5 p-2 transition-colors hover:bg-white/10">
                    <Bell className="h-5 w-5 text-white/60" />
                    <div className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full border border-dark-bg bg-neon-cyan" />
                 </button>

                 {/* User Avatar with Address */}
                 <div className="flex items-center space-x-2">
                   {address && (
                     <span className="hidden text-xs text-white/40 md:block">
                       {MovementUtils.formatAddress(address)}
                     </span>
                   )}
                   <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-violet p-0.5">
                      <div className="h-full w-full rounded-[9px] bg-dark-bg flex items-center justify-center cursor-pointer">
                         <User className="h-5 w-5 text-white/50" />
                      </div>
                   </div>
                 </div>
               </>
             )}

             {/* Login/Logout Button */}
             <PrivyLoginButton variant="compact" />
          </div>
        </div>
      </header>

      {/* Main Content - Protected by AuthGuard */}
      <AuthGuard>
        <div className="mx-auto mt-8 grid max-w-7xl gap-8 px-6 md:grid-cols-12 md:px-12">
          {/* Left: Feed */}
          <div className="md:col-span-8">
            <div className="mb-6 flex items-center justify-between">
               <div className="flex items-center space-x-4 overflow-x-auto scrollbar-hide">
                  <button className="text-xl font-black font-heading border-b-4 border-neon-cyan pb-1">Activity</button>
                  <button className="text-xl font-black font-heading text-white/30 pb-1 hover:text-white transition-colors">My Cliques</button>
                  <button className="text-xl font-black font-heading text-white/30 pb-1 hover:text-white transition-colors">Requests</button>
               </div>
            </div>
            <CliqueFeed />
          </div>

          {/* Right: Scoreboard & Extras */}
          <div className="space-y-8 md:col-span-4">
            {/* Wallet Address Card - Prominent Position */}
            <WalletAddressCard 
              address={address} 
              label="Your Movement Address"
            />
            
            <UserReputation />
            
            <X402FeatureCard />

            <CliqCard className="border-white/5 bg-gradient-to-br from-neon-violet/10 to-transparent p-4 cursor-pointer hover:scale-[1.02] transition-all" onClick={() => setActiveModal('proof')}>
               <div className="flex items-center space-x-3 mb-2">
                  <div className="h-8 w-8 rounded-lg bg-neon-violet/20 flex items-center justify-center">
                     <QrCode className="h-4 w-4 text-neon-violet" />
                  </div>
                  <h4 className="font-bold text-sm">Latest Proof of Joy</h4>
               </div>
               <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Verify Recent Giveaway</p>
            </CliqCard>
            
            <CliqueScoreboard />
            
            <CliqCard className="border-white/5 bg-gradient-to-br from-white/5 to-transparent">
               <div className="mb-4 flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-xl bg-neon-violet/10 flex items-center justify-center">
                     <Briefcase className="h-5 w-5 text-neon-violet" />
                  </div>
                  <h4 className="font-heading font-black text-lg">Next Reward</h4>
               </div>
               <p className="text-sm text-white/50 mb-4">Complete 3 more settlements this week to unlock the &quot;Speed Demon&quot; badge and 300 pts.</p>
               <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-violet" style={{ width: '66%' }} />
               </div>
               <p className="mt-2 text-[10px] font-black uppercase tracking-widest text-neon-violet">2/3 Challenges Done</p>
            </CliqCard>
          </div>
        </div>

        {/* FAB */}
        <MainFAB onClick={() => setActiveModal('bill')} />
      </AuthGuard>

      {/* Interaction Modals */}
      {activeModal === 'bill' && (
        <RaiseBillModal 
          onClose={() => setActiveModal('none')} 
          onSuccess={handleModalSuccess} 
        />
      )}
      {activeModal === 'gift' && (
        <GiftModal 
          onClose={() => setActiveModal('none')} 
          onSuccess={handleModalSuccess} 
        />
      )}

      {/* Proof of Joy Modal */}
      {activeModal === 'proof' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-dark-bg/90 backdrop-blur-2xl animate-fade-in">
           <div className="w-full max-w-xl relative">
              <button 
                onClick={() => setActiveModal('none')}
                className="absolute -top-4 -right-4 z-[110] p-2 bg-dark-surface border border-white/10 rounded-full hover:bg-white/5 transition-colors"
              >
                 <X className="h-6 w-6 text-white/40" />
              </button>
              <ProofOfJoyCard />
           </div>
        </div>
      )}

      {/* Onboarding Overlay */}
      {showOnboarding && <OnboardingFlow onComplete={handleOnboardingComplete} />}
    </div>
  );
}
