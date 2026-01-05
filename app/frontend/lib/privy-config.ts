'use client';

/**
 * Privy Configuration for CliqPay
 * 
 * This file contains all Privy SDK configuration including:
 * - Login methods (email, social, wallet)
 * - Appearance customization (CliqPay brand)
 * - Embedded wallet settings
 */

import type { PrivyClientConfig } from '@privy-io/react-auth';

// CliqPay brand colors
const CLIQPAY_COLORS = {
  primary: '#10B981', // Emerald
  secondary: '#14B8A6', // Teal
  accent: '#D946EF', // Neon violet
  background: '#0A0A0F',
  surface: '#1A1A2E',
};

/**
 * Privy configuration for CliqPay
 */
export const privyConfig: PrivyClientConfig = {
  // Login methods - enable email, socials, and wallet
  loginMethods: [
    'email',
    'google',
    'apple',
    'twitter',
    'discord',
    'github',
    'wallet',
  ],

  // Appearance customization
  appearance: {
    theme: 'dark',
    accentColor: '#10B981' as `#${string}`,
    logo: '/logo.svg',
    // Custom styling
    landingHeader: 'Welcome to CliqPay',
    loginMessage: 'Sign in to manage your cliques',
  },

  // Embedded wallets configuration
  // Disabled for Movement blockchain - we use custodial accounts managed by our backend
  // This also prevents conflicts with browser wallet extensions like MetaMask
  embeddedWallets: {
    ethereum: {
      createOnLogin: 'off',
    },
  },

  // Legal configuration
  legal: {
    termsAndConditionsUrl: 'https://cliqpay.xyz/terms',
    privacyPolicyUrl: 'https://cliqpay.xyz/privacy',
  },
};

/**
 * Movement Network Configuration
 */
export const MOVEMENT_NETWORK = {
  // Testnet configuration
  testnet: {
    name: 'Movement Testnet',
    fullnode: 'https://fullnode.testnet.movementinfra.xyz/v1',
    faucet: 'https://faucet.testnet.movementinfra.xyz',
    explorer: 'https://explorer.testnet.movementinfra.xyz',
    chainId: 27,
  },
  // Mainnet configuration (for future use)
  mainnet: {
    name: 'Movement Mainnet',
    fullnode: 'https://fullnode.mainnet.movementinfra.xyz/v1',
    explorer: 'https://explorer.mainnet.movementinfra.xyz',
    chainId: 1,
  },
};

// Get current network based on environment
export const getCurrentNetwork = () => {
  const isMainnet = process.env.NEXT_PUBLIC_MOVEMENT_NETWORK === 'mainnet';
  return isMainnet ? MOVEMENT_NETWORK.mainnet : MOVEMENT_NETWORK.testnet;
};

/**
 * CliqPay Module address on Movement
 * This is the deployed Move smart contract address
 */
export const CLIQ_PAY_MODULE = 
  process.env.NEXT_PUBLIC_CLIQ_PAY_MODULE || 
  '0x46907898cd58024196a85294f80d68af6e6c246d95147b99546806148c8f9f74';
