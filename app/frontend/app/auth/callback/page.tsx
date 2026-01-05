'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { usePrivy } from '@privy-io/react-auth'

/**
 * Auth callback page
 * Handles redirect after Privy authentication
 */
export default function AuthCallback() {
  const router = useRouter()
  const { ready, authenticated } = usePrivy()
  const [status, setStatus] = useState('Processing...')

  useEffect(() => {
    if (!ready) return

    if (authenticated) {
      setStatus('Welcome to CliqPay!')
      setTimeout(() => router.push('/dashboard'), 1000)
    } else {
      setStatus('Redirecting to login...')
      setTimeout(() => router.push('/'), 1500)
    }
  }, [ready, authenticated, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-cyan mx-auto mb-4"></div>
        <p className="text-white font-medium">{status}</p>
      </div>
    </div>
  )
}