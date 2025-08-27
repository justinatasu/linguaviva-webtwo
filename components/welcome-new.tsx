'use client';

import React, { useState } from 'react';
import { 
  UserSetupSchema,
  type UserSetup,
  type Language,
  type Level,
} from '../lib/types';
import { userSetupStorage } from '../lib/storage';

interface WelcomeNewProps {
  onComplete: (setup: UserSetup) => void;
}

// Language options with flag emojis
const LANGUAGES = [
  { code: 'es' as Language, name: 'Español', flag: '🇪🇸' },
  { code: 'it' as Language, name: 'Italiano', flag: '🇮🇹' },
  { code: 'de' as Language, name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr' as Language, name: 'Français', flag: '🇫🇷' },
];

const LEVELS = [
  { value: 'beginner' as Level, label: 'Beginner' },
  { value: 'intermediate' as Level, label: 'Intermediate' },
  { value: 'advanced' as Level, label: 'Advanced' },
];

export function WelcomeNew({ onComplete }: WelcomeNewProps) {
  const [name, setName] = useState('');
  const [level, setLevel] = useState<Level>('beginner');
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleStartPractice = () => {
    try {
      if (!selectedLanguage) {
        setErrors({ language: 'Please select a language' });
        return;
      }

      const setup: UserSetup = {
        name: name.trim() || 'Student',
        language: selectedLanguage,
        level,
        voiceStyle: 'female', // Default to female voice for now
      };

      // Validate with Zod
      UserSetupSchema.parse(setup);

      // Save to localStorage and complete setup
      userSetupStorage.set(setup);
      onComplete(setup);
    } catch (error) {
      console.error('Validation error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-300 via-pink-400 to-purple-500 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Welcome to LinguaViva
          </h1>
          <p className="text-lg text-gray-700 mb-2">
            Your AI language practice tutor.
          </p>
          <p className="text-gray-600">
            Choose a language to begin practicing with an AI tutor.
          </p>
        </div>

        {/* Form Section */}
        <div className="space-y-10">
          {/* Name Input */}
          <div className="space-y-3">
            <label className="block text-gray-800 font-semibold text-left text-lg">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-8 pr-6 py-4 rounded-xl border-2 border-white/30 bg-white/70 backdrop-blur-sm focus:ring-4 focus:ring-purple-500/30 focus:border-purple-400 focus:bg-white/90 transition-all duration-300 outline-none text-lg placeholder:text-gray-500 shadow-lg"
            />
          </div>

          {/* Level Dropdown */}
          <div className="space-y-3">
            <label className="block text-gray-800 font-semibold text-left text-lg">
              Practice Level
            </label>
            <div className="relative">
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as Level)}
                className="w-full pl-8 pr-12 py-4 rounded-xl border-2 border-white/30 bg-white/70 backdrop-blur-sm focus:ring-4 focus:ring-purple-500/30 focus:border-purple-400 focus:bg-white/90 transition-all duration-300 outline-none appearance-none text-lg shadow-lg cursor-pointer"
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl.value} value={lvl.value}>
                    {lvl.label}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-6 pointer-events-none">
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Language Selection Grid */}
          <div className="space-y-4">
            <h3 className="text-center text-gray-800 font-semibold text-lg">Choose Your Language</h3>
            <div className="grid grid-cols-2 gap-5">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setSelectedLanguage(lang.code)}
                  className={`
                    group relative p-8 rounded-2xl transition-all duration-300 text-center border-3 shadow-lg backdrop-blur-sm
                    ${selectedLanguage === lang.code
                      ? 'bg-white/90 border-purple-500 shadow-2xl scale-105 ring-4 ring-purple-500/30'
                      : 'bg-white/70 border-white/40 hover:bg-white/85 hover:border-white/60 hover:scale-102 hover:shadow-xl'
                    }
                  `}
                >
                  <div className="text-5xl mb-4 transform transition-transform group-hover:scale-110">{lang.flag}</div>
                  <div className="text-gray-800 font-bold text-xl">
                    {lang.name}
                  </div>
                  {selectedLanguage === lang.code && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {errors.language && (
            <div className="text-center">
              <p className="text-red-600 font-medium bg-red-50 bg-opacity-80 px-4 py-2 rounded-lg inline-block">
                {errors.language}
              </p>
            </div>
          )}

          {/* Start Button */}
          <div className="pt-12">
            <button
              onClick={handleStartPractice}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold text-xl rounded-2xl transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-purple-500/30 ring-4 ring-purple-500/20 backdrop-blur-sm"
            >
              Start Practice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}