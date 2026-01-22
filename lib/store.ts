'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AppState, CoupleProfile, Chat, Message, TripProposal, QuestionnaireAnswer, Flight, ResortPackage, Friendship, Contact, ContactMatch } from './types'
import { demoCouple1, demoCouple2, demoCouple3 } from './demo-data'
import { matchingQuestions } from './questions'
import { resorts } from './resorts'

type Tab = 'discover' | 'friends' | 'chats' | 'trips' | 'profile'

interface AppStore extends AppState {
  // Navigation state
  activeTab: Tab
  pendingChatId: string | null
  setActiveTab: (tab: Tab) => void
  navigateToChat: (chatId: string) => void
  clearPendingChat: () => void
  
  // Auth actions
  setOnboardingStep: (step: AppState['onboardingStep']) => void
  loginWithPhone: (phone1: string, phone2: string) => void
  verifyCode: (code1: string, code2: string) => boolean
  completePayment: () => void
  logout: () => void
  
  // Profile actions
  updateProfile: (profile: Partial<CoupleProfile>) => void
  answerQuestion: (answer: QuestionnaireAnswer) => void
  completeQuestionnaire: () => void
  
  // Chat actions
  sendMessage: (chatId: string, content: string) => void
  startChat: (coupleId: string) => string
  startGroupChat: (coupleIds: string[]) => string
  markAsRead: (chatId: string) => void
  
  // Trip actions
  proposeTrip: (
    resortId: string, 
    dates: { checkIn: string; checkOut: string },
    pkg: ResortPackage,
    outboundFlight: Flight | null,
    returnFlight: Flight | null
  ) => string
  inviteToTrip: (tripId: string, coupleId: string) => void
  respondToTrip: (tripId: string, accept: boolean) => void
  payForTrip: (tripId: string) => void
  
  // Matching
  calculateCompatibility: (coupleId: string) => number
  getMatches: () => CoupleProfile[]
  
  // Friends
  addFriend: (coupleId: string) => void
  removeFriend: (coupleId: string) => void
  getFriends: () => CoupleProfile[]
  isFriend: (coupleId: string) => boolean
  importContacts: (contacts: Contact[]) => ContactMatch[]
  
  // Demo login
  loginAsDemo: (demoId: string) => void
}

const calculateCompatibilityScore = (
  answers1: QuestionnaireAnswer[],
  answers2: QuestionnaireAnswer[]
): number => {
  if (answers1.length === 0 || answers2.length === 0) return 0
  
  let matches = 0
  const totalQuestions = Math.min(answers1.length, answers2.length)
  
  for (const a1 of answers1) {
    const a2 = answers2.find(a => a.questionId === a1.questionId)
    if (a2 && a1.answerId === a2.answerId) {
      matches++
    }
  }
  
  return Math.round((matches / totalQuestions) * 100)
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Navigation
      activeTab: 'discover' as Tab,
      pendingChatId: null,
      setActiveTab: (tab) => set({ activeTab: tab }),
      navigateToChat: (chatId) => set({ activeTab: 'chats', pendingChatId: chatId }),
      clearPendingChat: () => set({ pendingChatId: null }),
      
      currentUser: null,
      isAuthenticated: false,
      onboardingStep: 'welcome',
      couples: [demoCouple1, demoCouple2, demoCouple3],
      chats: [
        // Pre-populated chat between demo couple 1 and demo couple 2
        {
          id: 'chat-demo-1-2',
          participants: ['demo-couple-1', 'demo-couple-2'],
          messages: [
            {
              id: 'msg-1',
              senderId: 'demo-couple-2',
              receiverId: 'demo-couple-1',
              content: "Hey! We loved your profile. You two seem like amazing people to connect with!",
              timestamp: '2025-01-15T14:30:00.000Z',
              read: true,
            },
            {
              id: 'msg-2',
              senderId: 'demo-couple-1',
              receiverId: 'demo-couple-2',
              content: "Thank you so much! We've been looking at your photos - Austin looks beautiful. How long have you two been together?",
              timestamp: '2025-01-15T15:45:00.000Z',
              read: true,
            },
            {
              id: 'msg-3',
              senderId: 'demo-couple-2',
              receiverId: 'demo-couple-1',
              content: "8 wonderful years! We actually met at a music festival. What about you?",
              timestamp: '2025-01-15T16:20:00.000Z',
              read: true,
            },
            {
              id: 'msg-4',
              senderId: 'demo-couple-1',
              receiverId: 'demo-couple-2',
              content: "12 years for us! Have you been to any of the lifestyle resorts? We're thinking about Desire Riviera Maya in March.",
              timestamp: '2025-01-15T18:00:00.000Z',
              read: true,
            },
            {
              id: 'msg-5',
              senderId: 'demo-couple-2',
              receiverId: 'demo-couple-1',
              content: "We've been to Desire twice! It's incredible. March would be perfect timing - we'd love to join if you're open to it!",
              timestamp: '2025-01-15T19:30:00.000Z',
              read: false,
            },
          ],
          createdAt: '2025-01-15T14:30:00.000Z',
          lastMessage: {
            id: 'msg-5',
            senderId: 'demo-couple-2',
            receiverId: 'demo-couple-1',
            content: "We've been to Desire twice! It's incredible. March would be perfect timing - we'd love to join if you're open to it!",
            timestamp: '2025-01-15T19:30:00.000Z',
            read: false,
          },
        },
        // Pre-populated chat between demo couple 1 and demo couple 3
        {
          id: 'chat-demo-1-3',
          participants: ['demo-couple-1', 'demo-couple-3'],
          messages: [
            {
              id: 'msg-6',
              senderId: 'demo-couple-1',
              receiverId: 'demo-couple-3',
              content: "Hi Jonathan & Catherine! Your architectural work is stunning. We'd love to get to know you better.",
              timestamp: '2025-01-18T10:00:00.000Z',
              read: true,
            },
            {
              id: 'msg-7',
              senderId: 'demo-couple-3',
              receiverId: 'demo-couple-1',
              content: "Alexander & Victoria! Thank you. We're also art enthusiasts - would love to chat about your gallery sometime.",
              timestamp: '2025-01-18T11:30:00.000Z',
              read: true,
            },
          ],
          createdAt: '2025-01-18T10:00:00.000Z',
          lastMessage: {
            id: 'msg-7',
            senderId: 'demo-couple-3',
            receiverId: 'demo-couple-1',
            content: "Alexander & Victoria! Thank you. We're also art enthusiasts - would love to chat about your gallery sometime.",
            timestamp: '2025-01-18T11:30:00.000Z',
            read: true,
          },
        },
        // Group chat with all three demo couples
        {
          id: 'group-demo-all',
          participants: ['demo-couple-1', 'demo-couple-2', 'demo-couple-3'],
          isGroup: true,
          messages: [
            {
              id: 'msg-g1',
              senderId: 'demo-couple-1',
              receiverId: '',
              content: "Hey everyone! We created this group to plan our March trip to Desire. Who's in?",
              timestamp: '2025-01-19T09:00:00.000Z',
              read: true,
            },
            {
              id: 'msg-g2',
              senderId: 'demo-couple-2',
              receiverId: '',
              content: "Count us in! We've already started looking at flights from Austin.",
              timestamp: '2025-01-19T09:15:00.000Z',
              read: true,
            },
            {
              id: 'msg-g3',
              senderId: 'demo-couple-3',
              receiverId: '',
              content: "This sounds amazing. We can fly from SFO. What dates were you thinking?",
              timestamp: '2025-01-19T09:45:00.000Z',
              read: false,
            },
          ],
          createdAt: '2025-01-19T09:00:00.000Z',
          lastMessage: {
            id: 'msg-g3',
            senderId: 'demo-couple-3',
            receiverId: '',
            content: "This sounds amazing. We can fly from SFO. What dates were you thinking?",
            timestamp: '2025-01-19T09:45:00.000Z',
            read: false,
          },
        },
      ],
      trips: [],
      resorts: resorts,
      questions: matchingQuestions,
      friendships: [
        // Demo couple 1 and 2 are friends
        {
          id: 'friend-demo-1-2',
          fromCoupleId: 'demo-couple-1',
          toCoupleId: 'demo-couple-2',
          status: 'accepted',
          createdAt: '2025-01-16T00:00:00.000Z',
          acceptedAt: '2025-01-16T00:00:00.000Z',
        },
      ],

      setOnboardingStep: (step) => set({ onboardingStep: step }),

      loginWithPhone: (phone1, phone2) => {
        set({
          currentUser: {
            id: `couple-${Date.now()}`,
            memberSince: new Date().toISOString(),
            membershipStatus: 'pending',
            partner1: {
              id: `p1-${Date.now()}`,
              name: '',
              age: 0,
              occupation: '',
              bio: '',
              images: [],
              stats: {
                height: '',
                bodyType: '',
                ethnicity: '',
                hairColor: '',
                eyeColor: '',
              },
            },
            partner2: {
              id: `p2-${Date.now()}`,
              name: '',
              age: 0,
              occupation: '',
              bio: '',
              images: [],
              stats: {
                height: '',
                bodyType: '',
                ethnicity: '',
                hairColor: '',
                eyeColor: '',
              },
            },
            aboutUs: '',
            location: { city: '', state: '', country: 'USA' },
            questionnaireCompleted: false,
            questionnaireAnswers: [],
            compatibilityScores: {},
            phoneNumbers: { partner1: phone1, partner2: phone2 },
            verified: false,
            images: [],
            preferences: {
              ageRange: [25, 55],
              distance: 100,
              interests: [],
            },
          },
          onboardingStep: 'verify',
        })
      },

      verifyCode: (code1, code2) => {
        // Demo: accept any 6-digit code
        if (code1.length === 6 && code2.length === 6) {
          set((state) => ({
            currentUser: state.currentUser
              ? { ...state.currentUser, verified: true }
              : null,
            onboardingStep: 'payment',
          }))
          return true
        }
        return false
      },
      
      completePayment: () => {
        const depositAmount = 1000
        const processingFee = (depositAmount * 0.029) + 0.30
        const netDeposit = depositAmount - processingFee
        
        set((state) => ({
          currentUser: state.currentUser
            ? { 
                ...state.currentUser, 
                membershipStatus: 'active',
                wallet: {
                  coupleId: state.currentUser.id,
                  balance: Math.round(netDeposit * 100) / 100,
                  totalDeposited: depositAmount,
                  totalSpent: 0,
                  totalFees: Math.round(processingFee * 100) / 100,
                  pendingRefund: 0,
                  transactions: [{
                    id: `txn-${Date.now()}`,
                    coupleId: state.currentUser.id,
                    type: 'deposit',
                    amount: depositAmount,
                    description: 'Membership deposit',
                    status: 'completed',
                    createdAt: new Date().toISOString(),
                    completedAt: new Date().toISOString(),
                  }, {
                    id: `txn-${Date.now()}-fee`,
                    coupleId: state.currentUser.id,
                    type: 'fee_processing',
                    amount: -Math.round(processingFee * 100) / 100,
                    description: 'Payment processing fee (2.9% + $0.30)',
                    status: 'completed',
                    createdAt: new Date().toISOString(),
                    completedAt: new Date().toISOString(),
                  }],
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                }
              }
            : null,
          onboardingStep: 'profile',
        }))
      },

      logout: () =>
        set({
          currentUser: null,
          isAuthenticated: false,
          onboardingStep: 'welcome',
        }),

      updateProfile: (profile) =>
        set((state) => ({
          currentUser: state.currentUser
            ? { ...state.currentUser, ...profile }
            : null,
        })),

      answerQuestion: (answer) =>
        set((state) => {
          if (!state.currentUser) return state
          const existing = state.currentUser.questionnaireAnswers.findIndex(
            (a) => a.questionId === answer.questionId
          )
          const answers =
            existing >= 0
              ? state.currentUser.questionnaireAnswers.map((a, i) =>
                  i === existing ? answer : a
                )
              : [...state.currentUser.questionnaireAnswers, answer]
          return {
            currentUser: {
              ...state.currentUser,
              questionnaireAnswers: answers,
            },
          }
        }),

      completeQuestionnaire: () =>
        set((state) => {
          if (!state.currentUser) return state
          
          // Calculate compatibility with all other couples
          const scores: Record<string, number> = {}
          for (const couple of state.couples) {
            if (couple.id !== state.currentUser.id) {
              scores[couple.id] = calculateCompatibilityScore(
                state.currentUser.questionnaireAnswers,
                couple.questionnaireAnswers
              )
            }
          }
          
          return {
            currentUser: {
              ...state.currentUser,
              questionnaireCompleted: true,
              membershipStatus: 'active',
              compatibilityScores: scores,
            },
            isAuthenticated: true,
            onboardingStep: 'complete',
          }
        }),

      sendMessage: (chatId, content) =>
        set((state) => {
          const message: Message = {
            id: `msg-${Date.now()}`,
            senderId: state.currentUser?.id || '',
            receiverId: '',
            content,
            timestamp: new Date().toISOString(),
            read: false,
          }
          return {
            chats: state.chats.map((chat) =>
              chat.id === chatId
                ? {
                    ...chat,
                    messages: [...chat.messages, message],
                    lastMessage: message,
                  }
                : chat
            ),
          }
        }),

      startChat: (coupleId) => {
        const state = get()
        const existingChat = state.chats.find(
          (c) =>
            c.participants.length === 2 &&
            c.participants.includes(coupleId) &&
            c.participants.includes(state.currentUser?.id || '')
        )
        if (existingChat) return existingChat.id

        const chatId = `chat-${Date.now()}`
        set((state) => ({
          chats: [
            ...state.chats,
            {
              id: chatId,
              participants: [state.currentUser?.id || '', coupleId],
              messages: [],
              createdAt: new Date().toISOString(),
            },
          ],
        }))
        return chatId
      },
      
      startGroupChat: (coupleIds) => {
        const state = get()
        const allParticipants = [state.currentUser?.id || '', ...coupleIds].sort()
        
        // Check if group chat with these exact participants exists
        const existingChat = state.chats.find((c) => {
          const sortedParticipants = [...c.participants].sort()
          return sortedParticipants.length === allParticipants.length &&
            sortedParticipants.every((p, i) => p === allParticipants[i])
        })
        if (existingChat) return existingChat.id

        const chatId = `group-${Date.now()}`
        set((state) => ({
          chats: [
            ...state.chats,
            {
              id: chatId,
              participants: allParticipants,
              messages: [],
              createdAt: new Date().toISOString(),
              isGroup: true,
            },
          ],
        }))
        return chatId
      },

      markAsRead: (chatId) =>
        set((state) => ({
          chats: state.chats.map((chat) =>
            chat.id === chatId
              ? {
                  ...chat,
                  messages: chat.messages.map((m) => ({ ...m, read: true })),
                }
              : chat
          ),
        })),

      proposeTrip: (resortId, dates, pkg, outboundFlight, returnFlight) => {
        const tripId = `trip-${Date.now()}`
        const currentUserId = useAppStore.getState().currentUser?.id || ''
        
        // Calculate costs
        let flightCost = 0
        if (outboundFlight) flightCost += outboundFlight.price * 2
        if (returnFlight) flightCost += returnFlight.price * 2
        const totalCost = pkg.price + flightCost
        
        set((state) => ({
          trips: [
            ...state.trips,
            {
              id: tripId,
              resortId,
              proposedBy: currentUserId,
              participants: [currentUserId],
              pendingApprovals: [],
              status: 'draft',
              dates,
              package: {
                id: pkg.name.toLowerCase().replace(/\s+/g, '-'),
                name: pkg.name,
                price: pkg.price,
                duration: pkg.duration,
                includes: pkg.includes,
              },
              flightBookings: [],
              totalCost,
              costPerCouple: totalCost,
              tripParticipants: [{
                coupleId: currentUserId,
                status: 'accepted',
                invitedAt: new Date().toISOString(),
                respondedAt: new Date().toISOString(),
              }],
              createdAt: new Date().toISOString(),
            } as TripProposal,
          ],
        }))
        
        return tripId
      },

      inviteToTrip: (tripId, coupleId) =>
        set((state) => ({
          trips: state.trips.map((trip) =>
            trip.id === tripId
              ? {
                  ...trip,
                  pendingApprovals: [...trip.pendingApprovals, coupleId],
                }
              : trip
          ),
        })),

      respondToTrip: (tripId, accept) =>
        set((state) => ({
          trips: state.trips.map((trip) => {
            if (trip.id !== tripId) return trip
            const userId = state.currentUser?.id || ''
            if (accept) {
              const newParticipants = [...trip.participants, userId]
              const costPerCouple = Math.round(trip.totalCost / newParticipants.length)
              return {
                ...trip,
                participants: newParticipants,
                pendingApprovals: trip.pendingApprovals.filter(
                  (id) => id !== userId
                ),
                costPerCouple,
                tripParticipants: [
                  ...(trip.tripParticipants || []),
                  {
                    coupleId: userId,
                    status: 'accepted',
                    invitedAt: new Date().toISOString(),
                    respondedAt: new Date().toISOString(),
                  },
                ],
              }
            }
            return {
              ...trip,
              pendingApprovals: trip.pendingApprovals.filter(
                (id) => id !== userId
              ),
            }
          }),
        })),
        
      payForTrip: (tripId) =>
        set((state) => {
          const trip = state.trips.find(t => t.id === tripId)
          if (!trip || !state.currentUser?.wallet) return state
          
          const amount = trip.costPerCouple || trip.package?.price || 0
          if (state.currentUser.wallet.balance < amount) return state
          
          // Deduct from wallet
          const newBalance = state.currentUser.wallet.balance - amount
          const newTransaction = {
            id: `txn-${Date.now()}`,
            coupleId: state.currentUser.id,
            type: 'trip_payment' as const,
            amount: -amount,
            description: `Trip payment for ${tripId}`,
            relatedTripId: tripId,
            status: 'completed' as const,
            createdAt: new Date().toISOString(),
            completedAt: new Date().toISOString(),
          }
          
          return {
            currentUser: {
              ...state.currentUser,
              wallet: {
                ...state.currentUser.wallet,
                balance: Math.round(newBalance * 100) / 100,
                totalSpent: state.currentUser.wallet.totalSpent + amount,
                transactions: [...state.currentUser.wallet.transactions, newTransaction],
                updatedAt: new Date().toISOString(),
              },
            },
            trips: state.trips.map(t => {
              if (t.id !== tripId) return t
              
              const updatedParticipants = (t.tripParticipants || []).map(p => 
                p.coupleId === state.currentUser?.id 
                  ? { ...p, status: 'paid' as const, paidAt: new Date().toISOString(), amountPaid: amount }
                  : p
              )
              
              // Check if all participants have paid
              const allPaid = updatedParticipants.every(p => p.status === 'paid')
              
              return {
                ...t,
                tripParticipants: updatedParticipants,
                status: allPaid ? 'confirmed' : t.status,
                confirmedAt: allPaid ? new Date().toISOString() : t.confirmedAt,
              }
            }),
          }
        }),

      calculateCompatibility: (coupleId) => {
        const state = get()
        if (!state.currentUser) return 0
        const couple = state.couples.find((c) => c.id === coupleId)
        if (!couple) return 0
        return calculateCompatibilityScore(
          state.currentUser.questionnaireAnswers,
          couple.questionnaireAnswers
        )
      },

      getMatches: () => {
        const state = get()
        if (!state.currentUser) return []
        return state.couples
          .filter((c) => c.id !== state.currentUser?.id)
          .sort((a, b) => {
            const scoreA = state.currentUser?.compatibilityScores[a.id] || 0
            const scoreB = state.currentUser?.compatibilityScores[b.id] || 0
            return scoreB - scoreA
          })
      },

      // Friends
      addFriend: (coupleId) => {
        const state = get()
        if (!state.currentUser) return
        
        // Check if already friends
        const existing = state.friendships.find(
          f => (f.fromCoupleId === state.currentUser?.id && f.toCoupleId === coupleId) ||
               (f.fromCoupleId === coupleId && f.toCoupleId === state.currentUser?.id)
        )
        if (existing) return
        
        const friendship: Friendship = {
          id: `friend-${Date.now()}`,
          fromCoupleId: state.currentUser.id,
          toCoupleId: coupleId,
          status: 'accepted',
          createdAt: new Date().toISOString(),
          acceptedAt: new Date().toISOString(),
        }
        
        set({ friendships: [...state.friendships, friendship] })
      },
      
      removeFriend: (coupleId) => {
        const state = get()
        if (!state.currentUser) return
        
        set({
          friendships: state.friendships.filter(
            f => !((f.fromCoupleId === state.currentUser?.id && f.toCoupleId === coupleId) ||
                   (f.fromCoupleId === coupleId && f.toCoupleId === state.currentUser?.id))
          )
        })
      },
      
      getFriends: () => {
        const state = get()
        if (!state.currentUser) return []
        
        const friendIds = state.friendships
          .filter(f => 
            f.status === 'accepted' &&
            (f.fromCoupleId === state.currentUser?.id || f.toCoupleId === state.currentUser?.id)
          )
          .map(f => f.fromCoupleId === state.currentUser?.id ? f.toCoupleId : f.fromCoupleId)
        
        return state.couples.filter(c => friendIds.includes(c.id))
      },
      
      isFriend: (coupleId) => {
        const state = get()
        if (!state.currentUser) return false
        
        return state.friendships.some(
          f => f.status === 'accepted' &&
               ((f.fromCoupleId === state.currentUser?.id && f.toCoupleId === coupleId) ||
                (f.fromCoupleId === coupleId && f.toCoupleId === state.currentUser?.id))
        )
      },
      
      importContacts: (contacts) => {
        const state = get()
        if (!state.currentUser) return []
        
        const results: ContactMatch[] = []
        
        for (const contact of contacts) {
          // Normalize phone number
          const normalizedPhone = contact.phoneNumber.replace(/\D/g, '')
          
          // Search for matching couple by phone number
          const matchedCouple = state.couples.find(
            c => c.phoneNumbers.partner1.replace(/\D/g, '') === normalizedPhone ||
                 c.phoneNumbers.partner2.replace(/\D/g, '') === normalizedPhone
          )
          
          // Check if already friends
          const alreadyFriend = matchedCouple ? get().isFriend(matchedCouple.id) : false
          
          results.push({
            contact,
            matchedCouple: matchedCouple || null,
            alreadyFriend,
          })
        }
        
        return results.filter(r => r.matchedCouple !== null)
      },

      loginAsDemo: (demoId) => {
        const demo = [demoCouple1, demoCouple2, demoCouple3].find(
          (d) => d.id === demoId
        )
        if (demo) {
          // Calculate compatibility with other demo couples
          const others = [demoCouple1, demoCouple2, demoCouple3].filter(
            (d) => d.id !== demoId
          )
          const scores: Record<string, number> = {}
          for (const other of others) {
            scores[other.id] = calculateCompatibilityScore(
              demo.questionnaireAnswers,
              other.questionnaireAnswers
            )
          }
          
          // Ensure wallet is included in the demo user
          const userWithWallet = {
            ...demo,
            compatibilityScores: scores,
            wallet: demo.wallet || {
              coupleId: demo.id,
              balance: 970.70,
              totalDeposited: 1000,
              totalSpent: 0,
              totalFees: 29.30,
              pendingRefund: 0,
              transactions: [
                {
                  id: `txn-${demo.id}-deposit`,
                  coupleId: demo.id,
                  type: 'deposit' as const,
                  amount: 1000,
                  description: 'Membership deposit',
                  status: 'completed' as const,
                  createdAt: demo.memberSince,
                  completedAt: demo.memberSince,
                },
                {
                  id: `txn-${demo.id}-fee`,
                  coupleId: demo.id,
                  type: 'fee_processing' as const,
                  amount: -29.30,
                  description: 'Payment processing fee (2.9% + $0.30)',
                  status: 'completed' as const,
                  createdAt: demo.memberSince,
                  completedAt: demo.memberSince,
                },
              ],
              createdAt: demo.memberSince,
              updatedAt: new Date().toISOString(),
            },
          }
          
          // Demo chats
          const demoChats: Chat[] = [
            // Chat between demo couple 1 and 2
            {
              id: 'chat-demo-1-2',
              participants: ['demo-couple-1', 'demo-couple-2'],
              messages: [
                {
                  id: 'msg-1',
                  senderId: 'demo-couple-2',
                  receiverId: 'demo-couple-1',
                  content: "Hey! We loved your profile. You two seem like amazing people to connect with!",
                  timestamp: '2025-01-15T14:30:00.000Z',
                  read: true,
                },
                {
                  id: 'msg-2',
                  senderId: 'demo-couple-1',
                  receiverId: 'demo-couple-2',
                  content: "Thank you so much! We've been looking at your photos - Austin looks beautiful. How long have you two been together?",
                  timestamp: '2025-01-15T15:45:00.000Z',
                  read: true,
                },
                {
                  id: 'msg-3',
                  senderId: 'demo-couple-2',
                  receiverId: 'demo-couple-1',
                  content: "8 wonderful years! We actually met at a music festival. What about you?",
                  timestamp: '2025-01-15T16:20:00.000Z',
                  read: true,
                },
                {
                  id: 'msg-4',
                  senderId: 'demo-couple-1',
                  receiverId: 'demo-couple-2',
                  content: "12 years for us! Have you been to any of the lifestyle resorts? We're thinking about Desire Riviera Maya in March.",
                  timestamp: '2025-01-15T18:00:00.000Z',
                  read: true,
                },
                {
                  id: 'msg-5',
                  senderId: 'demo-couple-2',
                  receiverId: 'demo-couple-1',
                  content: "We've been to Desire twice! It's incredible. March would be perfect timing - we'd love to join if you're open to it!",
                  timestamp: '2025-01-15T19:30:00.000Z',
                  read: false,
                },
              ],
              createdAt: '2025-01-15T14:30:00.000Z',
              lastMessage: {
                id: 'msg-5',
                senderId: 'demo-couple-2',
                receiverId: 'demo-couple-1',
                content: "We've been to Desire twice! It's incredible. March would be perfect timing - we'd love to join if you're open to it!",
                timestamp: '2025-01-15T19:30:00.000Z',
                read: false,
              },
            },
            // Chat between demo couple 1 and 3
            {
              id: 'chat-demo-1-3',
              participants: ['demo-couple-1', 'demo-couple-3'],
              messages: [
                {
                  id: 'msg-6',
                  senderId: 'demo-couple-1',
                  receiverId: 'demo-couple-3',
                  content: "Hi! Your profile is amazing. We'd love to get to know you better.",
                  timestamp: '2025-01-18T10:00:00.000Z',
                  read: true,
                },
                {
                  id: 'msg-7',
                  senderId: 'demo-couple-3',
                  receiverId: 'demo-couple-1',
                  content: "Thank you! We're also art enthusiasts - would love to chat about your gallery sometime.",
                  timestamp: '2025-01-18T11:30:00.000Z',
                  read: true,
                },
              ],
              createdAt: '2025-01-18T10:00:00.000Z',
              lastMessage: {
                id: 'msg-7',
                senderId: 'demo-couple-3',
                receiverId: 'demo-couple-1',
                content: "Thank you! We're also art enthusiasts - would love to chat about your gallery sometime.",
                timestamp: '2025-01-18T11:30:00.000Z',
                read: true,
              },
            },
            // Group chat with all three demo couples
            {
              id: 'group-demo-all',
              participants: ['demo-couple-1', 'demo-couple-2', 'demo-couple-3'],
              isGroup: true,
              messages: [
                {
                  id: 'msg-g1',
                  senderId: 'demo-couple-1',
                  receiverId: '',
                  content: "Hey everyone! We created this group to plan our March trip to Desire. Who's in?",
                  timestamp: '2025-01-19T09:00:00.000Z',
                  read: true,
                },
                {
                  id: 'msg-g2',
                  senderId: 'demo-couple-2',
                  receiverId: '',
                  content: "Count us in! We've already started looking at flights from Austin.",
                  timestamp: '2025-01-19T09:15:00.000Z',
                  read: true,
                },
                {
                  id: 'msg-g3',
                  senderId: 'demo-couple-3',
                  receiverId: '',
                  content: "This sounds amazing. We can fly from SFO. What dates were you thinking?",
                  timestamp: '2025-01-19T09:45:00.000Z',
                  read: false,
                },
              ],
              createdAt: '2025-01-19T09:00:00.000Z',
              lastMessage: {
                id: 'msg-g3',
                senderId: 'demo-couple-3',
                receiverId: '',
                content: "This sounds amazing. We can fly from SFO. What dates were you thinking?",
                timestamp: '2025-01-19T09:45:00.000Z',
                read: false,
              },
            },
          ]
          
          // Demo friendships  
          const demoFriendships: Friendship[] = [
            {
              id: 'friend-demo-1-2',
              fromCoupleId: 'demo-couple-1',
              toCoupleId: 'demo-couple-2',
              status: 'accepted',
              createdAt: '2025-01-16T00:00:00.000Z',
              acceptedAt: '2025-01-16T00:00:00.000Z',
            },
          ]
          
          set({
            currentUser: userWithWallet,
            isAuthenticated: true,
            onboardingStep: 'complete',
            couples: [demoCouple1, demoCouple2, demoCouple3].filter(
              (d) => d.id !== demoId
            ),
            chats: demoChats,
            friendships: demoFriendships,
          })
        }
      },
    }),
    {
      name: 'swingit-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        onboardingStep: state.onboardingStep,
        chats: state.chats,
        trips: state.trips,
        friendships: state.friendships,
      }),
    }
  )
)
