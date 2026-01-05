'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCustomAuth } from '@/hooks/useCustomAuth'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address')
})

type EmailForm = z.infer<typeof emailSchema>

export function EmailSignup() {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [step, setStep] = useState<'email' | 'otp'>('email')
  const [email, setEmailValue] = useState('')
  const [otp, setOtp] = useState('')
  const [shouldRedirect, setShouldRedirect] = useState(false)
  const { checkEmailExists, loginWithExistingEmail, sendOtpToEmail, verifyOtpCode, isAuthenticated } = useCustomAuth()
  const router = useRouter()

  // Handle redirect when authentication status changes
  useEffect(() => {
    if (shouldRedirect && isAuthenticated) {
      router.push('/dashboard')
      setShouldRedirect(false)
    }
  }, [shouldRedirect, isAuthenticated, router])

  const { register, handleSubmit, formState: { errors } } = useForm<EmailForm>({
    resolver: zodResolver(emailSchema)
  })

  const handleEmailSubmit = async (data: EmailForm) => {
    setIsLoading(true)
    setMessage('')
    setEmailValue(data.email)

    try {
      // First check if email has existing wallet/account
      console.log('🔍 Checking if email exists:', data.email)
      const existingCheck = await loginWithExistingEmail(data.email)
      
      if (existingCheck.success && existingCheck.isExisting) {
        console.log('✅ Existing user found, logging in automatically')
        setMessage('✅ Welcome back! Logging you in automatically...')
        setShouldRedirect(true)
        return
      }
      
      console.log('📧 New user, sending OTP')
      // If no existing account, send OTP for new user signup
      const result = await sendOtpToEmail(data.email)
      console.log(result)
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to send OTP')
      }
      
      setStep('otp')
      setMessage('Check your email for the 6-digit code!')
    } catch (error) {
      setMessage(`Error: ${error.message || 'Something went wrong. Please try again.'}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!otp || otp.length !== 6) return

    setIsLoading(true)
    setMessage('')

    try {
      const result = await verifyOtpCode(email, otp)

      if (!result.success) {
        throw new Error(result.error || 'Verification failed')
      }

      if (result.user) {
        setMessage('✅ Verification successful! Redirecting to dashboard...')
        setShouldRedirect(true)
      }
    } catch (error) {
      setMessage('Invalid code. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full bg-dark-card border border-white/10 shadow-2xl rounded-3xl overflow-hidden">
      <CardHeader className="text-center pb-6 bg-gradient-to-b from-white/5 to-transparent">
        <CardTitle className="text-white text-2xl font-black uppercase tracking-tight">Welcome to CliqPay</CardTitle>
        <p className="text-white/60 text-sm font-medium leading-relaxed">
          Enter your email to login or create your account instantly
        </p>
      </CardHeader>
      <CardContent className="pt-6">
        {step === 'email' ? (
          <form onSubmit={handleSubmit(handleEmailSubmit)} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-3">Email Address</label>
              <Input
                type="email"
                placeholder="you@example.com"
                {...register('email')}
                disabled={isLoading}
                className="bg-white/5 border-white/10 text-white placeholder-white/20 focus:border-neon-cyan/50 focus:ring-neon-cyan/20 rounded-xl py-4 text-lg"
              />
              {errors.email && (
                <p className="text-[10px] font-bold text-neon-coral mt-2 uppercase tracking-widest">{errors.email.message}</p>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full bg-neon-gradient hover:opacity-90 text-white border-0 shadow-lg shadow-neon-violet/20 transition-all duration-300 py-6 text-sm font-black uppercase tracking-widest rounded-2xl active:scale-[0.98]" 
              loading={isLoading}
            >
              {isLoading ? 'Checking account...' : 'Continue with Email'}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-3">
                Enter code sent to {email}
              </label>
              <Input
                type="text"
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                disabled={isLoading}
                className="bg-white/5 border-white/10 text-white placeholder-white/20 focus:border-neon-mint/50 focus:ring-neon-mint/20 text-center text-3xl tracking-[0.5em] rounded-xl py-6 font-black"
                maxLength={6}
              />
            </div>

            <div className="flex gap-3">
              <Button 
                type="button"
                variant="outline"
                onClick={() => setStep('email')}
                className="flex-1 border-white/10 text-white/60 hover:bg-white/5 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest"
              >
                Back
              </Button>
              <Button 
                type="submit" 
                className="flex-[2] bg-neon-gradient hover:opacity-90 text-white border-0 py-4 font-black uppercase tracking-widest rounded-xl" 
                loading={isLoading}
                disabled={otp.length !== 6}
              >
                {isLoading ? 'Verifying...' : 'Verify'}
              </Button>
            </div>
          </form>
        )}

        {message && (
          <div className={`text-[10px] font-black uppercase tracking-widest text-center p-4 rounded-xl mt-6 border ${
            message.includes('✅') 
              ? 'text-neon-mint bg-neon-mint/10 border-neon-mint/20' 
              : message.includes('Error') || message.includes('Invalid')
                ? 'text-neon-coral bg-neon-coral/10 border-neon-coral/20'
                : 'text-neon-cyan bg-neon-cyan/10 border-neon-cyan/20'
          }`}>
            {message}
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest leading-relaxed">
            Instant setup. Zero gas fees.<br/>
            Social-Fi DApp powered by Movement.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}