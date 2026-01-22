// ============================================
// PARTNER & PROFILE TYPES
// ============================================

export interface Partner {
  id: string
  name: string
  age: number
  occupation: string
  bio: string
  images: string[]
  stats: {
    height: string
    bodyType: string
    ethnicity: string
    hairColor: string
    eyeColor: string
  }
}

export interface QuestionnaireAnswer {
  questionId: string
  answerId: string
  answeredAt: string
}

// ============================================
// WALLET & TRANSACTION TYPES
// ============================================

export type TransactionType = 
  | 'deposit'           // Initial $1000 deposit
  | 'trip_payment'      // Payment for trip booking
  | 'trip_refund'       // Refund from cancelled trip
  | 'withdrawal'        // Account closure refund
  | 'fee_processing'    // Stripe processing fee (2.9% + $0.30)
  | 'fee_refund'        // Fee charged on refund processing

export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'refunded'

export interface Transaction {
  id: string
  coupleId: string
  type: TransactionType
  amount: number           // Positive for credits, negative for debits
  description: string
  relatedTripId?: string   // For trip-related transactions
  stripePaymentIntentId?: string
  status: TransactionStatus
  createdAt: string
  completedAt?: string
}

export interface Wallet {
  coupleId: string
  balance: number          // Current available balance
  totalDeposited: number   // Total amount deposited ($1000)
  totalSpent: number       // Total spent on trips
  totalFees: number        // Total fees accrued (processing + refund fees)
  pendingRefund: number    // Amount pending refund on account closure
  transactions: Transaction[]
  createdAt: string
  updatedAt: string
}

// Fee structure
export const FEES = {
  MEMBERSHIP_DEPOSIT: 1000,
  STRIPE_PERCENTAGE: 0.029,    // 2.9%
  STRIPE_FIXED: 0.30,          // $0.30 per transaction
  REFUND_PERCENTAGE: 0.029,    // 2.9% on refund processing
  REFUND_FIXED: 0.30,          // $0.30 per refund
} as const

// Calculate refund amount
export function calculateRefundAmount(wallet: Wallet): {
  grossRefund: number
  depositFee: number
  refundFee: number
  netRefund: number
} {
  const grossRefund = wallet.totalDeposited - wallet.totalSpent
  const depositFee = (FEES.MEMBERSHIP_DEPOSIT * FEES.STRIPE_PERCENTAGE) + FEES.STRIPE_FIXED
  const refundFee = (grossRefund * FEES.REFUND_PERCENTAGE) + FEES.REFUND_FIXED
  const netRefund = Math.max(0, grossRefund - depositFee - refundFee)
  
  return {
    grossRefund,
    depositFee: Math.round(depositFee * 100) / 100,
    refundFee: Math.round(refundFee * 100) / 100,
    netRefund: Math.round(netRefund * 100) / 100,
  }
}

// ============================================
// COUPLE PROFILE TYPE
// ============================================

export interface CoupleProfile {
  id: string
  memberSince: string
  membershipStatus: 'pending' | 'active' | 'suspended' | 'closed'
  partner1: Partner
  partner2: Partner
  aboutUs: string
  location: {
    city: string
    state: string
    country: string
  }
  questionnaireCompleted: boolean
  questionnaireAnswers: QuestionnaireAnswer[]
  compatibilityScores: Record<string, number>
  phoneNumbers: {
    partner1: string
    partner2: string
  }
  verified: boolean
  images: string[]
  preferences: {
    ageRange: [number, number]
    distance: number
    interests: string[]
  }
  wallet?: Wallet
  accountClosureRequestedAt?: string
  accountClosedAt?: string
}

// ============================================
// MESSAGING TYPES
// ============================================

export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  timestamp: string
  read: boolean
}

export interface Chat {
  id: string
  participants: string[]
  messages: Message[]
  lastMessage?: Message
  createdAt: string
  isGroup?: boolean
  groupName?: string
}

// ============================================
// FLIGHT & AIRPORT TYPES
// ============================================

export interface Airport {
  code: string
  name: string
  city: string
  state?: string
  country: string
}

export interface Flight {
  id: string
  airline: string
  flightNumber: string
  departure: {
    airport: Airport
    time: string
    date: string
  }
  arrival: {
    airport: Airport
    time: string
    date: string
  }
  duration: string
  class: 'economy' | 'business' | 'first'
  price: number
  seatsAvailable: number
  direct: boolean
  direction: 'outbound' | 'return'
}

export interface FlightBooking {
  id: string
  coupleId: string
  tripId: string
  outboundFlight: Flight
  returnFlight: Flight
  passengers: {
    partner1Name: string
    partner2Name: string
  }
  totalPrice: number
  status: 'pending' | 'confirmed' | 'cancelled'
  bookedAt: string
}

// ============================================
// TRIP & RESORT TYPES
// ============================================

export type TripStatus = 'draft' | 'pending_payment' | 'confirmed' | 'completed' | 'cancelled'

export interface TripParticipant {
  coupleId: string
  status: 'invited' | 'accepted' | 'declined' | 'paid'
  invitedAt: string
  respondedAt?: string
  paidAt?: string
  amountPaid?: number
}

export interface TripProposal {
  id: string
  resortId: string
  proposedBy: string
  participants: string[]
  pendingApprovals: string[]
  status: TripStatus
  dates: {
    checkIn: string
    checkOut: string
  }
  package: {
    id: string
    name: string
    price: number
    duration: string
    includes: string[]
  }
  flightBookings: FlightBooking[]
  totalCost: number
  costPerCouple: number
  tripParticipants: TripParticipant[]
  createdAt: string
  confirmedAt?: string
  cancelledAt?: string
  notes?: string
}

export interface ResortPackage {
  id: string
  name: string
  price: number
  duration: string
  includes: string[]
}

export interface Resort {
  id: string
  name: string
  location: string
  country: string
  description: string
  images: string[]
  rating: number
  reviewCount: number
  priceRange: string
  amenities: string[]
  features: string[]
  website: string
  adultOnly: boolean
  lifestyleFriendly: boolean
  packages: ResortPackage[]
  nearestAirport?: string
}

// ============================================
// FRIENDS & CONNECTIONS TYPES
// ============================================

export type FriendshipStatus = 'pending' | 'accepted' | 'declined' | 'blocked'

export interface Friendship {
  id: string
  fromCoupleId: string
  toCoupleId: string
  status: FriendshipStatus
  createdAt: string
  acceptedAt?: string
  note?: string
}

export interface Contact {
  id: string
  name: string
  phoneNumber: string
}

export interface ContactMatch {
  contact: Contact
  matchedCouple: CoupleProfile | null
  alreadyFriend: boolean
}

// ============================================
// MATCHING & QUESTIONNAIRE TYPES
// ============================================

export interface QuestionOption {
  id: string
  text: string
  weight: Record<string, number>
}

export interface MatchingQuestion {
  id: string
  category: 'lifestyle' | 'connection' | 'communication' | 'values' | 'adventure'
  question: string
  icon: string
  options: QuestionOption[]
}

// ============================================
// APPLICATION STATE
// ============================================

export type OnboardingStep = 
  | 'welcome' 
  | 'phone' 
  | 'verify' 
  | 'payment' 
  | 'profile' 
  | 'questionnaire' 
  | 'complete'

export interface AppState {
  currentUser: CoupleProfile | null
  isAuthenticated: boolean
  onboardingStep: OnboardingStep
  couples: CoupleProfile[]
  chats: Chat[]
  trips: TripProposal[]
  resorts: Resort[]
  questions: MatchingQuestion[]
  friendships: Friendship[]
}
