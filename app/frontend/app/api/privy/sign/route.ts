/**
 * Privy Signing API Route
 * 
 * This API route handles raw signing requests for Movement blockchain transactions.
 * It uses Privy's server-side SDK to sign transaction hashes.
 */

import { NextRequest, NextResponse } from 'next/server';
import { PrivyClient } from '@privy-io/server-auth';

// Initialize Privy client lazily
let privyClient: PrivyClient | null = null;

function getPrivyClient(): PrivyClient | null {
  if (privyClient) return privyClient;
  
  const appId = process.env.PRIVY_APP_ID;
  const appSecret = process.env.PRIVY_APP_SECRET;
  
  if (!appId || !appSecret) {
    return null;
  }
  
  privyClient = new PrivyClient(appId, appSecret);
  return privyClient;
}

export async function POST(request: NextRequest) {
  try {
    const { walletId, hash, userId } = await request.json();

    if (!walletId || !hash) {
      return NextResponse.json(
        { error: 'Missing walletId or hash' },
        { status: 400 }
      );
    }

    const privy = getPrivyClient();
    
    if (!privy) {
      return NextResponse.json(
        { error: 'Privy credentials not configured. Please set PRIVY_APP_ID and PRIVY_APP_SECRET.' },
        { status: 500 }
      );
    }

    // Verify the user's auth token if provided
    const authToken = request.headers.get('Authorization')?.replace('Bearer ', '');
    if (authToken) {
      try {
        await privy.verifyAuthToken(authToken);
      } catch {
        return NextResponse.json(
          { error: 'Invalid authentication token' },
          { status: 401 }
        );
      }
    }

    // Sign the transaction hash using Privy's wallet API
    // Note: This requires the wallet to be a Privy embedded wallet
    const signatureResponse = await privy.walletApi.ethereum.signMessage({
      walletId,
      message: hash,
    });

    return NextResponse.json({
      signature: signatureResponse.signature,
      success: true,
    });

  } catch (error) {
    console.error('Privy signing error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Signing failed' },
      { status: 500 }
    );
  }
}
