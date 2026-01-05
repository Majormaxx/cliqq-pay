'use client';

/**
 * Movement Transaction Hook
 * 
 * Handle signing and submitting transactions to Movement blockchain.
 * Works with Privy wallets (embedded or external).
 */

import { useState, useCallback } from 'react';
import { toHex } from 'viem';
import { 
  SimpleTransaction,
  getSigningMessage,
  createAuthenticator,
  submitTransaction,
} from '@/lib/cliq-pay-contract';
import { MovementUtils } from '@/lib/movement-client';

export interface TransactionState {
  isPending: boolean;
  isSuccess: boolean;
  error: Error | null;
  txHash: string | null;
}

export interface UseMovementTransactionReturn extends TransactionState {
  signAndSubmit: (
    transaction: SimpleTransaction,
    walletId: string,
    publicKey: string
  ) => Promise<{ hash: string; success: boolean }>;
  reset: () => void;
}

export function useMovementTransaction(): UseMovementTransactionReturn {
  const [state, setState] = useState<TransactionState>({
    isPending: false,
    isSuccess: false,
    error: null,
    txHash: null,
  });

  const reset = useCallback(() => {
    setState({
      isPending: false,
      isSuccess: false,
      error: null,
      txHash: null,
    });
  }, []);

  const signAndSubmit = useCallback(async (
    transaction: SimpleTransaction,
    walletId: string,
    publicKey: string
  ): Promise<{ hash: string; success: boolean }> => {
    setState(prev => ({ ...prev, isPending: true, error: null }));

    try {
      // Step 1: Generate signing message
      const message = getSigningMessage(transaction);
      const messageHex = toHex(message);

      // Step 2: Sign with Privy via API route
      const response = await fetch('/api/privy/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          walletId,
          hash: messageHex,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to sign transaction');
      }

      const { signature } = await response.json();

      // Step 3: Create authenticator and submit
      const authenticator = createAuthenticator(publicKey, signature);
      const result = await submitTransaction(transaction, authenticator);

      setState({
        isPending: false,
        isSuccess: result.success,
        error: null,
        txHash: result.hash,
      });

      return { hash: result.hash, success: result.success };
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Transaction failed');
      setState({
        isPending: false,
        isSuccess: false,
        error,
        txHash: null,
      });
      throw error;
    }
  }, []);

  return {
    ...state,
    signAndSubmit,
    reset,
  };
}

/**
 * Hook for transaction URL
 */
export function useTransactionUrl(txHash: string | null): string | null {
  if (!txHash) return null;
  return MovementUtils.getTransactionUrl(txHash);
}
