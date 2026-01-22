import type { MatchingQuestion } from './types'

export const matchingQuestions: MatchingQuestion[] = [
  // ============================================
  // LIFESTYLE (4 questions)
  // ============================================
  {
    id: 'lifestyle-1',
    category: 'lifestyle',
    question: 'How do you prefer to spend your ideal weekend together?',
    icon: 'calendar',
    options: [
      { id: 'a', text: 'Intimate dinner at home with fine wine and deep conversations', weight: { homebody: 2, romantic: 2, intimate: 1 } },
      { id: 'b', text: 'Exploring upscale venues, social events, and meeting new people', weight: { social: 2, adventurous: 1, extroverted: 2 } },
      { id: 'c', text: 'Active adventures — hiking, water sports, or spontaneous travel', weight: { adventurous: 2, active: 2, spontaneous: 1 } },
      { id: 'd', text: 'Cultural experiences — galleries, theater, and fine dining', weight: { cultured: 2, romantic: 1, refined: 2 } },
    ],
  },
  {
    id: 'lifestyle-2',
    category: 'lifestyle',
    question: 'How important is travel in your relationship?',
    icon: 'plane',
    options: [
      { id: 'a', text: 'Essential — we travel internationally multiple times a year', weight: { adventurous: 2, worldly: 2, frequent: 2 } },
      { id: 'b', text: 'Important — we plan special getaways regularly', weight: { balanced: 2, romantic: 1, moderate: 2 } },
      { id: 'c', text: 'Occasional — we prefer staycations and local experiences', weight: { homebody: 2, practical: 1, infrequent: 1 } },
      { id: 'd', text: 'We love spontaneous trips and weekend escapes', weight: { spontaneous: 2, flexible: 1, adventurous: 1 } },
    ],
  },
  {
    id: 'lifestyle-3',
    category: 'lifestyle',
    question: 'What social setting feels most natural for you as a couple?',
    icon: 'wine',
    options: [
      { id: 'a', text: 'Intimate gatherings with a few carefully chosen couples', weight: { selective: 2, intimate: 2, quality: 2 } },
      { id: 'b', text: 'Larger social events where we can mingle and meet many people', weight: { social: 2, extroverted: 2, variety: 1 } },
      { id: 'c', text: 'Structured events with clear expectations and familiar faces', weight: { organized: 2, comfortable: 1, predictable: 1 } },
      { id: 'd', text: 'Exclusive, curated experiences with like-minded individuals', weight: { discerning: 2, refined: 2, selective: 1 } },
    ],
  },
  {
    id: 'lifestyle-4',
    category: 'lifestyle',
    question: 'How would you describe your approach to health and self-care?',
    icon: 'heart-pulse',
    options: [
      { id: 'a', text: 'We prioritize fitness and maintain disciplined wellness routines', weight: { active: 2, disciplined: 2, health_conscious: 2 } },
      { id: 'b', text: 'We enjoy balance — healthy choices with room for indulgence', weight: { balanced: 2, flexible: 1, moderate: 1 } },
      { id: 'c', text: 'We focus on mental wellness, mindfulness, and emotional health', weight: { introspective: 2, emotional: 2, mindful: 1 } },
      { id: 'd', text: 'We believe in enjoying life fully without excessive restrictions', weight: { spontaneous: 2, hedonistic: 1, relaxed: 1 } },
    ],
  },

  // ============================================
  // CONNECTION & INTIMACY (4 questions)
  // ============================================
  {
    id: 'connection-1',
    category: 'connection',
    question: 'How do you typically approach meeting new couples for the first time?',
    icon: 'users',
    options: [
      { id: 'a', text: 'We prefer extended conversations first to establish genuine rapport', weight: { slow_build: 2, emotional: 2, cautious: 1 } },
      { id: 'b', text: 'We trust chemistry and let the connection unfold naturally', weight: { intuitive: 2, flexible: 1, organic: 2 } },
      { id: 'c', text: 'We appreciate clear, direct communication about mutual interests', weight: { direct: 2, communicative: 2, efficient: 1 } },
      { id: 'd', text: 'We enjoy the excitement of spontaneous connections and new energy', weight: { adventurous: 2, spontaneous: 2, variety: 1 } },
    ],
  },
  {
    id: 'connection-2',
    category: 'connection',
    question: 'What matters most when evaluating compatibility with another couple?',
    icon: 'sparkles',
    options: [
      { id: 'a', text: 'Intellectual stimulation and the ability to engage in meaningful dialogue', weight: { intellectual: 2, communicative: 2, depth: 2 } },
      { id: 'b', text: 'Mutual attraction and undeniable chemistry between all parties', weight: { physical: 2, chemistry: 2, attraction: 2 } },
      { id: 'c', text: 'Aligned values, lifestyle choices, and relationship philosophy', weight: { values: 2, compatible: 2, aligned: 1 } },
      { id: 'd', text: 'Shared sense of humor and ability to enjoy lighthearted moments', weight: { playful: 2, humor: 2, easygoing: 1 } },
    ],
  },
  {
    id: 'connection-3',
    category: 'connection',
    question: 'What type of connections are you primarily seeking?',
    icon: 'compass',
    options: [
      { id: 'a', text: 'Deep, lasting friendships that extend into everyday life', weight: { committed: 2, friendship: 2, long_term: 2 } },
      { id: 'b', text: 'Regular connections with a small circle of compatible couples', weight: { selective: 2, ongoing: 2, consistent: 1 } },
      { id: 'c', text: 'Travel companions for lifestyle-friendly vacations and adventures', weight: { travel: 2, adventurous: 2, experiential: 1 } },
      { id: 'd', text: 'Variety and the excitement of meeting new, interesting people', weight: { variety: 2, novelty: 2, social: 1 } },
    ],
  },
  {
    id: 'connection-4',
    category: 'connection',
    question: 'How do you prefer to build trust with new connections?',
    icon: 'shield-check',
    options: [
      { id: 'a', text: 'Through multiple meetings and gradually deepening intimacy over time', weight: { slow_build: 2, patient: 2, secure: 1 } },
      { id: 'b', text: 'Through open, vulnerable conversations and emotional transparency', weight: { communicative: 2, emotional: 2, authentic: 1 } },
      { id: 'c', text: 'Through shared experiences and adventures that reveal character', weight: { experiential: 2, adventurous: 1, active: 1 } },
      { id: 'd', text: 'We trust our instincts and let mutual comfort develop naturally', weight: { intuitive: 2, organic: 2, relaxed: 1 } },
    ],
  },

  // ============================================
  // COMMUNICATION (4 questions)
  // ============================================
  {
    id: 'communication-1',
    category: 'communication',
    question: 'How comfortable are you discussing boundaries and expectations upfront?',
    icon: 'message-square',
    options: [
      { id: 'a', text: 'Very comfortable — we believe transparency prevents misunderstandings', weight: { direct: 2, proactive: 2, clear: 2 } },
      { id: 'b', text: 'Comfortable, though we prefer to ease into deeper topics gradually', weight: { gradual: 2, respectful: 1, patient: 1 } },
      { id: 'c', text: 'We prefer to let dynamics develop and address things as they arise', weight: { flexible: 2, organic: 2, reactive: 1 } },
      { id: 'd', text: 'We observe and learn before engaging in explicit conversations', weight: { observant: 2, cautious: 1, reserved: 1 } },
    ],
  },
  {
    id: 'communication-2',
    category: 'communication',
    question: 'How do you and your partner navigate moments of disagreement?',
    icon: 'refresh-cw',
    options: [
      { id: 'a', text: 'We address issues immediately with direct, open discussion', weight: { direct: 2, immediate: 1, confrontational: 1 } },
      { id: 'b', text: 'We take time to process individually before having calm conversations', weight: { measured: 2, reflective: 2, patient: 1 } },
      { id: 'c', text: 'We naturally find compromise and rarely experience major conflicts', weight: { harmonious: 2, flexible: 1, easygoing: 1 } },
      { id: 'd', text: 'We prioritize understanding each other\'s perspective before resolution', weight: { empathetic: 2, thoughtful: 2, deep: 1 } },
    ],
  },
  {
    id: 'communication-3',
    category: 'communication',
    question: 'How do you prefer to maintain connections between meetings?',
    icon: 'smartphone',
    options: [
      { id: 'a', text: 'Regular communication to keep the connection warm and active', weight: { attentive: 2, consistent: 2, engaged: 1 } },
      { id: 'b', text: 'Quality over quantity — meaningful exchanges when inspired', weight: { intentional: 2, quality: 2, selective: 1 } },
      { id: 'c', text: 'Spontaneous messages when something reminds us of them', weight: { spontaneous: 2, genuine: 1, casual: 1 } },
      { id: 'd', text: 'Minimal contact between meetings; we prefer anticipation', weight: { independent: 2, low_maintenance: 2, anticipatory: 1 } },
    ],
  },
  {
    id: 'communication-4',
    category: 'communication',
    question: 'When meeting a new couple, who typically leads the conversation?',
    icon: 'mic',
    options: [
      { id: 'a', text: 'One partner takes the lead while the other provides support', weight: { structured: 2, complementary: 1, defined_roles: 1 } },
      { id: 'b', text: 'We both engage equally and build off each other naturally', weight: { egalitarian: 2, collaborative: 2, balanced: 1 } },
      { id: 'c', text: 'It depends on the chemistry — whoever connects first leads', weight: { adaptive: 2, flexible: 1, organic: 1 } },
      { id: 'd', text: 'We prefer to listen and observe before actively participating', weight: { reserved: 2, observant: 2, thoughtful: 1 } },
    ],
  },

  // ============================================
  // VALUES & SECURITY (3 questions)
  // ============================================
  {
    id: 'values-1',
    category: 'values',
    question: 'What role does discretion play in your lifestyle choices?',
    icon: 'eye-off',
    options: [
      { id: 'a', text: 'Paramount — complete privacy is absolutely non-negotiable', weight: { private: 2, discrete: 2, guarded: 2 } },
      { id: 'b', text: 'Very important, though we\'re comfortable in verified, trusted settings', weight: { selective: 2, contextual: 2, careful: 1 } },
      { id: 'c', text: 'We\'re open with trusted friends but private in other contexts', weight: { compartmentalized: 2, social: 1, selective: 1 } },
      { id: 'd', text: 'We\'re confident in our choices and less concerned about others\' opinions', weight: { confident: 2, open: 2, secure: 1 } },
    ],
  },
  {
    id: 'values-2',
    category: 'values',
    question: 'How do you and your partner approach feelings of insecurity or jealousy?',
    icon: 'heart-handshake',
    options: [
      { id: 'a', text: 'We discuss feelings immediately and work through them together', weight: { communicative: 2, secure: 2, proactive: 1 } },
      { id: 'b', text: 'We\'ve established clear agreements that prevent most concerns', weight: { structured: 2, preventive: 2, organized: 1 } },
      { id: 'c', text: 'We trust each other completely and rarely experience these feelings', weight: { secure: 2, confident: 2, trusting: 1 } },
      { id: 'd', text: 'We check in regularly and adjust our approach based on comfort', weight: { adaptive: 2, attentive: 2, evolving: 1 } },
    ],
  },
  {
    id: 'values-3',
    category: 'values',
    question: 'How do you view the balance between your primary relationship and new connections?',
    icon: 'scale',
    options: [
      { id: 'a', text: 'Our relationship always comes first; connections enhance but never compete', weight: { primary_focused: 2, secure: 2, grounded: 1 } },
      { id: 'b', text: 'We seek meaningful connections that become part of our extended circle', weight: { integrative: 2, community: 2, inclusive: 1 } },
      { id: 'c', text: 'We keep experiences separate — they\'re adventures, not entanglements', weight: { compartmentalized: 2, clear_boundaries: 2, distinct: 1 } },
      { id: 'd', text: 'We\'re open to deep connections and let relationships evolve naturally', weight: { open: 2, organic: 2, flexible: 1 } },
    ],
  },

  // ============================================
  // ADVENTURE & EXPERIENCE (3 questions)
  // ============================================
  {
    id: 'adventure-1',
    category: 'adventure',
    question: 'What type of lifestyle-friendly getaway appeals to you most?',
    icon: 'palm-tree',
    options: [
      { id: 'a', text: 'Luxury resort with premium amenities and sophisticated atmosphere', weight: { luxury: 2, refined: 2, pampered: 1 } },
      { id: 'b', text: 'Adventure destination combining experiences with social opportunities', weight: { adventurous: 2, active: 2, experiential: 1 } },
      { id: 'c', text: 'Intimate, secluded retreat focused on privacy and connection', weight: { intimate: 2, private: 2, romantic: 1 } },
      { id: 'd', text: 'Vibrant destination with nightlife, events, and social energy', weight: { social: 2, energetic: 2, lively: 1 } },
    ],
  },
  {
    id: 'adventure-2',
    category: 'adventure',
    question: 'How would you describe your experience level in the lifestyle?',
    icon: 'trending-up',
    options: [
      { id: 'a', text: 'Curious and exploring — we\'re thoughtfully discovering what resonates', weight: { beginner: 2, curious: 2, exploratory: 1 } },
      { id: 'b', text: 'Experienced but selective — we know what we enjoy and seek quality', weight: { experienced: 2, selective: 2, discerning: 1 } },
      { id: 'c', text: 'Well-established — we\'re comfortable and confident in various situations', weight: { veteran: 2, confident: 2, comfortable: 1 } },
      { id: 'd', text: 'Evolving — our interests and boundaries continue to develop over time', weight: { evolving: 2, adaptive: 2, growth: 1 } },
    ],
  },
  {
    id: 'adventure-3',
    category: 'adventure',
    question: 'How frequently do you envision engaging with the lifestyle community?',
    icon: 'calendar-check',
    options: [
      { id: 'a', text: 'Regularly — it\'s an integrated part of our social life', weight: { frequent: 2, integrated: 2, active: 1 } },
      { id: 'b', text: 'Monthly — we enjoy consistent but not overwhelming involvement', weight: { moderate: 2, balanced: 2, consistent: 1 } },
      { id: 'c', text: 'Occasionally — special occasions, vacations, or when inspired', weight: { occasional: 2, selective: 1, quality: 1 } },
      { id: 'd', text: 'Flexible — our involvement varies based on connections and circumstances', weight: { variable: 2, flexible: 2, adaptive: 1 } },
    ],
  },
]

export const questionCategories = [
  { id: 'lifestyle', name: 'Lifestyle', icon: 'sun', description: 'Your daily life, travel, and social preferences' },
  { id: 'connection', name: 'Connection', icon: 'heart', description: 'How you approach and build relationships' },
  { id: 'communication', name: 'Communication', icon: 'message-circle', description: 'Your communication style and patterns' },
  { id: 'values', name: 'Values', icon: 'shield', description: 'Discretion, security, and relationship philosophy' },
  { id: 'adventure', name: 'Adventure', icon: 'compass', description: 'Experience level and engagement preferences' },
]
