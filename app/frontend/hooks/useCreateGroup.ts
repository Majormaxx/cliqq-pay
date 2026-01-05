'use client';

/**
 * Create Group Hook
 * 
 * Hook for creating a new CliqPay group on Movement blockchain.
 * Supports both custodial (email/social) and self-custodial (wallet) users.
 */

import { useState, useCallback } from 'react';
import { usePrivyAuth } from './usePrivyAuth';
import { 
  buildCreateGroupPayload,
  buildCreateGroupTransaction,
  submitCustodialTransaction 
} from '@/lib/cliq-pay-contract';

export interface UseCreateGroupReturn {
  createGroup: (
    name: string,
    description: string,
    creatorNickname: string
  ) => Promise<{ hash: string; success: boolean }>;
  isPending: boolean;
  isSuccess: boolean;
  error: Error | null;
  txHash: string | null;
}

export function useCreateGroup(): UseCreateGroupReturn {
  const { address, isCustodial, getAccessToken, authenticated } = usePrivyAuth();
  const [isPending, setIsPending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);

  const createGroup = useCallback(async (
    name: string,
    description: string,
    creatorNickname: string
  ): Promise<{ hash: string; success: boolean }> => {
    if (!authenticated) {
      throw new Error('User not authenticated');
    }

    setIsPending(true);
    setError(null);
    setIsSuccess(false);

    try {
      // Generate unique seed for resource account
      const seedString = `${name}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const seed = new TextEncoder().encode(seedString);

      if (isCustodial) {
        // CUSTODIAL FLOW: Email/Social users - sign via backend
        console.log('Using custodial flow for group creation');
        
        const accessToken = await getAccessToken();
        if (!accessToken) {
          throw new Error('Failed to get access token');
        }

        // Build payload (not full transaction) for backend
        const payload = buildCreateGroupPayload(name, description, creatorNickname, seed);
        
        // Submit via backend
        const result = await submitCustodialTransaction(payload, accessToken);
        
        setTxHash(result.hash);
        setIsSuccess(true);
        setIsPending(false);
        
        return { hash: result.hash, success: true };
      } else {
        // SELF-CUSTODIAL FLOW: External wallet users
        console.log('Using self-custodial flow for group creation');
        
        if (!address) {
          throw new Error('Wallet address not found');
        }

        // For self-custodial, we'd need the wallet to sign
        // This requires Aptos wallet integration (e.g., Petra)
        // For now, throw an error indicating this isn't implemented yet
        throw new Error('Self-custodial signing not yet implemented. Please use email or social login.');
        
        // Future implementation:
        // const transaction = await buildCreateGroupTransaction(address, name, description, creatorNickname, seed);
        // const result = await signWithExternalWallet(transaction);
        // return { hash: result.hash, success: true };
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err : new Error('Failed to create group');
      setError(errorMessage);
      setIsPending(false);
      throw errorMessage;
    }
  }, [authenticated, isCustodial, address, getAccessToken]);

  return {
    createGroup,
    isPending,
    isSuccess,
    error,
    txHash,
  };
}
