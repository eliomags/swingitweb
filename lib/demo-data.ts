import type { CoupleProfile, Wallet } from './types'

// Helper to create a wallet for demo users
const createDemoWallet = (coupleId: string, spent: number = 0): Wallet => {
  const depositAmount = 1000
  const processingFee = (depositAmount * 0.029) + 0.30
  const netDeposit = depositAmount - processingFee
  
  return {
    coupleId,
    balance: Math.round((netDeposit - spent) * 100) / 100,
    totalDeposited: depositAmount,
    totalSpent: spent,
    totalFees: Math.round(processingFee * 100) / 100,
    pendingRefund: 0,
    transactions: [
      {
        id: `txn-${coupleId}-deposit`,
        coupleId,
        type: 'deposit',
        amount: depositAmount,
        description: 'Membership deposit',
        status: 'completed',
        createdAt: '2024-06-15T00:00:00.000Z',
        completedAt: '2024-06-15T00:00:00.000Z',
      },
      {
        id: `txn-${coupleId}-fee`,
        coupleId,
        type: 'fee_processing',
        amount: -Math.round(processingFee * 100) / 100,
        description: 'Payment processing fee (2.9% + $0.30)',
        status: 'completed',
        createdAt: '2024-06-15T00:00:00.000Z',
        completedAt: '2024-06-15T00:00:00.000Z',
      },
    ],
    createdAt: '2024-06-15T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  }
}

export const demoCouple1: CoupleProfile = {
  id: 'demo-couple-1',
  memberSince: '2024-06-15T00:00:00.000Z',
  membershipStatus: 'active',
  partner1: {
    id: 'demo-1-p1',
    name: 'Alexander',
    age: 38,
    occupation: 'Investment Banker',
    bio: 'A passionate traveler with a love for fine wine and meaningful conversations. I believe in living life to the fullest and cherishing every moment with my beautiful wife.',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    ],
    stats: {
      height: '6\'1"',
      bodyType: 'Athletic',
      ethnicity: 'Caucasian',
      hairColor: 'Dark Brown',
      eyeColor: 'Blue',
    },
  },
  partner2: {
    id: 'demo-1-p2',
    name: 'Victoria',
    age: 35,
    occupation: 'Art Gallery Director',
    bio: 'Creative soul with an appreciation for beauty in all forms. I curate experiences as carefully as I curate art. Together, we seek connections that inspire.',
    images: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    ],
    stats: {
      height: '5\'7"',
      bodyType: 'Slim',
      ethnicity: 'Caucasian',
      hairColor: 'Blonde',
      eyeColor: 'Green',
    },
  },
  aboutUs: 'We are a sophisticated couple who have been together for 12 years. Our relationship is built on trust, adventure, and a shared desire to explore life beyond conventional boundaries. We enjoy yacht trips, exclusive events, and intimate dinner parties. We are selective about our connections, valuing quality over quantity.',
  location: {
    city: 'Miami',
    state: 'Florida',
    country: 'USA',
  },
  questionnaireCompleted: true,
  questionnaireAnswers: [
    { questionId: 'lifestyle-1', answerId: 'd', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'lifestyle-2', answerId: 'a', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'lifestyle-3', answerId: 'a', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'lifestyle-4', answerId: 'b', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'connection-1', answerId: 'a', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'connection-2', answerId: 'a', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'connection-3', answerId: 'a', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'connection-4', answerId: 'a', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'communication-1', answerId: 'a', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'communication-2', answerId: 'b', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'communication-3', answerId: 'b', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'communication-4', answerId: 'b', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'values-1', answerId: 'a', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'values-2', answerId: 'a', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'values-3', answerId: 'a', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'adventure-1', answerId: 'a', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'adventure-2', answerId: 'c', answeredAt: '2024-06-15T00:00:00.000Z' },
    { questionId: 'adventure-3', answerId: 'b', answeredAt: '2024-06-15T00:00:00.000Z' },
  ],
  compatibilityScores: {},
  phoneNumbers: {
    partner1: '+1 305 555 0101',
    partner2: '+1 305 555 0102',
  },
  verified: true,
  images: [
    'https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=800',
    'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=800',
  ],
  preferences: {
    ageRange: [30, 50],
    distance: 200,
    interests: ['Travel', 'Fine Dining', 'Art', 'Wine', 'Yachting'],
  },
  wallet: createDemoWallet('demo-couple-1', 0),
}

export const demoCouple2: CoupleProfile = {
  id: 'demo-couple-2',
  memberSince: '2024-03-22T00:00:00.000Z',
  membershipStatus: 'active',
  partner1: {
    id: 'demo-2-p1',
    name: 'Marcus',
    age: 42,
    occupation: 'Tech Entrepreneur',
    bio: 'Built my company from scratch, now enjoying the rewards with my incredible partner. We work hard and play harder. Always seeking new adventures and like-minded souls.',
    images: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    ],
    stats: {
      height: '5\'11"',
      bodyType: 'Fit',
      ethnicity: 'African American',
      hairColor: 'Black',
      eyeColor: 'Brown',
    },
  },
  partner2: {
    id: 'demo-2-p2',
    name: 'Isabella',
    age: 39,
    occupation: 'Wellness Coach',
    bio: 'Helping others find balance and fulfillment is my passion. With Marcus, I have found my perfect complement. Together, we embrace life with open hearts and adventurous spirits.',
    images: [
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
    ],
    stats: {
      height: '5\'6"',
      bodyType: 'Athletic',
      ethnicity: 'Latina',
      hairColor: 'Dark Brown',
      eyeColor: 'Brown',
    },
  },
  aboutUs: 'High-energy couple who believe life is meant to be celebrated. We are fitness enthusiasts, world travelers, and connoisseurs of unique experiences. Our relationship thrives on spontaneity, trust, and deep communication. Looking for genuine connections with couples who share our zest for life.',
  location: {
    city: 'Austin',
    state: 'Texas',
    country: 'USA',
  },
  questionnaireCompleted: true,
  questionnaireAnswers: [
    { questionId: 'lifestyle-1', answerId: 'c', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'lifestyle-2', answerId: 'a', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'lifestyle-3', answerId: 'b', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'lifestyle-4', answerId: 'a', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'connection-1', answerId: 'd', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'connection-2', answerId: 'b', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'connection-3', answerId: 'c', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'connection-4', answerId: 'c', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'communication-1', answerId: 'a', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'communication-2', answerId: 'a', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'communication-3', answerId: 'a', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'communication-4', answerId: 'b', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'values-1', answerId: 'd', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'values-2', answerId: 'c', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'values-3', answerId: 'b', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'adventure-1', answerId: 'b', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'adventure-2', answerId: 'b', answeredAt: '2024-03-22T00:00:00.000Z' },
    { questionId: 'adventure-3', answerId: 'a', answeredAt: '2024-03-22T00:00:00.000Z' },
  ],
  compatibilityScores: {},
  phoneNumbers: {
    partner1: '+1 512 555 0201',
    partner2: '+1 512 555 0202',
  },
  verified: true,
  images: [
    'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
  ],
  preferences: {
    ageRange: [28, 52],
    distance: 500,
    interests: ['Fitness', 'Travel', 'Music Festivals', 'Entrepreneurship', 'Adventure Sports'],
  },
  wallet: createDemoWallet('demo-couple-2', 0),
}

export const demoCouple3: CoupleProfile = {
  id: 'demo-couple-3',
  memberSince: '2024-09-10T00:00:00.000Z',
  membershipStatus: 'active',
  partner1: {
    id: 'demo-3-p1',
    name: 'Jonathan',
    age: 45,
    occupation: 'Architect',
    bio: 'I design spaces that inspire. My wife and I have spent decades building not just a home, but a life filled with beauty, passion, and meaningful connections.',
    images: [
      'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
    ],
    stats: {
      height: '6\'0"',
      bodyType: 'Average',
      ethnicity: 'Caucasian',
      hairColor: 'Gray',
      eyeColor: 'Hazel',
    },
  },
  partner2: {
    id: 'demo-3-p2',
    name: 'Catherine',
    age: 43,
    occupation: 'Interior Designer',
    bio: 'Beauty is in the details, both in design and in relationships. Jonathan and I share a creative vision for life that extends far beyond our professional work.',
    images: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    ],
    stats: {
      height: '5\'5"',
      bodyType: 'Curvy',
      ethnicity: 'Caucasian',
      hairColor: 'Auburn',
      eyeColor: 'Blue',
    },
  },
  aboutUs: 'A creative duo with an eye for beauty in all its forms. Twenty years together and still discovering new facets of each other. We appreciate the finer things - architecture, art, gastronomy, and most importantly, authentic human connection. Our home is always open for intimate gatherings.',
  location: {
    city: 'San Francisco',
    state: 'California',
    country: 'USA',
  },
  questionnaireCompleted: true,
  questionnaireAnswers: [
    { questionId: 'lifestyle-1', answerId: 'a', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'lifestyle-2', answerId: 'b', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'lifestyle-3', answerId: 'd', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'lifestyle-4', answerId: 'c', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'connection-1', answerId: 'a', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'connection-2', answerId: 'a', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'connection-3', answerId: 'a', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'connection-4', answerId: 'b', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'communication-1', answerId: 'b', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'communication-2', answerId: 'd', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'communication-3', answerId: 'b', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'communication-4', answerId: 'd', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'values-1', answerId: 'b', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'values-2', answerId: 'a', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'values-3', answerId: 'a', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'adventure-1', answerId: 'c', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'adventure-2', answerId: 'b', answeredAt: '2024-09-10T00:00:00.000Z' },
    { questionId: 'adventure-3', answerId: 'c', answeredAt: '2024-09-10T00:00:00.000Z' },
  ],
  compatibilityScores: {},
  phoneNumbers: {
    partner1: '+1 415 555 0301',
    partner2: '+1 415 555 0302',
  },
  verified: true,
  images: [
    'https://images.unsplash.com/photo-1509924603848-aca5e5f276d7?w=800',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
  ],
  preferences: {
    ageRange: [35, 55],
    distance: 150,
    interests: ['Architecture', 'Design', 'Wine Tasting', 'Dinner Parties', 'Art Collecting'],
  },
  wallet: createDemoWallet('demo-couple-3', 0),
}

// Demo login credentials
export const demoCredentials = [
  {
    couple: demoCouple1,
    phones: { partner1: '+1 305 555 0101', partner2: '+1 305 555 0102' },
    codes: { partner1: '111111', partner2: '111111' },
  },
  {
    couple: demoCouple2,
    phones: { partner1: '+1 512 555 0201', partner2: '+1 512 555 0202' },
    codes: { partner1: '222222', partner2: '222222' },
  },
  {
    couple: demoCouple3,
    phones: { partner1: '+1 415 555 0301', partner2: '+1 415 555 0302' },
    codes: { partner1: '333333', partner2: '333333' },
  },
]
