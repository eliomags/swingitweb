'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Card } from '@/components/ui/card'
import { Heart, X, MapPin, Sparkles, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CoupleProfile } from '@/lib/types'

export function DiscoverView() {
  const { getMatches, currentUser, startChat, navigateToChat } = useAppStore()
  const [selectedCouple, setSelectedCouple] = useState<CoupleProfile | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const matches = getMatches()

  if (selectedCouple) {
    return (
      <CoupleDetail 
        couple={selectedCouple} 
        score={currentUser?.compatibilityScores[selectedCouple.id] || 0}
        onBack={() => {
          setSelectedCouple(null)
          setCurrentImageIndex(0)
        }}
        onChat={() => {
          const chatId = startChat(selectedCouple.id)
          navigateToChat(chatId)
        }}
      />
    )
  }

  return (
    <div className="h-full overflow-y-auto pb-24 px-4 pt-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Stats */}
        <div className="flex items-center justify-between px-2">
          <div>
            <p className="text-2xl font-light text-foreground">{matches.length}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Potential Matches</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-light text-primary">
              {Math.max(...Object.values(currentUser?.compatibilityScores || { _: 0 }))}%
            </p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Top Match</p>
          </div>
        </div>

        {/* Match Cards */}
        <div className="space-y-4">
          {matches.map((couple) => {
            const score = currentUser?.compatibilityScores[couple.id] || 0
            
            return (
              <Card
                key={couple.id}
                className="overflow-hidden border-border/50 cursor-pointer hover:border-primary/30 transition-colors"
                onClick={() => setSelectedCouple(couple)}
              >
                {/* Images */}
                <div className="relative h-64">
                  <img
                    src={couple.images[0] || couple.partner1.images[0]}
                    alt={`${couple.partner1.name} & ${couple.partner2.name}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  
                  {/* Compatibility Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/90 backdrop-blur-sm">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span className="text-sm font-medium text-primary">{score}%</span>
                  </div>
                  
                  {/* Partner avatars */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-3">
                    <div className="flex -space-x-3">
                      <Avatar className="w-12 h-12 border-2 border-background">
                        <AvatarImage src={couple.partner1.images[0] || "/placeholder.svg"} />
                        <AvatarFallback>{couple.partner1.name[0]}</AvatarFallback>
                      </Avatar>
                      <Avatar className="w-12 h-12 border-2 border-background">
                        <AvatarImage src={couple.partner2.images[0] || "/placeholder.svg"} />
                        <AvatarFallback>{couple.partner2.name[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                    <div>
                      <p className="text-white font-medium text-shadow">
                        {couple.partner1.name} & {couple.partner2.name}
                      </p>
                      <div className="flex items-center gap-1 text-white/80 text-sm">
                        <MapPin className="w-3 h-3" />
                        <span>{couple.location.city}, {couple.location.state}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Brief info */}
                <div className="p-4">
                  <p className="text-sm text-muted-foreground line-clamp-2 font-light">
                    {couple.aboutUs}
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    {couple.preferences.interests.slice(0, 3).map((interest) => (
                      <span
                        key={interest}
                        className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {matches.length === 0 && (
          <div className="text-center py-12">
            <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No matches yet</p>
            <p className="text-sm text-muted-foreground mt-1">Complete your profile to find matches</p>
          </div>
        )}
      </div>
    </div>
  )
}

function CoupleDetail({ 
  couple, 
  score, 
  onBack, 
  onChat 
}: { 
  couple: CoupleProfile
  score: number
  onBack: () => void
  onChat: () => void
}) {
  const [imageIndex, setImageIndex] = useState(0)
  const [activePartner, setActivePartner] = useState<1 | 2>(1)
  
  const allImages = [
    ...couple.images,
    ...couple.partner1.images,
    ...couple.partner2.images,
  ].filter(Boolean)

  const currentPartner = activePartner === 1 ? couple.partner1 : couple.partner2

  return (
    <div className="h-full overflow-y-auto pb-24">
      {/* Image Gallery */}
      <div className="relative h-[50vh] bg-charcoal-light">
        <img
          src={allImages[imageIndex] || "/placeholder.svg"}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        {/* Navigation arrows */}
        {allImages.length > 1 && (
          <>
            <button
              onClick={() => setImageIndex((i) => (i > 0 ? i - 1 : allImages.length - 1))}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/50 backdrop-blur-sm flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setImageIndex((i) => (i < allImages.length - 1 ? i + 1 : 0))}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/50 backdrop-blur-sm flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
        
        {/* Image indicators */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-1.5">
          {allImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setImageIndex(i)}
              className={cn(
                "w-2 h-2 rounded-full transition-all",
                i === imageIndex ? "bg-primary w-6" : "bg-white/50"
              )}
            />
          ))}
        </div>
        
        {/* Back button */}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-background/50 backdrop-blur-sm flex items-center justify-center"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        {/* Compatibility badge */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 px-4 py-2 rounded-full bg-background/90 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-lg font-medium text-primary">{score}% Match</span>
        </div>
        
        {/* Names */}
        <div className="absolute bottom-4 left-4 right-4">
          <h2 className="text-2xl font-light text-white">
            {couple.partner1.name} & {couple.partner2.name}
          </h2>
          <div className="flex items-center gap-1 text-white/80">
            <MapPin className="w-4 h-4" />
            <span>{couple.location.city}, {couple.location.state}</span>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="px-4 py-6 space-y-6">
        {/* About Us */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">About Us</h3>
          <p className="text-foreground font-light leading-relaxed">{couple.aboutUs}</p>
        </div>
        
        {/* Interests */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {couple.preferences.interests.map((interest) => (
              <span
                key={interest}
                className="text-sm px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
        
        {/* Partner Details Toggle */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Meet the Partners</h3>
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setActivePartner(1)}
              className={cn(
                "flex-1 py-2 rounded-lg text-sm transition-colors",
                activePartner === 1
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              )}
            >
              {couple.partner1.name}
            </button>
            <button
              onClick={() => setActivePartner(2)}
              className={cn(
                "flex-1 py-2 rounded-lg text-sm transition-colors",
                activePartner === 2
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              )}
            >
              {couple.partner2.name}
            </button>
          </div>
          
          <Card className="p-4 border-border/50">
            <div className="flex items-start gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={currentPartner.images[0] || "/placeholder.svg"} />
                <AvatarFallback>{currentPartner.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-medium">{currentPartner.name}, {currentPartner.age}</p>
                <p className="text-sm text-muted-foreground">{currentPartner.occupation}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <p className="text-xs text-muted-foreground">Height</p>
                <p className="text-sm">{currentPartner.stats.height || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Body Type</p>
                <p className="text-sm">{currentPartner.stats.bodyType || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Hair</p>
                <p className="text-sm">{currentPartner.stats.hairColor || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Eyes</p>
                <p className="text-sm">{currentPartner.stats.eyeColor || 'Not specified'}</p>
              </div>
            </div>
            
            {currentPartner.bio && (
              <p className="mt-4 text-sm text-muted-foreground font-light">
                {currentPartner.bio}
              </p>
            )}
          </Card>
        </div>
        
        {/* Member info */}
        <div className="text-center text-xs text-muted-foreground pt-4 border-t border-border/50">
          Member since {new Date(couple.memberSince).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </div>
      </div>
      
      {/* Action buttons */}
      <div className="fixed bottom-20 left-0 right-0 px-4 py-4 bg-gradient-to-t from-background via-background to-transparent">
        <div className="flex gap-3 max-w-md mx-auto">
          <Button
            variant="outline"
            size="lg"
            className="flex-1 h-14 bg-transparent"
            onClick={onBack}
          >
            <X className="w-5 h-5 mr-2" />
            Pass
          </Button>
          <Button
            size="lg"
            className="flex-1 h-14"
            onClick={onChat}
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Message
          </Button>
        </div>
      </div>
    </div>
  )
}
