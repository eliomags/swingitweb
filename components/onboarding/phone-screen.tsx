'use client'

import { useState } from 'react'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/lib/store'
import { ArrowLeft, Phone } from 'lucide-react'

export function PhoneScreen() {
  const { setOnboardingStep, loginWithPhone } = useAppStore()
  const [phone1, setPhone1] = useState('')
  const [phone2, setPhone2] = useState('')
  const [errors, setErrors] = useState({ phone1: '', phone2: '' })

  const formatPhone = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    const match = cleaned.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/)
    if (!match) return value
    return [match[1], match[2], match[3]].filter(Boolean).join('-')
  }

  const validatePhone = (phone: string) => {
    const cleaned = phone.replace(/\D/g, '')
    return cleaned.length === 10
  }

  const handleSubmit = () => {
    const newErrors = { phone1: '', phone2: '' }
    
    if (!validatePhone(phone1)) {
      newErrors.phone1 = 'Please enter a valid phone number'
    }
    if (!validatePhone(phone2)) {
      newErrors.phone2 = 'Please enter a valid phone number'
    }
    if (phone1 === phone2 && phone1 !== '') {
      newErrors.phone2 = 'Partners must have different phone numbers'
    }
    
    setErrors(newErrors)
    
    if (!newErrors.phone1 && !newErrors.phone2) {
      loginWithPhone(phone1, phone2)
    }
  }

  return (
    <div className="min-h-screen flex flex-col px-6 py-8 bg-background">
      <button
        onClick={() => setOnboardingStep('welcome')}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm tracking-wide">Back</span>
      </button>
      
      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        <Logo size="md" className="mb-8" />
        
        <h1 className="text-2xl font-light tracking-wide text-center mb-2">
          Both Partners Required
        </h1>
        <p className="text-muted-foreground text-center mb-12 font-light text-sm leading-relaxed">
          We will send a verification code to each partner.
          <br />
          Both must verify to access your shared account.
        </p>
        
        <div className="w-full space-y-8">
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground uppercase tracking-widest">
              Partner One
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="tel"
                placeholder="555-123-4567"
                value={phone1}
                onChange={(e) => setPhone1(formatPhone(e.target.value))}
                className="h-14 pl-12 text-lg bg-input border-border focus:border-primary"
              />
            </div>
            {errors.phone1 && (
              <p className="text-sm text-destructive">{errors.phone1}</p>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground uppercase tracking-widest">&</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground uppercase tracking-widest">
              Partner Two
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="tel"
                placeholder="555-987-6543"
                value={phone2}
                onChange={(e) => setPhone2(formatPhone(e.target.value))}
                className="h-14 pl-12 text-lg bg-input border-border focus:border-primary"
              />
            </div>
            {errors.phone2 && (
              <p className="text-sm text-destructive">{errors.phone2}</p>
            )}
          </div>
        </div>
        
        <Button
          onClick={handleSubmit}
          disabled={!phone1 || !phone2}
          className="w-full h-14 mt-12 text-base tracking-wider font-light"
        >
          Send Verification Codes
        </Button>
        
        <p className="text-xs text-muted-foreground text-center mt-6 font-light">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  )
}
