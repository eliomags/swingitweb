'use client'

import React from "react"
import { useState, useMemo } from 'react'
import { useAppStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { 
  ChevronLeft, 
  MapPin, 
  Star, 
  Check,
  Plane,
  Calendar,
  Users,
  ExternalLink,
  ArrowRight,
  Clock,
  Wallet,
  ChevronDown,
  MessageCircle,
  UserPlus,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Resort, TripProposal, Flight, CoupleProfile } from '@/lib/types'
import { generateFlightOptions, findNearestAirport } from '@/lib/flights'

type ViewState = 'plan' | 'resorts' | 'resort-detail' | 'booking' | 'trips' | 'trip-detail'

// Get days in month helper
function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

// Generate years (current + next 2)
function getYearOptions(): number[] {
  const currentYear = new Date().getFullYear()
  return [currentYear, currentYear + 1, currentYear + 2]
}

// Month names
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 
                'July', 'August', 'September', 'October', 'November', 'December']

export function TripsView() {
  const { 
    resorts, 
    trips, 
    currentUser, 
    couples, 
    proposeTrip, 
    inviteToTrip, 
    payForTrip, 
    getFriends, 
    isFriend,
    startChat,
    startGroupChat,
    chats,
    navigateToChat,
  } = useAppStore()
  
  const [selectedResort, setSelectedResort] = useState<Resort | null>(null)
  const [selectedTrip, setSelectedTrip] = useState<TripProposal | null>(null)
  const [view, setView] = useState<ViewState>('plan')
  const [filter, setFilter] = useState<'all' | 'lifestyle' | 'usa'>('all')
  
  // Global date selection state
  const today = new Date()
  const defaultCheckIn = new Date(today)
  defaultCheckIn.setDate(defaultCheckIn.getDate() + 14)
  const defaultCheckOut = new Date(defaultCheckIn)
  defaultCheckOut.setDate(defaultCheckOut.getDate() + 7)
  
  const [checkInYear, setCheckInYear] = useState(defaultCheckIn.getFullYear())
  const [checkInMonth, setCheckInMonth] = useState(defaultCheckIn.getMonth())
  const [checkInDay, setCheckInDay] = useState(defaultCheckIn.getDate())
  
  const [checkOutYear, setCheckOutYear] = useState(defaultCheckOut.getFullYear())
  const [checkOutMonth, setCheckOutMonth] = useState(defaultCheckOut.getMonth())
  const [checkOutDay, setCheckOutDay] = useState(defaultCheckOut.getDate())
  
  // Companion selection - FIRST step
  const [selectedCompanions, setSelectedCompanions] = useState<string[]>([])
  
  // Booking state
  const [selectedPackage, setSelectedPackage] = useState<Resort['packages'][0] | null>(null)
  const [bookingStep, setBookingStep] = useState<'package' | 'flights' | 'review'>('package')
  const [selectedOutboundFlight, setSelectedOutboundFlight] = useState<Flight | null>(null)
  const [selectedReturnFlight, setSelectedReturnFlight] = useState<Flight | null>(null)

  // Computed dates
  const checkInDate = useMemo(() => {
    return `${checkInYear}-${String(checkInMonth + 1).padStart(2, '0')}-${String(checkInDay).padStart(2, '0')}`
  }, [checkInYear, checkInMonth, checkInDay])
  
  const checkOutDate = useMemo(() => {
    return `${checkOutYear}-${String(checkOutMonth + 1).padStart(2, '0')}-${String(checkOutDay).padStart(2, '0')}`
  }, [checkOutYear, checkOutMonth, checkOutDay])

  const filteredResorts = resorts.filter(resort => {
    if (filter === 'lifestyle') return resort.lifestyleFriendly
    if (filter === 'usa') return resort.country === 'USA'
    return true
  })

  // Get friends and other matches
  const friends = getFriends()
  const otherMatches = couples.filter(c => !isFriend(c.id))

  // Generate flight preview for each resort
  const resortFlightPreviews = useMemo(() => {
    if (!currentUser?.location) return {}
    
    const previews: Record<string, { cheapest: number; fastest: string; count: number }> = {}
    
    resorts.forEach(resort => {
      const flights = generateFlightOptions(
        currentUser.location.city,
        currentUser.location.state,
        resort.id,
        checkInDate,
        checkOutDate
      )
      
      const outbound = flights.filter(f => f.direction === 'outbound')
      if (outbound.length > 0) {
        const cheapest = Math.min(...outbound.map(f => f.price))
        const fastest = outbound.sort((a, b) => {
          const aDur = parseInt(a.duration.replace('h', ''))
          const bDur = parseInt(b.duration.replace('h', ''))
          return aDur - bDur
        })[0]?.duration || 'N/A'
        
        previews[resort.id] = {
          cheapest: cheapest * 2,
          fastest,
          count: outbound.length
        }
      }
    })
    
    return previews
  }, [resorts, currentUser, checkInDate, checkOutDate])

  // Generate flight options for booking
  const flightOptions = useMemo(() => {
    if (!selectedResort || !currentUser?.location) return []
    return generateFlightOptions(
      currentUser.location.city,
      currentUser.location.state,
      selectedResort.id,
      checkInDate,
      checkOutDate
    )
  }, [selectedResort, currentUser, checkInDate, checkOutDate])

  const outboundFlights = flightOptions.filter(f => f.direction === 'outbound')
  const returnFlights = flightOptions.filter(f => f.direction === 'return')

  // Calculate total cost
  const calculateTotalCost = () => {
    let total = 0
    if (selectedPackage) total += selectedPackage.price
    if (selectedOutboundFlight) total += selectedOutboundFlight.price * 2
    if (selectedReturnFlight) total += selectedReturnFlight.price * 2
    return total
  }

  const handleCreateTrip = () => {
    if (!selectedResort || !selectedPackage) return
    
    const tripId = proposeTrip(
      selectedResort.id, 
      { checkIn: checkInDate, checkOut: checkOutDate },
      selectedPackage,
      selectedOutboundFlight,
      selectedReturnFlight
    )
    
    selectedCompanions.forEach(coupleId => {
      inviteToTrip(tripId, coupleId)
    })
    
    resetBookingState()
    setView('trips')
  }

  const resetBookingState = () => {
    setSelectedResort(null)
    setSelectedPackage(null)
    setBookingStep('package')
    setSelectedOutboundFlight(null)
    setSelectedReturnFlight(null)
  }

  // Open group chat for a specific trip
  const openTripChat = (trip: TripProposal, e?: React.MouseEvent) => {
    if (e) e.stopPropagation()
    const otherParticipants = trip.participants.filter(p => p !== currentUser?.id)
    let chatId: string | undefined
    if (otherParticipants.length === 1) {
      chatId = startChat(otherParticipants[0])
    } else if (otherParticipants.length > 1) {
      chatId = startGroupChat(otherParticipants)
    }
    if (chatId) navigateToChat(chatId)
  }

  // My trips
  const myTrips = trips.filter(t => 
    t.proposedBy === currentUser?.id || 
    t.participants.includes(currentUser?.id || '') ||
    t.pendingApprovals.includes(currentUser?.id || '')
  )

  const pendingInvites = trips.filter(t => 
    t.pendingApprovals.includes(currentUser?.id || '')
  )

  // User's departure airport
  const userAirport = currentUser?.location 
    ? findNearestAirport(currentUser.location.city, currentUser.location.state)
    : null

  // Select Dropdown Component
  const SelectDropdown = ({ 
    value, 
    options, 
    onChange, 
    label 
  }: { 
    value: number
    options: { value: number; label: string }[]
    onChange: (v: number) => void
    label: string
  }) => (
    <div className="relative">
      <label className="text-xs text-muted-foreground uppercase tracking-widest mb-1 block">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-12 px-4 pr-10 rounded-lg bg-secondary border border-border/50 text-foreground appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
      </div>
    </div>
  )

  // Companion Card Component
  const CompanionCard = ({ couple, isSelected, isFriendCouple }: { couple: CoupleProfile; isSelected: boolean; isFriendCouple: boolean }) => {
    const compatibility = currentUser?.compatibilityScores?.[couple.id] || 0
    const coupleAirport = findNearestAirport(couple.location.city, couple.location.state)
    
    return (
      <button
        onClick={() => {
          if (isSelected) {
            setSelectedCompanions(selectedCompanions.filter(id => id !== couple.id))
          } else {
            setSelectedCompanions([...selectedCompanions, couple.id])
          }
        }}
        className={cn(
          "w-full flex items-center gap-3 p-4 rounded-lg transition-colors text-left",
          isSelected 
            ? "bg-primary/10 border border-primary/30" 
            : "bg-secondary/50 hover:bg-secondary border border-transparent"
        )}
      >
        <div className="flex -space-x-2">
          <img 
            src={couple.partner1.images[0] || "/placeholder.svg"} 
            alt={couple.partner1.name}
            className="w-10 h-10 rounded-full border-2 border-background object-cover"
          />
          <img 
            src={couple.partner2.images[0] || "/placeholder.svg"} 
            alt={couple.partner2.name}
            className="w-10 h-10 rounded-full border-2 border-background object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-medium truncate">{couple.partner1.name} & {couple.partner2.name}</p>
            {isFriendCouple && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary shrink-0">Friend</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3 shrink-0" />
            <span className="truncate">{couple.location.city}</span>
            {coupleAirport && (
              <>
                <Plane className="w-3 h-3 shrink-0" />
                <span>{coupleAirport.code}</span>
              </>
            )}
          </div>
        </div>
        <div className="text-right shrink-0">
          <span className="text-sm text-primary">{compatibility}%</span>
          {isSelected && <Check className="w-4 h-4 text-primary ml-2 inline" />}
        </div>
      </button>
    )
  }

  // MAIN VIEW: Plan Trip (First Step - Select Companions & Dates)
  if (view === 'plan') {
    return (
      <div className="h-full overflow-y-auto pb-24">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-background border-b border-border/50 px-4 py-4">
          <div className="flex items-center justify-between max-w-md mx-auto">
            <h1 className="text-xl font-light tracking-wide">Plan a Trip</h1>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setView('trips')}
              className="text-muted-foreground"
            >
              My Trips ({myTrips.length})
            </Button>
          </div>
        </div>

        <div className="px-4 py-6 max-w-md mx-auto space-y-8">
          {/* Step 1: Who are you traveling with? */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-medium">1</div>
              <h2 className="text-lg font-medium">Who are you traveling with?</h2>
            </div>
            
            {selectedCompanions.length > 0 && (
              <div className="mb-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
                <div className="flex items-center mb-2">
                  <span className="text-sm text-muted-foreground">
                    {selectedCompanions.length + 1} couples traveling together
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedCompanions.map(id => {
                    const couple = [...friends, ...otherMatches].find(c => c.id === id)
                    if (!couple) return null
                    return (
                      <div key={id} className="flex items-center gap-1 px-2 py-1 bg-secondary rounded-full text-sm">
                        <span>{couple.partner1.name} & {couple.partner2.name}</span>
                        <button
                          onClick={() => setSelectedCompanions(selectedCompanions.filter(cid => cid !== id))}
                          className="p-0.5 hover:bg-muted rounded-full"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Friends Section */}
            {friends.length > 0 && (
              <div className="mb-4">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Your Friends</h3>
                <div className="space-y-2">
                  {friends.map((couple) => (
                    <CompanionCard 
                      key={couple.id}
                      couple={couple}
                      isSelected={selectedCompanions.includes(couple.id)}
                      isFriendCouple={true}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Other Matches Section */}
            {otherMatches.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                  {friends.length > 0 ? 'Other Matches' : 'Matched Couples'}
                </h3>
                <div className="space-y-2">
                  {otherMatches.map((couple) => (
                    <CompanionCard 
                      key={couple.id}
                      couple={couple}
                      isSelected={selectedCompanions.includes(couple.id)}
                      isFriendCouple={false}
                    />
                  ))}
                </div>
              </div>
            )}

            {friends.length === 0 && otherMatches.length === 0 && (
              <Card className="p-6 text-center border-dashed">
                <Users className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-muted-foreground">No matches yet</p>
                <p className="text-xs text-muted-foreground mt-1">Discover couples to plan trips together</p>
              </Card>
            )}
          </div>

          {/* Step 2: Select Dates */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-medium">2</div>
              <h2 className="text-lg font-medium">When do you want to travel?</h2>
            </div>
            
            <Card className="p-4">
              {/* Check-in Date */}
              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Check-in</p>
                <div className="grid grid-cols-3 gap-2">
                  <SelectDropdown
                    value={checkInMonth}
                    options={MONTHS.map((m, i) => ({ value: i, label: m }))}
                    onChange={setCheckInMonth}
                    label="Month"
                  />
                  <SelectDropdown
                    value={checkInDay}
                    options={Array.from({ length: getDaysInMonth(checkInYear, checkInMonth) }, (_, i) => ({ value: i + 1, label: String(i + 1) }))}
                    onChange={setCheckInDay}
                    label="Day"
                  />
                  <SelectDropdown
                    value={checkInYear}
                    options={getYearOptions().map(y => ({ value: y, label: String(y) }))}
                    onChange={setCheckInYear}
                    label="Year"
                  />
                </div>
              </div>

              {/* Check-out Date */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">Check-out</p>
                <div className="grid grid-cols-3 gap-2">
                  <SelectDropdown
                    value={checkOutMonth}
                    options={MONTHS.map((m, i) => ({ value: i, label: m }))}
                    onChange={setCheckOutMonth}
                    label="Month"
                  />
                  <SelectDropdown
                    value={checkOutDay}
                    options={Array.from({ length: getDaysInMonth(checkOutYear, checkOutMonth) }, (_, i) => ({ value: i + 1, label: String(i + 1) }))}
                    onChange={setCheckOutDay}
                    label="Day"
                  />
                  <SelectDropdown
                    value={checkOutYear}
                    options={getYearOptions().map(y => ({ value: y, label: String(y) }))}
                    onChange={setCheckOutYear}
                    label="Year"
                  />
                </div>
              </div>

              {/* Trip Summary */}
              <div className="mt-4 pt-4 border-t border-border/50">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Trip Duration</span>
                  <span className="font-medium">
                    {Math.ceil((new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 60 * 60 * 24))} nights
                  </span>
                </div>
                {userAirport && (
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-muted-foreground">Departing From</span>
                    <span className="font-medium">{userAirport.code} - {userAirport.city}</span>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Continue Button */}
          <Button
            className="w-full h-14 text-base"
            onClick={() => setView('resorts')}
          >
            Browse Resorts
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    )
  }

  // Resorts List View
  if (view === 'resorts') {
    return (
      <div className="h-full overflow-y-auto pb-24">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-background border-b border-border/50 px-4 py-4">
          <div className="flex items-center gap-3 max-w-md mx-auto">
            <button 
              onClick={() => setView('plan')} 
              className="p-2 -ml-2 hover:bg-secondary rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h2 className="font-medium">Select a Resort</h2>
              <p className="text-sm text-muted-foreground">
                {new Date(checkInDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(checkOutDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                {selectedCompanions.length > 0 && ` • ${selectedCompanions.length + 1} couples`}
              </p>
            </div>
          </div>
        </div>

        <div className="px-4 py-4 max-w-md mx-auto">
          {/* Filter Tabs */}
          <div className="flex gap-2 mb-4">
            {[
              { id: 'all', label: 'All' },
              { id: 'lifestyle', label: 'Lifestyle' },
              { id: 'usa', label: 'USA Only' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id as typeof filter)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm transition-colors",
                  filter === f.id 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Resort Cards */}
          <div className="space-y-4">
            {filteredResorts.map((resort) => {
              const flightPreview = resortFlightPreviews[resort.id]
              
              return (
                <button
                  key={resort.id}
                  onClick={() => {
                    setSelectedResort(resort)
                    setView('resort-detail')
                  }}
                  className="w-full text-left"
                >
                  <Card className="overflow-hidden hover:border-primary/30 transition-colors">
                    <div className="aspect-[16/9] relative">
                      <img 
                        src={resort.images[0] || "/placeholder.svg"} 
                        alt={resort.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <h3 className="font-medium text-white">{resort.name}</h3>
                        <div className="flex items-center gap-2 text-white/80 text-sm">
                          <MapPin className="w-3 h-3" />
                          <span>{resort.location}, {resort.country}</span>
                        </div>
                      </div>
                      {resort.lifestyleFriendly && (
                        <span className="absolute top-3 right-3 px-2 py-1 bg-primary/90 text-primary-foreground text-xs rounded-full">
                          Lifestyle Friendly
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-primary fill-primary" />
                          <span className="text-sm font-medium">{resort.rating}</span>
                          <span className="text-sm text-muted-foreground">({resort.reviewCount})</span>
                        </div>
                        <span className="text-primary font-medium">
                          From ${resort.packages[0]?.price.toLocaleString()}
                        </span>
                      </div>
                      {flightPreview && (
                        <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-border/50">
                          <div className="flex items-center gap-1">
                            <Plane className="w-3 h-3" />
                            <span>From ${flightPreview.cheapest}/couple</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{flightPreview.fastest}</span>
                          </div>
                          <span>{flightPreview.count} options</span>
                        </div>
                      )}
                    </div>
                  </Card>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // Resort Detail View
  if (view === 'resort-detail' && selectedResort) {
    return (
      <ResortDetail
        resort={selectedResort}
        flightPreview={resortFlightPreviews[selectedResort.id]}
        checkIn={checkInDate}
        checkOut={checkOutDate}
        companionCount={selectedCompanions.length}
        onBack={() => {
          setSelectedResort(null)
          setView('resorts')
        }}
        onBook={() => {
          setBookingStep('package')
          setView('booking')
        }}
      />
    )
  }

  // Booking Flow
  if (view === 'booking' && selectedResort) {
    return (
      <div className="h-full overflow-y-auto pb-24">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-background border-b border-border/50 px-4 py-4">
          <div className="flex items-center gap-3 max-w-md mx-auto">
            <button 
              onClick={() => {
                if (bookingStep === 'package') {
                  setView('resort-detail')
                } else if (bookingStep === 'flights') {
                  setBookingStep('package')
                } else {
                  setBookingStep('flights')
                }
              }} 
              className="p-2 -ml-2 hover:bg-secondary rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h2 className="font-medium">{selectedResort.name}</h2>
              <p className="text-sm text-muted-foreground">
                {bookingStep === 'package' && 'Select Package'}
                {bookingStep === 'flights' && 'Select Flights'}
                {bookingStep === 'review' && 'Review & Confirm'}
              </p>
            </div>
          </div>
          
          {/* Progress */}
          <div className="flex gap-2 mt-4 max-w-md mx-auto">
            {['package', 'flights', 'review'].map((step, i) => (
              <div 
                key={step}
                className={cn(
                  "flex-1 h-1 rounded-full",
                  ['package', 'flights', 'review'].indexOf(bookingStep) >= i 
                    ? "bg-primary" 
                    : "bg-secondary"
                )}
              />
            ))}
          </div>
        </div>

        <div className="px-4 py-6 max-w-md mx-auto">
          {/* Package Selection */}
          {bookingStep === 'package' && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Select your accommodation package
              </p>
              
              {selectedResort.packages.map((pkg) => (
                <button
                  key={pkg.name}
                  onClick={() => setSelectedPackage(pkg)}
                  className={cn(
                    "w-full p-4 rounded-lg border text-left transition-all",
                    selectedPackage?.name === pkg.name 
                      ? "border-primary bg-primary/5" 
                      : "border-border/50 hover:border-primary/30"
                  )}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-medium">{pkg.name}</h4>
                      <p className="text-xs text-muted-foreground">{pkg.duration}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-primary font-medium">${pkg.price.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">per couple</p>
                    </div>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {pkg.includes.slice(0, 4).map((item, i) => (
                      <li key={i} className="flex items-center gap-1">
                        <Check className="w-3 h-3 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}

              <Button
                className="w-full h-12"
                disabled={!selectedPackage}
                onClick={() => setBookingStep('flights')}
              >
                Continue to Flights
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {/* Flight Selection */}
          {bookingStep === 'flights' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Outbound Flight</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {userAirport?.code} to {selectedResort.location} on {new Date(checkInDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
                <div className="space-y-2">
                  {outboundFlights.length > 0 ? outboundFlights.map(flight => (
                    <button
                      key={flight.id}
                      onClick={() => setSelectedOutboundFlight(flight)}
                      className={cn(
                        "w-full p-4 rounded-lg border text-left transition-all",
                        selectedOutboundFlight?.id === flight.id
                          ? "border-primary bg-primary/5"
                          : "border-border/50 hover:border-primary/30"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{flight.airline}</p>
                          <p className="text-xs text-muted-foreground">{flight.flightNumber} • {flight.direct ? 'Direct' : 'Connecting'}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${(flight.price * 2).toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">per couple</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                        <span>{flight.departure.time}</span>
                        <ArrowRight className="w-3 h-3" />
                        <span>{flight.arrival.time}</span>
                        <span className="ml-auto">{flight.duration}</span>
                      </div>
                    </button>
                  )) : (
                    <p className="text-sm text-muted-foreground p-4 bg-secondary rounded-lg">No flights available for this route</p>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Return Flight</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {selectedResort.location} to {userAirport?.code} on {new Date(checkOutDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
                <div className="space-y-2">
                  {returnFlights.length > 0 ? returnFlights.map(flight => (
                    <button
                      key={flight.id}
                      onClick={() => setSelectedReturnFlight(flight)}
                      className={cn(
                        "w-full p-4 rounded-lg border text-left transition-all",
                        selectedReturnFlight?.id === flight.id
                          ? "border-primary bg-primary/5"
                          : "border-border/50 hover:border-primary/30"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{flight.airline}</p>
                          <p className="text-xs text-muted-foreground">{flight.flightNumber} • {flight.direct ? 'Direct' : 'Connecting'}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${(flight.price * 2).toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">per couple</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                        <span>{flight.departure.time}</span>
                        <ArrowRight className="w-3 h-3" />
                        <span>{flight.arrival.time}</span>
                        <span className="ml-auto">{flight.duration}</span>
                      </div>
                    </button>
                  )) : (
                    <p className="text-sm text-muted-foreground p-4 bg-secondary rounded-lg">No flights available for this route</p>
                  )}
                </div>
              </div>

              <Button
                className="w-full h-12"
                onClick={() => setBookingStep('review')}
              >
                Review Trip
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {/* Review */}
          {bookingStep === 'review' && (
            <div className="space-y-6">
              <Card className="p-4">
                <h3 className="font-medium mb-4">Trip Summary</h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Resort</span>
                    <span>{selectedResort.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Dates</span>
                    <span>
                      {new Date(checkInDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(checkOutDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Package</span>
                    <span>{selectedPackage?.name}</span>
                  </div>
                  {selectedCompanions.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Traveling With</span>
                      <span>{selectedCompanions.length} other couple(s)</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-border/50 mt-4 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Package</span>
                    <span>${selectedPackage?.price.toLocaleString()}</span>
                  </div>
                  {selectedOutboundFlight && (
                    <div className="flex justify-between text-sm">
                      <span>Outbound Flight</span>
                      <span>${(selectedOutboundFlight.price * 2).toLocaleString()}</span>
                    </div>
                  )}
                  {selectedReturnFlight && (
                    <div className="flex justify-between text-sm">
                      <span>Return Flight</span>
                      <span>${(selectedReturnFlight.price * 2).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-medium pt-2 border-t border-border/50">
                    <span>Total (per couple)</span>
                    <span className="text-primary">${calculateTotalCost().toLocaleString()}</span>
                  </div>
                </div>
              </Card>

              {currentUser?.wallet && (
                <Card className="p-4 bg-primary/5 border-primary/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Wallet className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">Your Wallet</span>
                  </div>
                  <p className="text-2xl font-light text-primary">
                    ${currentUser.wallet.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {currentUser.wallet.balance >= calculateTotalCost() 
                      ? 'Sufficient funds available' 
                      : `Need $${(calculateTotalCost() - currentUser.wallet.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })} more`
                    }
                  </p>
                </Card>
              )}

              <Button
                className="w-full h-14 text-base"
                onClick={handleCreateTrip}
              >
                Create Trip
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Trip Detail View
  if (view === 'trip-detail' && selectedTrip) {
    const tripResort = resorts.find(r => r.id === selectedTrip.resortId)
    const isPending = selectedTrip.pendingApprovals.includes(currentUser?.id || '')
    const isOrganizer = selectedTrip.proposedBy === currentUser?.id
    
    return (
      <TripDetail
        trip={selectedTrip}
        resort={tripResort}
        couples={couples}
        currentUserId={currentUser?.id || ''}
        walletBalance={currentUser?.wallet?.balance || 0}
        isPending={isPending}
        isOrganizer={isOrganizer}
        onBack={() => {
          setSelectedTrip(null)
          setView('trips')
        }}
        onAccept={() => {
          useAppStore.getState().respondToTrip(selectedTrip.id, true)
          setSelectedTrip({ ...selectedTrip, pendingApprovals: selectedTrip.pendingApprovals.filter(id => id !== currentUser?.id) })
        }}
        onDecline={() => {
          useAppStore.getState().respondToTrip(selectedTrip.id, false)
          setSelectedTrip(null)
          setView('trips')
        }}
        onPay={() => {
          if (currentUser?.wallet) {
            payForTrip(selectedTrip.id)
          }
        }}
        onGroupChat={() => openTripChat(selectedTrip)}
      />
    )
  }

  // My Trips View
  return (
    <div className="h-full overflow-y-auto pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border/50 px-4 py-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <h1 className="text-xl font-light tracking-wide">My Trips</h1>
          <Button onClick={() => setView('plan')}>
            <UserPlus className="w-4 h-4 mr-2" />
            Plan Trip
          </Button>
        </div>
      </div>

      <div className="px-4 py-6 max-w-md mx-auto">
        {/* Pending Invites */}
        {pendingInvites.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Pending Invites</h2>
            <div className="space-y-3">
              {pendingInvites.map(trip => {
                const tripResort = resorts.find(r => r.id === trip.resortId)
                return (
                  <button
                    key={trip.id}
                    onClick={() => {
                      setSelectedTrip(trip)
                      setView('trip-detail')
                    }}
                    className="w-full text-left"
                  >
                    <Card className="p-4 border-primary/30 bg-primary/5">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{tripResort?.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(trip.dates.checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(trip.dates.checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </p>
                        </div>
                        <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">Respond</span>
                      </div>
                    </Card>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* All Trips */}
        {myTrips.length > 0 ? (
          <div className="space-y-3">
            {myTrips.filter(t => !t.pendingApprovals.includes(currentUser?.id || '')).map(trip => {
              const tripResort = resorts.find(r => r.id === trip.resortId)
              return (
                <button
                  key={trip.id}
                  onClick={() => {
                    setSelectedTrip(trip)
                    setView('trip-detail')
                  }}
                  className="w-full text-left"
                >
                  <Card className="overflow-hidden">
                    <div className="aspect-[3/1] relative">
                      <img 
                        src={tripResort?.images[0] || "/placeholder.svg"} 
                        alt={tripResort?.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <p className="font-medium text-white">{tripResort?.name}</p>
                        <p className="text-sm text-white/80">
                          {new Date(trip.dates.checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(trip.dates.checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                      <span className={cn(
                        "absolute top-3 right-3 text-xs px-2 py-1 rounded-full",
                        trip.status === 'confirmed' ? "bg-green-500/90 text-white" :
                        trip.status === 'pending' ? "bg-yellow-500/90 text-black" :
                        "bg-secondary text-foreground"
                      )}>
                        {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                      </span>
                    </div>
                    <div className="p-3 space-y-2">
                      {/* Participants with status */}
                      <div className="flex items-center gap-2">
                        {trip.participants.slice(0, 3).map(id => {
                          const couple = [...couples, currentUser].find(c => c?.id === id)
                          const participant = trip.tripParticipants?.find(p => p.coupleId === id)
                          const isMe = id === currentUser?.id
                          
                          return (
                            <div key={id} className="flex items-center">
                              <div className="flex -space-x-1">
                                <img 
                                  src={couple?.partner1?.images?.[0] || "/placeholder.svg"} 
                                  alt=""
                                  className="w-6 h-6 rounded-full border border-background object-cover"
                                />
                                <img 
                                  src={couple?.partner2?.images?.[0] || "/placeholder.svg"} 
                                  alt=""
                                  className="w-6 h-6 rounded-full border border-background object-cover"
                                />
                              </div>
                              <span className={cn(
                                "ml-1 w-2 h-2 rounded-full",
                                participant?.status === 'paid' ? "bg-green-500" :
                                participant?.status === 'accepted' ? "bg-yellow-500" :
                                "bg-muted-foreground"
                              )} title={isMe ? 'You' : `${couple?.partner1?.name || ''}`} />
                            </div>
                          )
                        })}
                        {trip.participants.length > 3 && (
                          <span className="text-xs text-muted-foreground">+{trip.participants.length - 3}</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">{trip.participants.length} couple(s)</span>
                          {trip.participants.length > 1 && (
                            <button 
                              onClick={(e) => openTripChat(trip, e)}
                              className="p-1.5 rounded-full hover:bg-secondary transition-colors"
                            >
                              <MessageCircle className="w-4 h-4 text-primary" />
                            </button>
                          )}
                        </div>
                        <span className="text-primary font-medium">${trip.costPerCouple?.toLocaleString()}/couple</span>
                      </div>
                    </div>
                  </Card>
                </button>
              )
            })}
          </div>
        ) : (
          <Card className="p-8 text-center border-dashed">
            <Plane className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
            <p className="font-medium mb-1">No trips yet</p>
            <p className="text-sm text-muted-foreground mb-4">Plan your first adventure with other couples</p>
            <Button onClick={() => setView('plan')}>
              <UserPlus className="w-4 h-4 mr-2" />
              Plan a Trip
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}

// Resort Detail Component
function ResortDetail({ 
  resort, 
  flightPreview,
  checkIn,
  checkOut,
  companionCount,
  onBack, 
  onBook 
}: { 
  resort: Resort
  flightPreview?: { cheapest: number; fastest: string; count: number }
  checkIn: string
  checkOut: string
  companionCount: number
  onBack: () => void
  onBook: () => void
}) {
  return (
    <div className="h-full overflow-y-auto pb-24">
      {/* Hero Image */}
      <div className="relative aspect-[4/3]">
        <img 
          src={resort.images[0] || "/placeholder.svg"} 
          alt={resort.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 p-2 bg-black/30 backdrop-blur-sm rounded-full"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="text-2xl font-light text-white mb-1">{resort.name}</h1>
          <div className="flex items-center gap-2 text-white/80 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{resort.location}, {resort.country}</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 max-w-md mx-auto space-y-6">
        {/* Quick Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-primary fill-primary" />
            <span className="font-medium">{resort.rating}</span>
            <span className="text-muted-foreground">({resort.reviewCount} reviews)</span>
          </div>
          {resort.lifestyleFriendly && (
            <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
              Lifestyle Friendly
            </span>
          )}
        </div>

        {/* Trip Summary */}
        <Card className="p-4 bg-primary/5 border-primary/20">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Dates</p>
              <p className="font-medium">
                {new Date(checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Travelers</p>
              <p className="font-medium">{companionCount + 1} couple(s)</p>
            </div>
            {flightPreview && (
              <>
                <div>
                  <p className="text-muted-foreground">Flights from</p>
                  <p className="font-medium">${flightPreview.cheapest}/couple</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Flight time</p>
                  <p className="font-medium">{flightPreview.fastest}</p>
                </div>
              </>
            )}
          </div>
        </Card>

        {/* Description */}
        <div>
          <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-2">About</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{resort.description}</p>
        </div>

        {/* Amenities */}
        <div>
          <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Amenities</h2>
          <div className="flex flex-wrap gap-2">
            {resort.amenities.map((amenity, i) => (
              <span key={i} className="px-3 py-1 bg-secondary text-sm rounded-full">
                {amenity}
              </span>
            ))}
          </div>
        </div>

        {/* Packages Preview */}
        <div>
          <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Packages</h2>
          <div className="space-y-2">
            {resort.packages.slice(0, 2).map((pkg, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">{pkg.name}</p>
                  <p className="text-xs text-muted-foreground">{pkg.duration}</p>
                </div>
                <p className="text-primary font-medium">${pkg.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Website Link */}
        {resort.website && (
          <a 
            href={resort.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <ExternalLink className="w-4 h-4" />
            Visit Resort Website
          </a>
        )}

        {/* Book Button */}
        <Button className="w-full h-14 text-base" onClick={onBook}>
          Book This Resort
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  )
}

// Trip Detail Component
function TripDetail({
  trip,
  resort,
  couples,
  currentUserId,
  walletBalance,
  isPending,
  isOrganizer,
  onBack,
  onAccept,
  onDecline,
  onPay,
  onGroupChat,
}: {
  trip: TripProposal
  resort?: Resort
  couples: CoupleProfile[]
  currentUserId: string
  walletBalance: number
  isPending: boolean
  isOrganizer: boolean
  onBack: () => void
  onAccept: () => void
  onDecline: () => void
  onPay: () => void
  onGroupChat: () => void
}) {
  const organizer = couples.find(c => c.id === trip.proposedBy) || 
    (trip.proposedBy === currentUserId ? { partner1: { name: 'You' }, partner2: { name: '' } } : null)
  
  const myParticipant = trip.tripParticipants?.find(p => p.coupleId === currentUserId)
  const needsPayment = myParticipant?.status === 'accepted' && !myParticipant?.paidAt
  
  return (
    <div className="h-full overflow-y-auto pb-24">
      {/* Header */}
      <div className="relative aspect-[2/1]">
        <img 
          src={resort?.images[0] || "/placeholder.svg"} 
          alt={resort?.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 p-2 bg-black/30 backdrop-blur-sm rounded-full"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-4 left-4">
          <h1 className="text-xl font-light text-white">{resort?.name}</h1>
          <p className="text-sm text-white/80">
            {new Date(trip.dates.checkIn).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} - {new Date(trip.dates.checkOut).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </div>

      <div className="px-4 py-6 max-w-md mx-auto space-y-6">
        {/* Status */}
        <div className="flex items-center justify-between">
          <span className={cn(
            "px-3 py-1 rounded-full text-sm",
            trip.status === 'confirmed' ? "bg-green-500/20 text-green-400" :
            trip.status === 'pending' ? "bg-yellow-500/20 text-yellow-400" :
            "bg-secondary text-foreground"
          )}>
            {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
          </span>
          <span className="text-sm text-muted-foreground">
            Organized by {isOrganizer ? 'you' : `${organizer?.partner1.name}`}
          </span>
        </div>

        {/* Package Info */}
        {trip.package && (
          <Card className="p-4">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Package</h3>
            <p className="font-medium">{trip.package.name}</p>
            <p className="text-sm text-muted-foreground">{trip.package.duration}</p>
            <div className="flex justify-between items-center mt-2 pt-2 border-t border-border/50">
              <span className="text-sm text-muted-foreground">Your cost</span>
              <span className="text-primary font-medium">${trip.costPerCouple?.toLocaleString()}</span>
            </div>
          </Card>
        )}

        {/* Participants */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground">Travelers</h3>
            {trip.participants.length > 1 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-8 text-primary"
                onClick={onGroupChat}
              >
                <MessageCircle className="w-4 h-4 mr-1" />
                Group Chat
              </Button>
            )}
          </div>
          <div className="space-y-2">
            {trip.participants.map(id => {
              const couple = couples.find(c => c.id === id)
              const participant = trip.tripParticipants?.find(p => p.coupleId === id)
              const isMe = id === currentUserId
              
              return (
                <div key={id} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                  {couple && (
                    <div className="flex -space-x-2">
                      <img 
                        src={couple.partner1.images[0] || "/placeholder.svg"} 
                        alt={couple.partner1.name}
                        className="w-8 h-8 rounded-full border-2 border-background object-cover"
                      />
                      <img 
                        src={couple.partner2.images[0] || "/placeholder.svg"} 
                        alt={couple.partner2.name}
                        className="w-8 h-8 rounded-full border-2 border-background object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {isMe ? 'You' : `${couple?.partner1.name} & ${couple?.partner2.name}`}
                    </p>
                    <p className="text-xs text-muted-foreground">{couple?.location.city}</p>
                  </div>
                  <span className={cn(
                    "text-xs px-2 py-1 rounded-full",
                    participant?.status === 'paid' ? "bg-green-500/20 text-green-400" :
                    participant?.status === 'accepted' ? "bg-yellow-500/20 text-yellow-400" :
                    "bg-secondary"
                  )}>
                    {participant?.status === 'paid' ? 'Paid' : 'Pending'}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Actions */}
        {isPending && (
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 h-12 bg-transparent" onClick={onDecline}>
              Decline
            </Button>
            <Button className="flex-1 h-12" onClick={onAccept}>
              Accept Invite
            </Button>
          </div>
        )}

        {needsPayment && (
          <div className="space-y-3">
            <Card className="p-4 bg-primary/5 border-primary/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Amount Due</span>
                <span className="text-xl text-primary font-medium">${trip.costPerCouple?.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Wallet Balance</span>
                <span>${walletBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
            </Card>
            <Button 
              className="w-full h-12" 
              onClick={onPay}
              disabled={walletBalance < (trip.costPerCouple || 0)}
            >
              <Wallet className="w-4 h-4 mr-2" />
              Pay from Wallet
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
