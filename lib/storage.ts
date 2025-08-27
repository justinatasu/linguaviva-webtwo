'use client';

import { Session, UserSetup } from './types';

// Keys for localStorage
const STORAGE_KEYS = {
  USER_SETUP: 'linguaViva_userSetup',
  CURRENT_SESSION: 'linguaViva_currentSession',
  SESSIONS_CACHE: 'linguaViva_sessionsCache',
} as const;

// Utility functions for localStorage with error handling
const storage = {
  get: <T>(key: string): T | null => {
    if (typeof window === 'undefined') return null;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.warn(`Error reading from localStorage key "${key}":`, error);
      return null;
    }
  },
  
  set: <T>(key: string, value: T): void => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Error writing to localStorage key "${key}":`, error);
    }
  },
  
  remove: (key: string): void => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error);
    }
  }
};

// User setup persistence
export const userSetupStorage = {
  get: (): UserSetup | null => storage.get<UserSetup>(STORAGE_KEYS.USER_SETUP),
  set: (setup: UserSetup): void => storage.set(STORAGE_KEYS.USER_SETUP, setup),
  clear: (): void => storage.remove(STORAGE_KEYS.USER_SETUP),
};

// Current session persistence
export const sessionStorage = {
  get: (): Session | null => {
    const session = storage.get<Session>(STORAGE_KEYS.CURRENT_SESSION);
    if (!session) return null;
    
    // Parse dates from JSON
    return {
      ...session,
      startTime: new Date(session.startTime),
      endTime: session.endTime ? new Date(session.endTime) : undefined,
      turns: session.turns.map(turn => ({
        ...turn,
        timestamp: new Date(turn.timestamp),
      })),
    };
  },
  
  set: (session: Session): void => storage.set(STORAGE_KEYS.CURRENT_SESSION, session),
  clear: (): void => storage.remove(STORAGE_KEYS.CURRENT_SESSION),
};

// Sessions cache for offline access
export const sessionsCacheStorage = {
  get: (): Session[] => {
    const sessions = storage.get<Session[]>(STORAGE_KEYS.SESSIONS_CACHE) || [];
    
    // Parse dates from JSON
    return sessions.map(session => ({
      ...session,
      startTime: new Date(session.startTime),
      endTime: session.endTime ? new Date(session.endTime) : undefined,
      turns: session.turns.map(turn => ({
        ...turn,
        timestamp: new Date(turn.timestamp),
      })),
    }));
  },
  
  add: (session: Session): void => {
    const sessions = sessionsCacheStorage.get();
    const updated = [session, ...sessions.filter(s => s.id !== session.id)];
    // Keep only the 10 most recent sessions in cache
    storage.set(STORAGE_KEYS.SESSIONS_CACHE, updated.slice(0, 10));
  },
  
  clear: (): void => storage.remove(STORAGE_KEYS.SESSIONS_CACHE),
};

// Generate unique IDs for sessions and turns
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Helper to check if user has completed setup
export const hasCompletedSetup = (): boolean => {
  return userSetupStorage.get() !== null;
};

// Helper to get voice name from user setup
export const getVoiceName = (setup: UserSetup): string => {
  const voiceMappings = {
    es: { male: 'alloy', female: 'verse' },
    fr: { male: 'alloy', female: 'luna' },
    de: { male: 'alloy', female: 'aria' },
    it: { male: 'alloy', female: 'ember' }
  };
  
  return voiceMappings[setup.language][setup.voiceStyle];
};