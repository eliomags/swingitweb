import type { MatchingQuestion } from './types'

export const matchingQuestions: MatchingQuestion[] = [
  // Lifestyle Alignment
  {
    id: 'lifestyle-1',
    category: 'lifestyle',
    question: 'How do you prefer to spend your ideal weekend together?',
    icon: 'calendar',
    options: [
      { id: 'a', text: 'Intimate dinner at home, fine wine, and deep conversations', weight: { homebody: 2, romantic: 2 } },
      { id: 'b', text: 'Exploring upscale venues, social events, and meeting new people', weight: { social: 2, adventurous: 1 } },
      { id: 'c', text: 'Active adventures - hiking, water sports, or travel', weight: { adventurous: 2, active: 2 } },
      { id: 'd', text: 'Cultural experiences - galleries, theater, fine dining', weight: { cultured: 2, romantic: 1 } },
    ],
  },
  {
    id: 'lifestyle-2',
    category: 'lifestyle',
    question: 'What best describes your approach to health and wellness?',
    icon: 'heart-pulse',
    options: [
      { id: 'a', text: 'We prioritize fitness and maintain active lifestyles', weight: { active: 2, disciplined: 1 } },
      { id: 'b', text: 'We enjoy balance - healthy choices with indulgences', weight: { balanced: 2, flexible: 1 } },
      { id: 'c', text: 'We focus on mental wellness and mindfulness practices', weight: { spiritual: 2, introspective: 1 } },
      { id: 'd', text: 'We believe in enjoying life to the fullest', weight: { spontaneous: 2, social: 1 } },
    ],
  },
  {
    id: 'lifestyle-3',
    category: 'lifestyle',
    question: 'How important is travel in your relationship?',
    icon: 'plane',
    options: [
      { id: 'a', text: 'Essential - we travel internationally multiple times a year', weight: { adventurous: 2, worldly: 2 } },
      { id: 'b', text: 'Important - we plan special getaways regularly', weight: { balanced: 2, romantic: 1 } },
      { id: 'c', text: 'Occasional - we prefer staycations and local experiences', weight: { homebody: 2, practical: 1 } },
      { id: 'd', text: 'We love spontaneous trips and weekend escapes', weight: { spontaneous: 2, flexible: 1 } },
    ],
  },

  // Intimacy & Connection
  {
    id: 'intimacy-1',
    category: 'intimacy',
    question: 'How would you describe your approach to meeting new couples?',
    icon: 'users',
    options: [
      { id: 'a', text: 'We take our time, preferring deep emotional connections first', weight: { slow: 2, emotional: 2 } },
      { id: 'b', text: 'We enjoy chemistry and let things flow naturally', weight: { intuitive: 2, flexible: 1 } },
      { id: 'c', text: 'We appreciate clear communication and mutual understanding', weight: { communicative: 2, clear: 1 } },
      { id: 'd', text: 'We are adventurous and open to new experiences', weight: { adventurous: 2, open: 2 } },
    ],
  },
  {
    id: 'intimacy-2',
    category: 'intimacy',
    question: 'What matters most when connecting with another couple?',
    icon: 'sparkles',
    options: [
      { id: 'a', text: 'Intellectual stimulation and engaging conversation', weight: { intellectual: 2, communicative: 1 } },
      { id: 'b', text: 'Physical attraction and undeniable chemistry', weight: { physical: 2, passionate: 1 } },
      { id: 'c', text: 'Shared values and similar lifestyle choices', weight: { values: 2, compatible: 1 } },
      { id: 'd', text: 'Sense of humor and ability to have fun together', weight: { playful: 2, social: 1 } },
    ],
  },
  {
    id: 'intimacy-3',
    category: 'intimacy',
    question: 'How do you prefer to build trust with new connections?',
    icon: 'shield',
    options: [
      { id: 'a', text: 'Through multiple dates and gradually deepening connection', weight: { slow: 2, cautious: 1 } },
      { id: 'b', text: 'Through open communication and transparency from the start', weight: { communicative: 2, honest: 1 } },
      { id: 'c', text: 'Through shared experiences and adventures together', weight: { experiential: 2, adventurous: 1 } },
      { id: 'd', text: 'We trust our instincts and go with our gut feeling', weight: { intuitive: 2, spontaneous: 1 } },
    ],
  },

  // Communication Patterns
  {
    id: 'communication-1',
    category: 'communication',
    question: 'How do you and your partner handle disagreements?',
    icon: 'message-circle',
    options: [
      { id: 'a', text: 'We discuss everything openly and resolve issues immediately', weight: { direct: 2, communicative: 1 } },
      { id: 'b', text: 'We take time to cool down before having calm conversations', weight: { measured: 2, patient: 1 } },
      { id: 'c', text: 'We compromise easily and rarely have major conflicts', weight: { harmonious: 2, flexible: 1 } },
      { id: 'd', text: 'We focus on understanding each others perspectives', weight: { empathetic: 2, thoughtful: 1 } },
    ],
  },
  {
    id: 'communication-2',
    category: 'communication',
    question: 'How comfortable are you discussing boundaries and expectations?',
    icon: 'lock',
    options: [
      { id: 'a', text: 'Very comfortable - we believe in complete transparency', weight: { open: 2, honest: 1 } },
      { id: 'b', text: 'Comfortable, but we prefer to ease into such topics', weight: { gradual: 2, respectful: 1 } },
      { id: 'c', text: 'We let things develop naturally and address issues as they arise', weight: { flexible: 2, intuitive: 1 } },
      { id: 'd', text: 'We prefer to observe and learn before deep discussions', weight: { observant: 2, cautious: 1 } },
    ],
  },
  {
    id: 'communication-3',
    category: 'communication',
    question: 'How do you prefer to stay in touch with new connections?',
    icon: 'smartphone',
    options: [
      { id: 'a', text: 'Regular texting and calls to maintain the connection', weight: { attentive: 2, consistent: 1 } },
      { id: 'b', text: 'Quality over quantity - meaningful conversations when we connect', weight: { intentional: 2, quality: 1 } },
      { id: 'c', text: 'Spontaneous messages when something reminds us of them', weight: { spontaneous: 2, genuine: 1 } },
      { id: 'd', text: 'We prefer to plan and look forward to our next meeting', weight: { planner: 2, anticipatory: 1 } },
    ],
  },

  // Values & Future Vision
  {
    id: 'values-1',
    category: 'values',
    question: 'What role does discretion play in your lifestyle?',
    icon: 'eye-off',
    options: [
      { id: 'a', text: 'Paramount - privacy is non-negotiable for us', weight: { private: 2, discrete: 2 } },
      { id: 'b', text: 'Important, but we are comfortable in the right settings', weight: { balanced: 2, contextual: 1 } },
      { id: 'c', text: 'We are open with close friends but private otherwise', weight: { selective: 2, social: 1 } },
      { id: 'd', text: 'We are confident and comfortable with our choices', weight: { confident: 2, open: 1 } },
    ],
  },
  {
    id: 'values-2',
    category: 'values',
    question: 'How do you envision long-term connections with other couples?',
    icon: 'infinity',
    options: [
      { id: 'a', text: 'We seek lasting friendships that extend beyond the lifestyle', weight: { committed: 2, deep: 1 } },
      { id: 'b', text: 'We enjoy ongoing connections with compatible couples', weight: { ongoing: 2, selective: 1 } },
      { id: 'c', text: 'We prefer variety and meeting new people regularly', weight: { variety: 2, social: 1 } },
      { id: 'd', text: 'We let connections evolve organically without expectations', weight: { flexible: 2, open: 1 } },
    ],
  },
  {
    id: 'values-3',
    category: 'values',
    question: 'What best describes your relationship dynamic?',
    icon: 'heart',
    options: [
      { id: 'a', text: 'Equal partnership in all aspects of our relationship', weight: { egalitarian: 2, balanced: 1 } },
      { id: 'b', text: 'We have defined roles that work well for us', weight: { structured: 2, clear: 1 } },
      { id: 'c', text: 'Fluid and adaptable depending on the situation', weight: { flexible: 2, adaptable: 1 } },
      { id: 'd', text: 'We complement each others strengths and weaknesses', weight: { complementary: 2, supportive: 1 } },
    ],
  },

  // Adventure & Experience
  {
    id: 'adventure-1',
    category: 'adventure',
    question: 'What type of getaway appeals to you most?',
    icon: 'palm-tree',
    options: [
      { id: 'a', text: 'Luxury resort with premium amenities and services', weight: { luxury: 2, pampered: 1 } },
      { id: 'b', text: 'Adventure destination with unique experiences', weight: { adventurous: 2, experiential: 1 } },
      { id: 'c', text: 'Romantic secluded retreat away from crowds', weight: { intimate: 2, private: 1 } },
      { id: 'd', text: 'Vibrant location with nightlife and social scene', weight: { social: 2, energetic: 1 } },
    ],
  },
  {
    id: 'adventure-2',
    category: 'adventure',
    question: 'How do you approach trying new experiences together?',
    icon: 'compass',
    options: [
      { id: 'a', text: 'We research thoroughly and plan everything in advance', weight: { planner: 2, careful: 1 } },
      { id: 'b', text: 'We are spontaneous and love surprises', weight: { spontaneous: 2, exciting: 1 } },
      { id: 'c', text: 'We discuss and decide together on what interests us both', weight: { collaborative: 2, communicative: 1 } },
      { id: 'd', text: 'We take turns planning experiences for each other', weight: { romantic: 2, thoughtful: 1 } },
    ],
  },
  {
    id: 'adventure-3',
    category: 'adventure',
    question: 'What is your comfort level with group travel?',
    icon: 'map',
    options: [
      { id: 'a', text: 'We love traveling with like-minded couples', weight: { social: 2, group: 1 } },
      { id: 'b', text: 'Small groups of 2-3 couples is ideal', weight: { intimate: 2, selective: 1 } },
      { id: 'c', text: 'We prefer traveling alone but enjoy meeting others at destinations', weight: { independent: 2, flexible: 1 } },
      { id: 'd', text: 'We are open to different group sizes depending on the trip', weight: { adaptable: 2, open: 1 } },
    ],
  },
]

export const questionCategories = [
  { id: 'lifestyle', name: 'Lifestyle', icon: 'sun', description: 'Your daily life and preferences' },
  { id: 'intimacy', name: 'Connection', icon: 'heart', description: 'How you connect with others' },
  { id: 'communication', name: 'Communication', icon: 'message-circle', description: 'Your communication style' },
  { id: 'values', name: 'Values', icon: 'star', description: 'What matters most to you' },
  { id: 'adventure', name: 'Adventure', icon: 'compass', description: 'Your sense of adventure' },
]
