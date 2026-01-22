'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Logo, LogoMark } from '@/components/logo'
import { useAppStore } from '@/lib/store'
import { 
  Shield, 
  Heart, 
  Plane, 
  Users, 
  Lock, 
  CreditCard, 
  MessageCircle,
  Star,
  Check,
  ChevronRight,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const features = [
  {
    icon: Shield,
    title: 'Verified Couples Only',
    description: 'Dual phone verification ensures both partners consent and have access. No singles, no fakes.',
  },
  {
    icon: Heart,
    title: 'Sophisticated Matching',
    description: '15 psychology-based questions create deep compatibility scores. Find couples who truly align with your lifestyle.',
  },
  {
    icon: CreditCard,
    title: 'Refundable Deposit',
    description: '$1,000 deposit filters for serious members. Use it for trips or get it back when you leave (minus fees).',
  },
  {
    icon: Plane,
    title: 'Group Travel',
    description: 'Plan trips to curated adults-only resorts worldwide. Invite matched couples for unforgettable getaways.',
  },
  {
    icon: Lock,
    title: 'Complete Discretion',
    description: 'Bank-level encryption, no social media links, and strict privacy controls protect your identity.',
  },
  {
    icon: MessageCircle,
    title: 'Secure Messaging',
    description: 'End-to-end encrypted chat with photo sharing. Connect meaningfully before meeting.',
  },
]

const howItWorks = [
  {
    step: '01',
    title: 'Verify Together',
    description: 'Both partners enter their phone numbers and verify via SMS. This ensures mutual consent from day one.',
  },
  {
    step: '02',
    title: 'Make Your Deposit',
    description: 'A $1,000 refundable deposit filters for serious couples. Your money sits in your account wallet.',
  },
  {
    step: '03',
    title: 'Create Your Profile',
    description: 'Add photos and details for each partner. Tell your story as a couple.',
  },
  {
    step: '04',
    title: 'Answer Questions',
    description: 'Complete 15 carefully crafted questions. Your answers are locked and drive our matching algorithm.',
  },
  {
    step: '05',
    title: 'Discover & Add Friends',
    description: 'Browse couples ranked by compatibility. Mark your favorites as friends for easier trip planning.',
  },
  {
    step: '06',
    title: 'Connect & Travel',
    description: 'Chat with matches, plan trips together with friends, and use your wallet balance for resort bookings.',
  },
]

const testimonials = [
  {
    quote: "Finally, a platform that understands discretion and quality. The verification process gives us confidence that everyone here is genuine.",
    couple: "M & J",
    location: "Miami, FL",
    rating: 5,
  },
  {
    quote: "The matching algorithm is incredible. We've connected with couples who share our exact lifestyle preferences.",
    couple: "D & S",
    location: "Austin, TX",
    rating: 5,
  },
  {
    quote: "Our trip to Desire with two other SwingIt couples was unforgettable. The group travel feature is a game-changer.",
    couple: "R & K",
    location: "San Diego, CA",
    rating: 5,
  },
]

const resortHighlights = [
  {
    name: 'Desire Riviera Maya',
    location: 'Mexico',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
    type: 'Lifestyle Friendly',
  },
  {
    name: 'Hedonism II',
    location: 'Jamaica',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
    type: 'Clothing Optional',
  },
  {
    name: 'Temptation Cancun',
    location: 'Mexico',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
    type: 'Adults Only',
  },
  {
    name: 'Sea Mountain Inn',
    location: 'California',
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800',
    type: 'USA Resort',
  },
]

const faqs = [
  {
    q: 'What happens to my $1,000 deposit?',
    a: 'Your deposit goes into your SwingIt wallet. Use it for trip bookings through our platform. If you close your account, we refund the remaining balance minus any trip spending and transaction processing fees (approximately 6% total for deposit and refund processing).',
  },
  {
    q: 'How does the dual verification work?',
    a: 'Both partners must provide their phone numbers and enter verification codes sent via SMS. This ensures both people in the relationship consent to joining and both have independent access to the account.',
  },
  {
    q: 'Can I change my questionnaire answers?',
    a: 'No. Once you submit your answers, they are permanently locked. This ensures the integrity of our matching algorithm and prevents gaming the system.',
  },
  {
    q: 'What is the difference between matches and friends?',
    a: 'All couples you can see are potential matches based on compatibility. When you connect with a couple you really like, you can mark them as friends. Friends get priority in trip planning and you can easily filter to see just your friends.',
  },
  {
    q: 'How is my privacy protected?',
    a: 'We use bank-level encryption, never connect to social media, and allow you to control exactly what information is visible. All photos are stored securely and never shared externally.',
  },
  {
    q: 'Can I import my contacts to find friends already on the platform?',
    a: 'Yes! You can import your phone contacts, and we will match them against our member database. If any of your contacts are already members, you can add them directly as friends.',
  },
]

export function LandingPage() {
  const { setOnboardingStep, loginAsDemo } = useAppStore()
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const handleBeginJourney = () => {
    setOnboardingStep('phone')
  }

  const handleDemoLogin = (demoId: string) => {
    loginAsDemo(demoId)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/3 rounded-full blur-3xl" />
        </div>
        
        {/* Header */}
        <header className="relative z-10 px-6 py-6 flex items-center justify-between max-w-6xl mx-auto w-full">
          <Logo size="md" />
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              onClick={() => handleDemoLogin('demo-couple-1')}
            >
              Demo Login
            </Button>
          </div>
        </header>
        
        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center max-w-4xl mx-auto">
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm">
              <Sparkles className="w-4 h-4" />
              Exclusive Membership
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6 text-balance">
            Where Sophisticated Couples
            <span className="block text-primary">Find Connection</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground font-light max-w-2xl mb-10 text-pretty">
            An exclusive, members-only platform for verified couples seeking meaningful 
            connections. Dual verification, refundable deposits, and curated travel experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <Button 
              size="lg" 
              className="h-14 px-8 text-base tracking-wider relative z-10"
              onClick={handleBeginJourney}
            >
              Begin Your Journey
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
            <p className="text-sm text-muted-foreground">
              $1,000 refundable deposit required
            </p>
          </div>
          
          {/* Trust indicators */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>Dual Verification</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary" />
              <span>End-to-End Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-primary" />
              <span>Refundable Deposit</span>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="relative z-10 pb-8 flex justify-center">
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">
              Designed for <span className="text-primary">Discerning Couples</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every feature thoughtfully crafted to ensure quality connections 
              while maintaining the utmost discretion.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <Card key={i} className="p-6 bg-secondary/30 border-border/50 hover:border-primary/30 transition-colors">
                <feature.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-medium mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground font-light leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">
              Your Journey to <span className="text-primary">Connection</span>
            </h2>
            <p className="text-muted-foreground">
              A seamless experience from verification to your first couples getaway.
            </p>
          </div>
          
          <div className="space-y-8">
            {howItWorks.map((step, i) => (
              <div 
                key={i} 
                className="flex gap-6 items-start"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-light text-lg">{step.step}</span>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-medium mb-2">{step.title}</h3>
                  <p className="text-muted-foreground font-light">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deposit Explainer */}
      <section className="py-24 px-6 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 via-transparent to-transparent border-primary/20">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <h2 className="text-3xl font-light mb-4">
                  The <span className="text-primary">$1,000 Deposit</span>
                </h2>
                <p className="text-muted-foreground mb-6 font-light leading-relaxed">
                  Our refundable deposit model ensures every member is serious about 
                  meaningful connections. Your money works for you while you are a member.
                </p>
                <ul className="space-y-3">
                  {[
                    'Deposit goes directly into your wallet',
                    'Use wallet balance for trip bookings',
                    'Fully refundable when you leave',
                    'Only processing fees deducted (~6% total)',
                    'Unused balance returned within 5-7 days',
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-shrink-0">
                <div className="w-48 h-48 rounded-full bg-primary/20 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-4xl font-light text-primary">$1,000</p>
                    <p className="text-sm text-muted-foreground mt-1">Refundable</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Resorts Preview */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">
              Curated <span className="text-primary">Destinations</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Handpicked adults-only and lifestyle-friendly resorts around the world. 
              Plan group trips with your matches and friends.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {resortHighlights.map((resort, i) => (
              <Card key={i} className="overflow-hidden border-border/50 group">
                <div className="relative h-48">
                  <img 
                    src={resort.image || "/placeholder.svg"} 
                    alt={resort.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/90 text-primary-foreground mb-2 inline-block">
                      {resort.type}
                    </span>
                    <h3 className="text-white font-medium">{resort.name}</h3>
                    <p className="text-white/70 text-sm">{resort.location}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground">
              12+ resorts in Mexico, Caribbean, Jamaica & USA
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">
              Trusted by <span className="text-primary">Couples</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card key={i} className="p-6 bg-secondary/30 border-border/50">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-primary fill-primary" />
                  ))}
                </div>
                <p className="text-foreground/90 font-light mb-6 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{t.couple}</p>
                    <p className="text-sm text-muted-foreground">{t.location}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">
              Common <span className="text-primary">Questions</span>
            </h2>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <Card 
                key={i} 
                className={cn(
                  "border-border/50 overflow-hidden transition-colors",
                  expandedFaq === i && "border-primary/30"
                )}
              >
                <button
                  className="w-full p-6 text-left flex items-center justify-between"
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                >
                  <span className="font-medium pr-4">{faq.q}</span>
                  <ChevronRight 
                    className={cn(
                      "w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform",
                      expandedFaq === i && "rotate-90"
                    )} 
                  />
                </button>
                {expandedFaq === i && (
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-muted-foreground font-light leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-card/50">
        <div className="max-w-2xl mx-auto text-center">
          <LogoMark size="lg" className="mx-auto mb-8" />
          <h2 className="text-3xl md:text-4xl font-light mb-4">
            Ready to Begin?
          </h2>
          <p className="text-muted-foreground mb-8 font-light">
            Join a community of verified, sophisticated couples seeking 
            genuine connections and unforgettable experiences.
          </p>
          <Button 
            size="lg" 
            className="h-14 px-8 text-base tracking-wider relative z-10"
            onClick={handleBeginJourney}
          >
            Start Your Journey
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            $1,000 refundable deposit - Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo size="sm" />
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="/us" className="hover:text-foreground transition-colors">User Stories</a>
            <a href="/architecture" className="hover:text-foreground transition-colors">Architecture</a>
          </div>
          <p className="text-xs text-muted-foreground">
            2025 SwingIt. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
