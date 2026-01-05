/**
 * Movement Blockchain Client
 * 
 * This file provides the Aptos SDK client configured for Movement network.
 * Used for building and submitting transactions to the Move smart contract.
 */

import { Aptos, AptosConfig, Network } from '@aptos-labs/ts-sdk';
import { getCurrentNetwork, CLIQ_PAY_MODULE } from './privy-config';

// Get current network configuration
const network = getCurrentNetwork();

/**
 * Aptos client configured for Movement network
 */
export const movementClient = new Aptos(
  new AptosConfig({
    network: Network.CUSTOM,
    fullnode: network.fullnode,
  })
);

/**
 * Re-export module address for convenience
 */
export { CLIQ_PAY_MODULE };

/**
 * Movement network utilities
 */
export const MovementUtils = {
  /**
   * Get the explorer URL for a transaction
   */
  getTransactionUrl: (txHash: string): string => {
    return `${network.explorer}/txn/${txHash}`;
  },

  /**
   * Get the explorer URL for an account
   */
  getAccountUrl: (address: string): string => {
    return `${network.explorer}/account/${address}`;
  },

  /**
   * Format an address for display (shortened)
   */
  formatAddress: (address: string): string => {
    if (!address) return '';
    if (address.length <= 12) return address;
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  },

  /**
   * Convert MOVE to Octas (smallest unit)
   * 1 MOVE = 100,000,000 Octas (8 decimals)
   */
  moveToOctas: (move: number): bigint => {
    return BigInt(Math.floor(move * 100_000_000));
  },

  /**
   * Convert Octas to MOVE
   */
  octasToMove: (octas: bigint | number): number => {
    return Number(octas) / 100_000_000;
  },
};
