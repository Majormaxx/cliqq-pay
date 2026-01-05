'use client';

/**
 * Privy Login Button Component
 * 
 * A styled login button that integrates with Privy for authentication.
 * Supports email, social, and wallet login.
 */

import React from 'react';
import { usePrivy } from '@privy-io/react-auth';
import { CliqButton } from '@/components/ui/CliqButton';
import { LogIn, LogOut, Wallet, Loader2 } from 'lucide-react';
import { usePrivyAuth, useUserDisplayName } from '@/hooks/usePrivyAuth';

interface PrivyLoginButtonProps {
  variant?: 'default' | 'compact' | 'full';
  className?: string;
}

export function PrivyLoginButton({ 
  variant = 'default',
  className = '' 
}: PrivyLoginButtonProps) {
  const { ready, authenticated, login, logout } = usePrivyAuth();
  const displayName = useUserDisplayName();

  // Loading state
  if (!ready) {
    return (
      <CliqButton variant="ghost" disabled className={className}>
        <Loader2 className="h-4 w-4 animate-spin mr-2" />
        Loading...
      </CliqButton>
    );
  }

  // Authenticated state
  if (authenticated) {
    if (variant === 'compact') {
      return (
        <CliqButton 
          variant="ghost" 
          onClick={logout}
          className={className}
        >
          <Wallet className="h-4 w-4 mr-2" />
          {displayName}
        </CliqButton>
      );
    }

    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-white/60">{displayName}</span>
        <CliqButton 
          variant="ghost" 
          size="sm"
          onClick={logout}
          className={className}
        >
          <LogOut className="h-4 w-4" />
        </CliqButton>
      </div>
    );
  }

  // Unauthenticated state
  if (variant === 'full') {
    return (
      <CliqButton 
        variant="neon" 
        size="lg"
        onClick={login}
        className={`w-full ${className}`}
      >
        <LogIn className="h-5 w-5 mr-2" />
        Sign In / Sign Up
      </CliqButton>
    );
  }

  return (
    <CliqButton 
      variant="neon" 
      onClick={login}
      className={className}
    >
      <Wallet className="h-4 w-4 mr-2" />
      Connect
    </CliqButton>
  );
}

/**
 * Auth Guard Component
 * 
 * Wraps content that requires authentication.
 * Shows login prompt if not authenticated.
 */
interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function AuthGuard({ children, fallback }: AuthGuardProps) {
  const { ready, authenticated, login } = usePrivyAuth();

  if (!ready) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-neon-violet" />
      </div>
    );
  }

  if (!authenticated) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <Wallet className="h-12 w-12 text-white/20 mb-4" />
        <h3 className="text-lg font-bold mb-2">Sign in to continue</h3>
        <p className="text-white/60 text-sm mb-4">
          Connect with email, social, or wallet
        </p>
        <CliqButton variant="neon" onClick={login}>
          Sign In
        </CliqButton>
      </div>
    );
  }

  return <>{children}</>;
}
