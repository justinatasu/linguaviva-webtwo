import { z } from 'zod';

// Language and voice mappings as per PRD
export const SUPPORTED_LANGUAGES = {
  es: 'Spanish',
  fr: 'French', 
  de: 'German',
  it: 'Italian'
} as const;

export const VOICE_MAPPINGS = {
  es: { male: 'alloy', female: 'verse' },
  fr: { male: 'alloy', female: 'luna' },
  de: { male: 'alloy', female: 'aria' },
  it: { male: 'alloy', female: 'ember' }
} as const;

// Zod schemas for type safety
export const LanguageSchema = z.enum(['es', 'fr', 'de', 'it']);
export const LevelSchema = z.enum(['beginner', 'intermediate', 'advanced']);
export const VoiceStyleSchema = z.enum(['male', 'female']);

// User setup schema
export const UserSetupSchema = z.object({
  name: z.string().min(1, 'Name is required').max(50, 'Name must be under 50 characters'),
  language: LanguageSchema,
  level: LevelSchema,
  voiceStyle: VoiceStyleSchema,
});

// Conversation turn schema
export const ConversationTurnSchema = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant']),
  content: z.string(),
  timestamp: z.date(),
  audioUrl: z.string().optional(), // For AI responses
  transcribed: z.boolean().default(false), // For user inputs
});

// Session schema
export const SessionSchema = z.object({
  id: z.string(),
  userId: z.string().optional(), // For guest sessions
  userSetup: UserSetupSchema,
  turns: z.array(ConversationTurnSchema),
  startTime: z.date(),
  endTime: z.date().optional(),
  topic: z.string().optional(),
});

// Export inferred types
export type Language = z.infer<typeof LanguageSchema>;
export type Level = z.infer<typeof LevelSchema>;
export type VoiceStyle = z.infer<typeof VoiceStyleSchema>;
export type UserSetup = z.infer<typeof UserSetupSchema>;
export type ConversationTurn = z.infer<typeof ConversationTurnSchema>;
export type Session = z.infer<typeof SessionSchema>;

// Voice type helper
export type VoiceName = typeof VOICE_MAPPINGS[Language][VoiceStyle];

// Topic suggestions for conversation starters
export const TOPIC_SUGGESTIONS = [
  { id: 'weekend', name: 'Weekend Plans', description: 'Talk about your weekend activities and hobbies' },
  { id: 'dining', name: 'Dining Out', description: 'Practice restaurant conversations and food vocabulary' },
  { id: 'sports', name: 'Sports & Activities', description: 'Discuss your favorite sports and physical activities' },
  { id: 'travel', name: 'Travel & Places', description: 'Share travel experiences and dream destinations' },
  { id: 'work', name: 'Work & Career', description: 'Talk about your job and professional goals' },
  { id: 'culture', name: 'Culture & Traditions', description: 'Explore cultural differences and traditions' },
  { id: 'open', name: 'Open Conversation', description: 'Let the conversation flow naturally' },
] as const;

export type TopicSuggestion = typeof TOPIC_SUGGESTIONS[number];

// Constants
export const LANGUAGES_LIST = Object.entries(SUPPORTED_LANGUAGES).map(([code, name]) => ({
  code: code as Language,
  name,
}));

export const LEVELS_LIST = [
  { value: 'beginner' as const, label: 'Beginner', description: 'Just starting to learn' },
  { value: 'intermediate' as const, label: 'Intermediate', description: 'Can have basic conversations' },
  { value: 'advanced' as const, label: 'Advanced', description: 'Fluent in most situations' },
];

export const VOICE_STYLES_LIST = [
  { value: 'male' as const, label: 'Male Voice' },
  { value: 'female' as const, label: 'Female Voice' },
];