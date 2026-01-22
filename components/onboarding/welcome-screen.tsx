'use client'

import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'
import { demoCredentials } from '@/lib/demo-data'

export function WelcomeScreen() {
  const { setOnboardingStep, loginAsDemo } = useAppStore()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-background">
      <div className="w-full max-w-md flex flex-col items-center text-center">
        {/* Subtle ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        
        <Logo size="xl" className="mb-8 relative z-10" />
        
        <p className="text-muted-foreground text-lg leading-relaxed mb-4 max-w-sm font-light tracking-wide">
          An exclusive community for sophisticated couples seeking meaningful connections
        </p>
        
        <div className="w-16 h-px bg-primary/30 my-8" />
        
        <p className="text-sm text-muted-foreground mb-12 font-light">
          Membership by invitation only
          <br />
          <span className="text-primary">$1,000 per couple annually</span>
        </p>
        
        <Button
          onClick={() => setOnboardingStep('phone')}
          className="w-full h-14 text-base tracking-wider font-light bg-primary hover:bg-primary/90 text-primary-foreground relative z-10"
        >
          Begin Your Journey
        </Button>
        
        <div className="mt-16 w-full">
          <p className="text-xs text-muted-foreground mb-4 uppercase tracking-widest">
            Demo Accounts
          </p>
          <div className="space-y-2">
            {demoCredentials.map((demo, index) => (
              <button
                key={demo.couple.id}
                onClick={() => loginAsDemo(demo.couple.id)}
                className="w-full p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-colors text-left group"
              >
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 rounded-full bg-charcoal-light border-2 border-background overflow-hidden">
                      <img
                        src={demo.couple.partner1.images[0] || "/placeholder.svg"}
                        alt={demo.couple.partner1.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-charcoal-light border-2 border-background overflow-hidden">
                      <img
                        src={demo.couple.partner2.images[0] || "/placeholder.svg"}
                        alt={demo.couple.partner2.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground group-hover:text-primary transition-colors">
                      {demo.couple.partner1.name} & {demo.couple.partner2.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {demo.couple.location.city}, {demo.couple.location.state}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Demo {index + 1}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
