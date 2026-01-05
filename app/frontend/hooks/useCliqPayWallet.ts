'use client';

import { useMemo } from 'react';
import { usePrivy, useWallets } from '@privy-io/react-auth';
import { formatAddress } from '@/lib/utils';

export interface CliqPayWalletState {
    address: string | undefined;
    formattedAddress: string;
    isConnected: boolean;
    status: 'connected' | 'disconnected' | 'connecting' | 'reconnecting' | undefined;
    chainId: number | string | undefined;
    chainName: string | undefined;
    walletProvider: any | undefined;
    disconnect: () => Promise<void>;
    open: () => void;
}

/**
 * Composite hook for unified wallet state management
 * Uses Privy for authentication and wallet management
 */
export function useCliqPayWallet(): CliqPayWalletState {
    const { ready, authenticated, login, logout } = usePrivy();
    const { wallets } = useWallets();

    // Get the first available wallet
    const wallet = useMemo(() => {
        if (!wallets || wallets.length === 0) return null;
        return wallets[0];
    }, [wallets]);

    const formattedAddress = useMemo(() => {
        return wallet?.address ? formatAddress(wallet.address) : '';
    }, [wallet?.address]);

    // Determine connection status
    const status = useMemo(() => {
        if (!ready) return 'connecting';
        if (authenticated && wallet) return 'connected';
        return 'disconnected';
    }, [ready, authenticated, wallet]);

    return {
        address: wallet?.address,
        formattedAddress,
        isConnected: authenticated && !!wallet,
        status,
        chainId: undefined, // Movement chain ID will be set by the contract layer
        chainName: 'Movement',
        walletProvider: wallet,
        disconnect: logout,
        open: login,
    };
}
