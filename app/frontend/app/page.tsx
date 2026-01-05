"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Users, ArrowRight, Zap, Shield, Heart } from "lucide-react";
import { CliqPayLogoWhite } from "@/components/ui/CliqPayLogo";
import { CliqButton } from "@/components/ui/CliqButton";
import { CliqCard } from "@/components/ui/CliqCard";
import { WalletSelector } from "@/components/auth/WalletSelector";
import { useCliqPayWallet } from "@/hooks/useCliqPayWallet";

export default function LandingPage() {
  const router = useRouter();
  const { isConnected } = useCliqPayWallet();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    if (isConnected) {
      router.push("/dashboard");
    }
  }, [isConnected, router]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-dark-bg font-sans selection:bg-neon-cyan/30">
      {/* Dynamic Background Elements */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -left-[10%] top-[10%] h-[500px] w-[500px] rounded-full bg-neon-cyan/10 blur-[120px] animate-pulse" />
        <div className="absolute -right-[10%] bottom-[10%] h-[500px] w-[500px] rounded-full bg-neon-violet/10 blur-[120px] animate-pulse" />
      </div>

      {/* Header */}
      <header className="relative z-50 flex items-center justify-between px-6 py-6 md:px-12">
        <CliqPayLogoWhite size="md" />
        <div className="hidden items-center space-x-8 md:flex">
          <a href="#" className="text-sm font-semibold text-white/60 hover:text-white transition-colors">Features</a>
          <a href="#" className="text-sm font-semibold text-white/60 hover:text-white transition-colors">Safety</a>
          <CliqButton variant="ghost" size="sm" onClick={() => router.push('/about')}>About</CliqButton>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center px-6 pt-20 pb-32 text-center md:px-12 md:pt-32">
        <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-6 inline-flex items-center space-x-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
            <Zap className="h-4 w-4 text-neon-mint" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/80">Instagram meets Stripe</span>
          </div>

          <h1 className="text-balance font-heading text-5xl font-black leading-[1.1] tracking-tight text-white md:text-8xl">
            Instant payments <br />
            <span className="bg-neon-gradient bg-clip-text text-transparent">with your clique.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-balance text-lg font-medium text-white/60 md:text-xl">
            No awkward IOUs, no hidden fees, pure social trust. The Social-Finance app built for viral growth and frictionless onboarding.
          </p>

          <div className="mt-12 flex flex-col items-center justify-center space-y-6">
            <div className="w-full max-w-md">
              <CliqCard className="border-white/10 p-2 glass">
                 <div className="rounded-2xl bg-dark-bg/40 p-6">
                    <h3 className="mb-6 text-xl font-bold">Get Started</h3>
                    <WalletSelector />
                 </div>
              </CliqCard>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-dark-bg bg-dark-surface p-0.5">
                    <div className={`h-full w-full rounded-full bg-gradient-to-br from-white/10 to-white/5`} />
                  </div>
                ))}
              </div>
              <p className="text-sm font-semibold text-white/40">
                <span className="text-neon-mint">12 of your friends</span> are already here
              </p>
            </div>
          </div>
        </div>

        {/* Feature Grid Preview */}
        <div className="mt-40 grid w-full max-w-6xl gap-8 md:grid-cols-3">
          <CliqCard className="flex flex-col items-start text-left border-white/5 hover:border-neon-cyan/20 transition-colors">
            <div className="mb-4 rounded-xl bg-neon-cyan/10 p-3">
              <Users className="h-6 w-6 text-neon-cyan" />
            </div>
            <h4 className="mb-2 text-xl font-bold">Split Bills</h4>
            <p className="text-sm text-white/50">Instant settlement for dinners, road trips, and outings with real-time feedback.</p>
          </CliqCard>

          <CliqCard className="flex flex-col items-start text-left border-white/5 hover:border-neon-violet/20 transition-colors">
            <div className="mb-4 rounded-xl bg-neon-violet/10 p-3">
              <Heart className="h-6 w-6 text-neon-violet" />
            </div>
            <h4 className="mb-2 text-xl font-bold">Mystery Gifts</h4>
            <p className="text-sm text-white/50">Gamified giveaways with mystery mechanics to build your community reputation.</p>
          </CliqCard>

          <CliqCard className="flex flex-col items-start text-left border-white/5 hover:border-neon-mint/20 transition-colors">
            <div className="mb-4 rounded-xl bg-neon-mint/10 p-3">
              <Shield className="h-6 w-6 text-neon-mint" />
            </div>
            <h4 className="mb-2 text-xl font-bold">Movement Speed</h4>
            <p className="text-sm text-white/50">Powered by Movement Network for ultra-fast, blockchain-verified transactions.</p>
          </CliqCard>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 text-center text-white/30 md:px-12">
        <div className="flex flex-col items-center justify-between space-y-6 md:flex-row md:space-y-0">
          <CliqPayLogoWhite size="sm" showText={false} />
          <p className="text-sm font-medium">Built for the next generation of social finance.</p>
          <div className="flex space-x-6 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Discord</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
