'use client'

import { useState } from 'react'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'
import { ArrowLeft, Check } from 'lucide-react'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'

export function VerifyScreen() {
  const { setOnboardingStep, verifyCode, currentUser } = useAppStore()
  const [code1, setCode1] = useState('')
  const [code2, setCode2] = useState('')
  const [verified1, setVerified1] = useState(false)
  const [verified2, setVerified2] = useState(false)
  const [error, setError] = useState('')

  const handleVerify = () => {
    // Simulate verification - in production, this would call Twilio API
    if (code1.length === 6) {
      setVerified1(true)
    }
    if (code2.length === 6) {
      setVerified2(true)
    }
    
    if (code1.length === 6 && code2.length === 6) {
      const success = verifyCode(code1, code2)
      if (!success) {
        setError('Invalid verification codes. Please try again.')
      }
    }
  }

  const maskPhone = (phone: string) => {
    if (!phone) return '***-***-****'
    const cleaned = phone.replace(/\D/g, '')
    return `***-***-${cleaned.slice(-4)}`
  }

  return (
    <div className="min-h-screen flex flex-col px-6 py-8 bg-background">
      <button
        onClick={() => setOnboardingStep('phone')}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm tracking-wide">Back</span>
      </button>
      
      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        <Logo size="md" className="mb-8" />
        
        <h1 className="text-2xl font-light tracking-wide text-center mb-2">
          Verify Both Partners
        </h1>
        <p className="text-muted-foreground text-center mb-12 font-light text-sm">
          Enter the 6-digit codes sent to each phone
        </p>
        
        <div className="w-full space-y-10">
          {/* Partner 1 verification */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm text-muted-foreground uppercase tracking-widest">
                Partner One
              </label>
              <span className="text-xs text-muted-foreground">
                {maskPhone(currentUser?.phoneNumbers.partner1 || '')}
              </span>
            </div>
            
            <div className="relative">
              {verified1 ? (
                <div className="h-14 flex items-center justify-center gap-2 bg-primary/10 rounded-lg border border-primary/30">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-primary tracking-wide">Verified</span>
                </div>
              ) : (
                <InputOTP
                  maxLength={6}
                  value={code1}
                  onChange={(value) => setCode1(value)}
                  containerClassName="justify-center"
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} className="w-12 h-14 text-lg" />
                    <InputOTPSlot index={1} className="w-12 h-14 text-lg" />
                    <InputOTPSlot index={2} className="w-12 h-14 text-lg" />
                    <InputOTPSlot index={3} className="w-12 h-14 text-lg" />
                    <InputOTPSlot index={4} className="w-12 h-14 text-lg" />
                    <InputOTPSlot index={5} className="w-12 h-14 text-lg" />
                  </InputOTPGroup>
                </InputOTP>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground uppercase tracking-widest">&</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          
          {/* Partner 2 verification */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm text-muted-foreground uppercase tracking-widest">
                Partner Two
              </label>
              <span className="text-xs text-muted-foreground">
                {maskPhone(currentUser?.phoneNumbers.partner2 || '')}
              </span>
            </div>
            
            <div className="relative">
              {verified2 ? (
                <div className="h-14 flex items-center justify-center gap-2 bg-primary/10 rounded-lg border border-primary/30">
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-primary tracking-wide">Verified</span>
                </div>
              ) : (
                <InputOTP
                  maxLength={6}
                  value={code2}
                  onChange={(value) => setCode2(value)}
                  containerClassName="justify-center"
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} className="w-12 h-14 text-lg" />
                    <InputOTPSlot index={1} className="w-12 h-14 text-lg" />
                    <InputOTPSlot index={2} className="w-12 h-14 text-lg" />
                    <InputOTPSlot index={3} className="w-12 h-14 text-lg" />
                    <InputOTPSlot index={4} className="w-12 h-14 text-lg" />
                    <InputOTPSlot index={5} className="w-12 h-14 text-lg" />
                  </InputOTPGroup>
                </InputOTP>
              )}
            </div>
          </div>
        </div>
        
        {error && (
          <p className="text-sm text-destructive mt-4">{error}</p>
        )}
        
        <Button
          onClick={handleVerify}
          disabled={code1.length < 6 || code2.length < 6}
          className="w-full h-14 mt-12 text-base tracking-wider font-light"
        >
          Verify & Continue
        </Button>
        
        <button className="text-sm text-muted-foreground hover:text-primary mt-6 transition-colors">
          Resend codes
        </button>
        
        <p className="text-xs text-muted-foreground text-center mt-8 font-light">
          For demo: enter any 6 digits for each partner
        </p>
      </div>
    </div>
  )
}
