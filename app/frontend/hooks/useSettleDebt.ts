'use client';

/**
 * Settle Debt Hook
 * 
 * Hook for settling debts in a CliqPay group on Movement blockchain.
 */

import { useCallback } from 'react';
import { usePrivyAuth } from './usePrivyAuth';
import { useMovementTransaction } from './useMovementTransaction';
import { buildSettleDebtTransaction } from '@/lib/cliq-pay-contract';
import { MovementUtils } from '@/lib/movement-client';

export interface UseSettleDebtReturn {
  settleDebt: (
    groupAddress: string,
    creditor: string,
    amountInMove: number
  ) => Promise<{ hash: string; success: boolean }>;
  isPending: boolean;
  isSuccess: boolean;
  error: Error | null;
  txHash: string | null;
}

export function useSettleDebt(): UseSettleDebtReturn {
  const { address, walletId } = usePrivyAuth();
  const { signAndSubmit, isPending, isSuccess, error, txHash } = useMovementTransaction();

  const settleDebt = useCallback(async (
    groupAddress: string,
    creditor: string,
    amountInMove: number
  ): Promise<{ hash: string; success: boolean }> => {
    if (!address) {
      throw new Error('Wallet not connected');
    }

    if (!walletId) {
      throw new Error('Wallet ID not found');
    }

    // Convert MOVE to Octas
    const amountInOctas = Number(MovementUtils.moveToOctas(amountInMove));

    // Build the transaction
    const transaction = await buildSettleDebtTransaction(
      address,
      groupAddress,
      creditor,
      amountInOctas
    );

    // Use address as public key placeholder
    const pubKey = address;

    return signAndSubmit(transaction, walletId, pubKey);
  }, [address, walletId, signAndSubmit]);

  return {
    settleDebt,
    isPending,
    isSuccess,
    error,
    txHash,
  };
}
