'use client';

/**
 * Privy Authentication Hook
 * 
 * Provides a unified interface for authentication state and wallet access.
 * Supports email, social, and wallet login through Privy.
 */

import { usePrivy, useWallets } from '@privy-io/react-auth';
import { useMemo, useCallback } from 'react';

export interface PrivyAuthState {
  // Auth state
  ready: boolean;
  authenticated: boolean;
  
  // User info
  user: ReturnType<typeof usePrivy>['user'];
  email: string | null;
  
  // Wallet info (Movement/Aptos compatible)
  address: string | null; // For custodial, this acts as the "smart account" address
  publicKey: string | null;
  walletId: string | null;
  hasWallet: boolean;
  
  // Actions
  login: () => void;
  logout: () => Promise<void>;
  getAccessToken: () => Promise<string | null>;
  
  // Utilities
  isEmailUser: boolean;
  isSocialUser: boolean;
  isWalletUser: boolean;
  isCustodial: boolean; // True if user is Email/Social (needs backend signing)
}

export function usePrivyAuth(): PrivyAuthState {
  const { 
    ready, 
    authenticated, 
    user, 
    login, 
    logout,
    getAccessToken
  } = usePrivy();
  
  const { wallets } = useWallets();

  // Find the user's wallet (Self-Custodial Only)
  // For Email users, wallets[] might contain an embedded Ethereum wallet, 
  // but we CANNOT use it for Movement (Aptos).
  const wallet = useMemo(() => {
    if (!wallets || wallets.length === 0) return null;
    
    // For now, return the first wallet if connected
    // In future we might filter for Aptos compatible wallets if using external
    return wallets[0];
  }, [wallets]);

  // Determine login method
  const isEmailUser = !!user?.email?.address;
  const isSocialUser = !!(
    user?.google?.email ||
    user?.apple?.email ||
    user?.twitter?.username ||
    user?.discord?.username ||
    user?.github?.username
  );
  
  // If user has a connected external wallet (e.g. Petra), they are "Wallet User"
  // But if that wallet is the embedded one, they are effectively Email/Social.
  // Privy embedded wallet type is usually 'embedded'.
  const isEmbeddedWallet = wallet?.walletClientType === 'privy';
  const isWalletUser = !!user?.wallet?.address && !isEmailUser && !isSocialUser && !isEmbeddedWallet;

  // Custodial users are those who logged in via Email/Social OR use an Embedded wallet
  // WE TREAT THEM AS CUSTODIAL for Movement L1 purposes because we can't sign Aptos txs with Privy Embedded (EVM).
  const isCustodial = isEmailUser || isSocialUser || isEmbeddedWallet;

  // For Custodial Users, where do we get the address?
  // It should come from the user's profile which we sync with backend.
  // The 'user' object from usePrivy() might contain it if we set custom metadata?
  // Or we might need to fetch it.
  // For now, let's assume we use a hook or context to fetch the "Smart Account Address" separately,
  // OR we store it in the user object if Privy allows.
  // But strictly for this hook, address is tricky for Custodial.
  // Let's return null for address if custodial, forcing the UI to fetch it from our backend profile.
  // Update: We can perhaps derive it or generic placeholder.
  
  return {
    ready,
    authenticated,
    user,
    email: user?.email?.address || null,
    
    // Address logic:
    // If Wallet User -> specific wallet address
    // If Custodial -> we might need to fetch it from backend. 
    // For now, return wallet.address if available (EVM address), 
    // but consumers should check 'isCustodial' before using it for Movement.
    address: wallet?.address || null, 
    
    publicKey: null, 
    walletId: wallet?.address || null,
    hasWallet: !!wallet,
    
    login,
    logout,
    getAccessToken,
    
    isEmailUser,
    isSocialUser,
    isWalletUser,
    isCustodial
  };
}

/**
 * Hook to get user's display name
 */
export function useUserDisplayName(): string {
  const { user, email, address } = usePrivyAuth();
  
  if (!user) return 'Guest';
  
  // Try various sources for display name
  if (user.google?.name) return user.google.name;
  if (user.apple?.email) return user.apple.email.split('@')[0];
  if (user.twitter?.username) return `@${user.twitter.username}`;
  if (user.discord?.username) return user.discord.username;
  if (user.github?.username) return user.github.username;
  if (email) return email.split('@')[0];
  if (address) return `${address.slice(0, 6)}...${address.slice(-4)}`;
  
  return 'User';
}
