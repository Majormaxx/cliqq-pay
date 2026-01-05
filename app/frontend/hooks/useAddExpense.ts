'use client';

/**
 * Add Expense Hook
 * 
 * Hook for adding expenses to a CliqPay group on Movement blockchain.
 */

import { useCallback } from 'react';
import { usePrivyAuth } from './usePrivyAuth';
import { useMovementTransaction } from './useMovementTransaction';
import { buildAddExpenseTransaction } from '@/lib/cliq-pay-contract';
import { MovementUtils } from '@/lib/movement-client';

export interface UseAddExpenseReturn {
  addExpense: (
    groupAddress: string,
    description: string,
    amountInMove: number,
    participants: string[],
    receiptHash?: Uint8Array
  ) => Promise<{ hash: string; success: boolean }>;
  isPending: boolean;
  isSuccess: boolean;
  error: Error | null;
  txHash: string | null;
}

export function useAddExpense(): UseAddExpenseReturn {
  const { address, walletId } = usePrivyAuth();
  const { signAndSubmit, isPending, isSuccess, error, txHash } = useMovementTransaction();

  const addExpense = useCallback(async (
    groupAddress: string,
    description: string,
    amountInMove: number,
    participants: string[],
    receiptHash: Uint8Array = new Uint8Array()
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
    const transaction = await buildAddExpenseTransaction(
      address,
      groupAddress,
      description,
      amountInOctas,
      participants,
      receiptHash
    );

    // Use address as public key placeholder
    const pubKey = address;

    return signAndSubmit(transaction, walletId, pubKey);
  }, [address, walletId, signAndSubmit]);

  return {
    addExpense,
    isPending,
    isSuccess,
    error,
    txHash,
  };
}
