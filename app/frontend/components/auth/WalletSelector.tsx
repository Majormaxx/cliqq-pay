'use client'

import { useState } from 'react'
import { Sparkles, Wallet } from 'lucide-react'
import { EmailSignup } from './EmailSignup'
import { CliqButton } from '@/components/ui/CliqButton'
import { useCliqPayWallet } from '@/hooks/useCliqPayWallet'

export function WalletSelector() {
  const [showEmailSignup, setShowEmailSignup] = useState(false)
  const { isConnected, open } = useCliqPayWallet()

  if (isConnected) {
    return null // User already connected
  }

  if (showEmailSignup) {
    return (
      <div className="w-full max-w-sm mx-auto space-y-4">
        <CliqButton
          variant="secondary"
          onClick={() => setShowEmailSignup(false)}
          className="mb-4"
        >
          ← Back
        </CliqButton>
        <EmailSignup />
      </div>
    )
  }

  return (
    <div className="w-full max-w-sm mx-auto space-y-6">
      {/* Email First - Primary Option */}
      <div>
        <CliqButton
          variant="neon"
          size="xl"
          onClick={() => setShowEmailSignup(true)}
          className="w-full"
        >
          <div className="flex items-center justify-center space-x-3">
            <Sparkles className="h-5 w-5" />
            <span>Continue with Email</span>
          </div>
        </CliqButton>
        
        <div className="mt-4 flex items-center justify-center gap-3 text-xs font-semibold text-white/50 uppercase tracking-widest">
          <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-neon-mint" /> Instant Setup</span>
          <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" /> Zero Gas</span>
        </div>
      </div>

      {/* Divider */}
      <div className="relative flex items-center py-2">
        <div className="flex-grow border-t border-white/10"></div>
        <span className="flex-shrink mx-4 text-white/30 text-xs font-bold uppercase tracking-widest">or</span>
        <div className="flex-grow border-t border-white/10"></div>
      </div>

      {/* Traditional Wallet Options - AppKit Modal */}
      <CliqButton
        variant="ghost"
        onClick={() => open()}
        className="w-full border border-white/10 hover:border-white/20"
      >
        <Wallet className="h-5 w-5 mr-2 opacity-70" />
        <span>Connect External Wallet</span>
      </CliqButton>
    </div>
  )
}