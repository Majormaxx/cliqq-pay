'use client'

import { useState, useEffect, useCallback } from 'react'
import { usePrivy, useWallets } from '@privy-io/react-auth'

export interface User {
  id: string
  email?: string
  smartAccountAddress?: string
}

/**
 * Custom authentication hook that wraps Privy's authentication
 * Provides a consistent interface for the app's auth needs
 */
export function useCustomAuth() {
  const { ready, authenticated, user, login, logout } = usePrivy()
  const { wallets } = useWallets()
  const [loading, setLoading] = useState(true)

  // Determine loading state based on Privy readiness
  useEffect(() => {
    if (ready) {
      setLoading(false)
    }
  }, [ready])

  // Get the user's wallet address from Privy
  const wallet = wallets?.[0]
  const smartAccountAddress = wallet?.address || null

  // Build a User object from Privy data
  const currentUser: User | null = authenticated && user ? {
    id: user.id,
    email: user.email?.address,
    smartAccountAddress: smartAccountAddress || undefined,
  } : null

  // Check if email exists (for Privy, this initiates login flow)
  const checkEmailExists = useCallback(async (email: string) => {
    // Privy handles this internally, we can't check without initiating login
    return { exists: false, user: null }
  }, [])

  // Login with existing email (uses Privy's login flow)
  const loginWithExistingEmail = useCallback(async (email: string) => {
    try {
      // Privy's login() will handle the email login flow
      login()
      return { success: true, isExisting: true }
    } catch (error) {
      console.error('Login failed:', error)
      return { success: false, isExisting: false }
    }
  }, [login])

  // Send OTP to email - Privy handles OTP internally via login modal
  const sendOtpToEmail = useCallback(async (email: string) => {
    try {
      // Privy's login modal handles email/OTP flow
      login()
      return { success: true }
    } catch (error) {
      console.error('Failed to initiate login:', error)
      return { success: false, error: String(error) }
    }
  }, [login])

  // Verify OTP code - Privy handles verification internally
  const verifyOtpCode = useCallback(async (email: string, otp: string) => {
    // Privy handles OTP verification in its modal, so we just check auth state
    if (authenticated && currentUser) {
      return { success: true, user: currentUser }
    }
    return { success: false, error: 'Please complete authentication in the login modal' }
  }, [authenticated, currentUser])

  // Sign out
  const signOut = useCallback(async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }, [logout])

  return {
    user: currentUser,
    loading,
    isAuthenticated: authenticated,
    checkEmailExists,
    loginWithExistingEmail,
    sendOtpToEmail,
    verifyOtpCode,
    signOut
  }
}