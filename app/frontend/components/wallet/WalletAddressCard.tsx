'use client';

import { useState, useCallback } from 'react';
import { Check, Copy, Wallet, ExternalLink } from 'lucide-react';
import { usePrivyAuth } from '@/hooks/usePrivyAuth';
import { MovementUtils } from '@/lib/movement-client';

interface WalletAddressCardProps {
  address: string | null;
  label?: string;
  showExplorerLink?: boolean;
}

export function WalletAddressCard({
  address,
  label = 'Your Wallet Address',
  showExplorerLink = true
}: WalletAddressCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    if (!address) return;

    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy address:', err);
    }
  }, [address]);

  if (!address) {
    return (
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
            <Wallet className="w-5 h-5 text-gray-400" />
          </div>
          <div>
            <p className="text-sm text-gray-400">{label}</p>
            <p className="text-gray-500">Not connected</p>
          </div>
        </div>
      </div>
    );
  }

  const formattedAddress = MovementUtils.formatAddress(address);
  const explorerUrl = MovementUtils.getAccountUrl(address);

  return (
    <div className="bg-gradient-to-br from-emerald-900/30 to-teal-900/20 border border-emerald-700/30 rounded-xl p-4 hover:border-emerald-600/50 transition-all">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
            <Wallet className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-gray-400">{label}</p>
            <p className="text-white font-mono text-sm truncate" title={address}>
              {formattedAddress}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 transition-colors group"
            title="Copy address"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-gray-400 group-hover:text-white" />
            )}
          </button>

          {showExplorerLink && (
            <a
              href={explorerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 transition-colors group"
              title="View on Explorer"
            >
              <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-white" />
            </a>
          )}
        </div>
      </div>

      {/* Full Address (mobile hidden, shown on hover/touch on larger screens) */}
      <div className="mt-3 pt-3 border-t border-gray-700/50">
        <p className="text-xs text-gray-500 font-mono break-all select-all">
          {address}
        </p>
      </div>
    </div>
  );
}

/**
 * Hook wrapper for easy dashboard integration
 */
export function useWalletAddress() {
  const { address, isCustodial, authenticated } = usePrivyAuth();
  
  return {
    address,
    isCustodial,
    isConnected: authenticated && !!address
  };
}
