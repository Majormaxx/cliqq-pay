'use client';

import { usePrivy } from '@privy-io/react-auth';
import { CliqButton } from './CliqButton';
import { formatAddress } from '@/lib/utils';

interface ConnectButtonProps {
  variant?: 'default' | 'compact';
  className?: string;
}

/**
 * A simple connect/disconnect button using Privy authentication.
 * Replaces the legacy AppKitButton.
 */
export function ConnectButton({ variant = 'default', className }: ConnectButtonProps) {
  const { ready, authenticated, user, login, logout } = usePrivy();

  if (!ready) {
    return (
      <CliqButton variant="ghost" size="sm" disabled className={className}>
        Loading...
      </CliqButton>
    );
  }

  if (authenticated && user) {
    const displayName = user.email?.address 
      ? user.email.address.split('@')[0]
      : user.wallet?.address 
        ? formatAddress(user.wallet.address)
        : 'Connected';

    if (variant === 'compact') {
      return (
        <CliqButton 
          variant="secondary" 
          size="sm" 
          onClick={() => logout()}
          className={className}
        >
          {displayName}
        </CliqButton>
      );
    }

    return (
      <CliqButton 
        variant="secondary" 
        onClick={() => logout()}
        className={className}
      >
        {displayName} (Disconnect)
      </CliqButton>
    );
  }

  return (
    <CliqButton 
      variant={variant === 'compact' ? 'secondary' : 'neon'} 
      size={variant === 'compact' ? 'sm' : 'md'}
      onClick={() => login()}
      className={className}
    >
      {variant === 'compact' ? 'Connect' : 'Get Started'}
    </CliqButton>
  );
}
