'use client'

import { useState } from 'react'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useAppStore } from '@/lib/store'
import { ArrowLeft, ArrowRight, Camera, Plus, X } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Partner } from '@/lib/types'

const bodyTypes = ['Slim', 'Athletic', 'Average', 'Curvy', 'Muscular', 'Full-Figured']
const hairColors = ['Black', 'Dark Brown', 'Light Brown', 'Blonde', 'Auburn', 'Red', 'Gray', 'White', 'Other']
const eyeColors = ['Brown', 'Blue', 'Green', 'Hazel', 'Gray', 'Amber']
const ethnicities = ['Caucasian', 'African American', 'Asian', 'Hispanic/Latino', 'Middle Eastern', 'Mixed', 'Other']

export function ProfileScreen() {
  const { setOnboardingStep, updateProfile, currentUser } = useAppStore()
  const [step, setStep] = useState<'partner1' | 'partner2' | 'couple'>('partner1')
  
  const [partner1, setPartner1] = useState<Partial<Partner>>({
    name: currentUser?.partner1.name || '',
    age: currentUser?.partner1.age || 30,
    occupation: currentUser?.partner1.occupation || '',
    bio: currentUser?.partner1.bio || '',
    images: currentUser?.partner1.images || [],
    stats: currentUser?.partner1.stats || {
      height: '',
      bodyType: '',
      ethnicity: '',
      hairColor: '',
      eyeColor: '',
    },
  })
  
  const [partner2, setPartner2] = useState<Partial<Partner>>({
    name: currentUser?.partner2.name || '',
    age: currentUser?.partner2.age || 30,
    occupation: currentUser?.partner2.occupation || '',
    bio: currentUser?.partner2.bio || '',
    images: currentUser?.partner2.images || [],
    stats: currentUser?.partner2.stats || {
      height: '',
      bodyType: '',
      ethnicity: '',
      hairColor: '',
      eyeColor: '',
    },
  })
  
  const [aboutUs, setAboutUs] = useState(currentUser?.aboutUs || '')
  const [city, setCity] = useState(currentUser?.location.city || '')
  const [state, setState] = useState(currentUser?.location.state || '')
  const [coupleImages, setCoupleImages] = useState<string[]>(currentUser?.images || [])

  const addDemoImage = (who: 'partner1' | 'partner2' | 'couple') => {
    const demoImages = {
      partner1: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      ],
      partner2: [
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
      ],
      couple: [
        'https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=800',
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800',
      ],
    }
    
    if (who === 'partner1' && (partner1.images?.length || 0) < 10) {
      const nextImage = demoImages.partner1[(partner1.images?.length || 0) % 2]
      setPartner1({ ...partner1, images: [...(partner1.images || []), nextImage] })
    } else if (who === 'partner2' && (partner2.images?.length || 0) < 10) {
      const nextImage = demoImages.partner2[(partner2.images?.length || 0) % 2]
      setPartner2({ ...partner2, images: [...(partner2.images || []), nextImage] })
    } else if (who === 'couple' && coupleImages.length < 10) {
      const nextImage = demoImages.couple[coupleImages.length % 2]
      setCoupleImages([...coupleImages, nextImage])
    }
  }

  const removeImage = (who: 'partner1' | 'partner2' | 'couple', index: number) => {
    if (who === 'partner1') {
      setPartner1({ ...partner1, images: partner1.images?.filter((_, i) => i !== index) })
    } else if (who === 'partner2') {
      setPartner2({ ...partner2, images: partner2.images?.filter((_, i) => i !== index) })
    } else {
      setCoupleImages(coupleImages.filter((_, i) => i !== index))
    }
  }

  const handleNext = () => {
    if (step === 'partner1') {
      setStep('partner2')
    } else if (step === 'partner2') {
      setStep('couple')
    } else {
      updateProfile({
        partner1: partner1 as Partner,
        partner2: partner2 as Partner,
        aboutUs,
        location: { city, state, country: 'USA' },
        images: coupleImages,
      })
      setOnboardingStep('questionnaire')
    }
  }

  const handleBack = () => {
    if (step === 'partner2') {
      setStep('partner1')
    } else if (step === 'couple') {
      setStep('partner2')
    } else {
      setOnboardingStep('verify')
    }
  }

  const currentPartner = step === 'partner1' ? partner1 : partner2
  const setCurrentPartner = step === 'partner1' ? setPartner1 : setPartner2

  const isStepValid = () => {
    if (step === 'partner1' || step === 'partner2') {
      const p = step === 'partner1' ? partner1 : partner2
      return p.name && p.age && p.occupation && (p.images?.length || 0) >= 1
    }
    return aboutUs && city && state
  }

  const renderPartnerForm = (partnerNum: 1 | 2) => {
    const partner = partnerNum === 1 ? partner1 : partner2
    const setPartner = partnerNum === 1 ? setPartner1 : setPartner2
    const who = partnerNum === 1 ? 'partner1' : 'partner2'

    return (
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-xl font-light tracking-wide mb-1">
            Partner {partnerNum} Profile
          </h2>
          <p className="text-sm text-muted-foreground">
            Tell us about yourself
          </p>
        </div>

        {/* Photo Grid */}
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-widest mb-3 block">
            Photos (up to 10)
          </label>
          <div className="grid grid-cols-4 gap-2">
            {partner.images?.map((img, index) => (
              <div key={index} className="relative aspect-square rounded-lg overflow-hidden group">
                <img src={img || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
                <button
                  onClick={() => removeImage(who, index)}
                  className="absolute top-1 right-1 w-6 h-6 bg-background/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {(partner.images?.length || 0) < 10 && (
              <button
                onClick={() => addDemoImage(who)}
                className="aspect-square rounded-lg border-2 border-dashed border-border hover:border-primary/50 flex flex-col items-center justify-center gap-1 transition-colors"
              >
                <Plus className="w-5 h-5 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">Add</span>
              </button>
            )}
          </div>
        </div>

        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
              Name
            </label>
            <Input
              value={partner.name}
              onChange={(e) => setPartner({ ...partner, name: e.target.value })}
              placeholder="First name"
              className="h-12 bg-input"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
              Age
            </label>
            <Input
              type="number"
              value={partner.age || ''}
              onChange={(e) => setPartner({ ...partner, age: parseInt(e.target.value) || 0 })}
              placeholder="Age"
              className="h-12 bg-input"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
              Height
            </label>
            <Input
              value={partner.stats?.height}
              onChange={(e) => setPartner({ ...partner, stats: { ...partner.stats!, height: e.target.value } })}
              placeholder="5ft 10in"
              className="h-12 bg-input"
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
            Occupation
          </label>
          <Input
            value={partner.occupation}
            onChange={(e) => setPartner({ ...partner, occupation: e.target.value })}
            placeholder="What do you do?"
            className="h-12 bg-input"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
              Body Type
            </label>
            <Select
              value={partner.stats?.bodyType}
              onValueChange={(v) => setPartner({ ...partner, stats: { ...partner.stats!, bodyType: v } })}
            >
              <SelectTrigger className="h-12 bg-input">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {bodyTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
              Ethnicity
            </label>
            <Select
              value={partner.stats?.ethnicity}
              onValueChange={(v) => setPartner({ ...partner, stats: { ...partner.stats!, ethnicity: v } })}
            >
              <SelectTrigger className="h-12 bg-input">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {ethnicities.map((e) => (
                  <SelectItem key={e} value={e}>{e}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
              Hair Color
            </label>
            <Select
              value={partner.stats?.hairColor}
              onValueChange={(v) => setPartner({ ...partner, stats: { ...partner.stats!, hairColor: v } })}
            >
              <SelectTrigger className="h-12 bg-input">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {hairColors.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
              Eye Color
            </label>
            <Select
              value={partner.stats?.eyeColor}
              onValueChange={(v) => setPartner({ ...partner, stats: { ...partner.stats!, eyeColor: v } })}
            >
              <SelectTrigger className="h-12 bg-input">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {eyeColors.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
            About Me
          </label>
          <Textarea
            value={partner.bio}
            onChange={(e) => setPartner({ ...partner, bio: e.target.value })}
            placeholder="Tell others about yourself..."
            className="min-h-[120px] bg-input resize-none"
          />
        </div>
      </div>
    )
  }

  const renderCoupleForm = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-xl font-light tracking-wide mb-1">
          About You as a Couple
        </h2>
        <p className="text-sm text-muted-foreground">
          Share your story together
        </p>
      </div>

      {/* Couple Photos */}
      <div>
        <label className="text-xs text-muted-foreground uppercase tracking-widest mb-3 block">
          Couple Photos (up to 10)
        </label>
        <div className="grid grid-cols-3 gap-2">
          {coupleImages.map((img, index) => (
            <div key={index} className="relative aspect-[4/3] rounded-lg overflow-hidden group">
              <img src={img || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => removeImage('couple', index)}
                className="absolute top-1 right-1 w-6 h-6 bg-background/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          {coupleImages.length < 10 && (
            <button
              onClick={() => addDemoImage('couple')}
              className="aspect-[4/3] rounded-lg border-2 border-dashed border-border hover:border-primary/50 flex flex-col items-center justify-center gap-1 transition-colors"
            >
              <Camera className="w-5 h-5 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground">Add Photo</span>
            </button>
          )}
        </div>
      </div>

      {/* Location */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
            City
          </label>
          <Input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Your city"
            className="h-12 bg-input"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
            State
          </label>
          <Input
            value={state}
            onChange={(e) => setState(e.target.value)}
            placeholder="State"
            className="h-12 bg-input"
          />
        </div>
      </div>

      <div>
        <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block">
          About Us
        </label>
        <Textarea
          value={aboutUs}
          onChange={(e) => setAboutUs(e.target.value)}
          placeholder="Tell others about your relationship, interests, and what you're looking for..."
          className="min-h-[160px] bg-input resize-none"
        />
      </div>
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col px-6 py-8 bg-background">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm tracking-wide">Back</span>
        </button>
        <Logo size="sm" showText={false} />
        <div className="w-16" />
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 justify-center mb-8">
        {['partner1', 'partner2', 'couple'].map((s, i) => (
          <div
            key={s}
            className={`h-1 rounded-full transition-all ${
              s === step
                ? 'w-8 bg-primary'
                : ['partner1', 'partner2', 'couple'].indexOf(step) > i
                ? 'w-4 bg-primary/50'
                : 'w-4 bg-border'
            }`}
          />
        ))}
      </div>

      <div className="flex-1 max-w-md mx-auto w-full overflow-y-auto pb-24">
        {step === 'partner1' && renderPartnerForm(1)}
        {step === 'partner2' && renderPartnerForm(2)}
        {step === 'couple' && renderCoupleForm()}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent">
        <Button
          onClick={handleNext}
          disabled={!isStepValid()}
          className="w-full h-14 text-base tracking-wider font-light max-w-md mx-auto flex"
        >
          {step === 'couple' ? 'Continue to Questionnaire' : 'Next'}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
