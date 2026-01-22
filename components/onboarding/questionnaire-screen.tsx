'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { LogoMark } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'
import { ArrowLeft, Lock, Calendar, HeartPulse, Plane, Users, Sparkles, Shield, MessageCircle, Smartphone, EyeOff, Infinity, Heart, Palmtree as PalmTree, Compass, Map } from 'lucide-react'
import { cn } from '@/lib/utils'
import { matchingQuestions, questionCategories } from '@/lib/questions'

const iconMap: Record<string, React.ReactNode> = {
  'calendar': <Calendar className="w-8 h-8" />,
  'heart-pulse': <HeartPulse className="w-8 h-8" />,
  'plane': <Plane className="w-8 h-8" />,
  'users': <Users className="w-8 h-8" />,
  'sparkles': <Sparkles className="w-8 h-8" />,
  'shield': <Shield className="w-8 h-8" />,
  'message-circle': <MessageCircle className="w-8 h-8" />,
  'lock': <Lock className="w-8 h-8" />,
  'smartphone': <Smartphone className="w-8 h-8" />,
  'eye-off': <EyeOff className="w-8 h-8" />,
  'infinity': <Infinity className="w-8 h-8" />,
  'heart': <Heart className="w-8 h-8" />,
  'palm-tree': <PalmTree className="w-8 h-8" />,
  'compass': <Compass className="w-8 h-8" />,
  'map': <Map className="w-8 h-8" />,
}

export function QuestionnaireScreen() {
  const { setOnboardingStep, answerQuestion, completeQuestionnaire, currentUser } = useAppStore()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [showIntro, setShowIntro] = useState(true)

  const currentQuestion = matchingQuestions[currentIndex]
  const progress = ((currentIndex) / matchingQuestions.length) * 100
  const existingAnswer = currentUser?.questionnaireAnswers.find(
    a => a.questionId === currentQuestion?.id
  )

  useEffect(() => {
    if (existingAnswer) {
      setSelectedOption(existingAnswer.answerId)
    } else {
      setSelectedOption(null)
    }
  }, [currentIndex, existingAnswer])

  const handleSelect = (optionId: string) => {
    if (isAnimating) return
    
    setSelectedOption(optionId)
    setIsAnimating(true)
    
    // Save answer
    answerQuestion({
      questionId: currentQuestion.id,
      answerId: optionId,
      answeredAt: new Date().toISOString(),
    })
    
    // Animate to next question
    setTimeout(() => {
      if (currentIndex < matchingQuestions.length - 1) {
        setCurrentIndex(currentIndex + 1)
        setSelectedOption(null)
      }
      setIsAnimating(false)
    }, 600)
  }

  const handleComplete = () => {
    completeQuestionnaire()
  }

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    } else if (showIntro) {
      setOnboardingStep('profile')
    } else {
      setShowIntro(true)
    }
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      lifestyle: 'from-amber-500/20 to-amber-600/5',
      intimacy: 'from-rose-500/20 to-rose-600/5',
      communication: 'from-sky-500/20 to-sky-600/5',
      values: 'from-emerald-500/20 to-emerald-600/5',
      adventure: 'from-violet-500/20 to-violet-600/5',
    }
    return colors[category] || 'from-primary/20 to-primary/5'
  }

  if (showIntro) {
    return (
      <div className="min-h-screen flex flex-col px-6 py-8 bg-background">
        <button
          onClick={() => setOnboardingStep('profile')}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm tracking-wide">Back</span>
        </button>
        
        <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto text-center">
          <LogoMark size={80} className="mb-8" />
          
          <h1 className="text-2xl font-light tracking-wide mb-4">
            Compatibility Questionnaire
          </h1>
          
          <p className="text-muted-foreground font-light leading-relaxed mb-8">
            These 15 questions help us understand your values, preferences, and desires 
            to find your most compatible matches.
          </p>
          
          <div className="w-full space-y-4 mb-12">
            {questionCategories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center gap-4 p-4 rounded-lg border border-border/50 bg-card/50"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  {iconMap[cat.icon]}
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium">{cat.name}</p>
                  <p className="text-xs text-muted-foreground">{cat.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex items-center gap-2 text-amber-500/80 mb-8 p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <Lock className="w-4 h-4 flex-shrink-0" />
            <p className="text-xs text-left">
              Your answers cannot be changed once submitted. This ensures authentic matching.
            </p>
          </div>
          
          <Button
            onClick={() => setShowIntro(false)}
            className="w-full h-14 text-base tracking-wider font-light"
          >
            Begin Questionnaire
          </Button>
        </div>
      </div>
    )
  }

  const isLastQuestion = currentIndex === matchingQuestions.length - 1
  const allAnswered = currentUser?.questionnaireAnswers.length === matchingQuestions.length

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <LogoMark size={32} />
        <div className="text-sm text-muted-foreground">
          {currentIndex + 1}/{matchingQuestions.length}
        </div>
      </div>
      
      {/* Progress bar */}
      <div className="px-6">
        <div className="h-1 bg-border rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div 
          className={cn(
            "w-full max-w-md transition-all duration-300",
            isAnimating ? "opacity-0 translate-x-8" : "opacity-100 translate-x-0"
          )}
        >
          {/* Category badge */}
          <div className="flex justify-center mb-6">
            <span className="text-xs uppercase tracking-widest text-muted-foreground px-3 py-1 rounded-full border border-border">
              {questionCategories.find(c => c.id === currentQuestion.category)?.name}
            </span>
          </div>
          
          {/* Question Card */}
          <div className={cn(
            "rounded-2xl p-8 bg-gradient-to-br border border-border/50",
            getCategoryColor(currentQuestion.category)
          )}>
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-background/80 flex items-center justify-center text-primary">
                {iconMap[currentQuestion.icon]}
              </div>
            </div>
            
            {/* Question */}
            <h2 className="text-xl font-light text-center leading-relaxed mb-8">
              {currentQuestion.question}
            </h2>
            
            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option.id)}
                  disabled={isAnimating}
                  className={cn(
                    "w-full p-4 rounded-xl text-left transition-all duration-200",
                    "border",
                    selectedOption === option.id
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background/60 border-border/50 hover:border-primary/50 hover:bg-background/80"
                  )}
                >
                  <span className="text-sm font-light leading-relaxed">
                    {option.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Complete Button */}
      {isLastQuestion && allAnswered && (
        <div className="px-6 pb-8">
          <Button
            onClick={handleComplete}
            className="w-full h-14 text-base tracking-wider font-light max-w-md mx-auto flex"
          >
            Complete & Find Matches
          </Button>
        </div>
      )}
    </div>
  )
}
