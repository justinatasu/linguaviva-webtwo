'use client';

import React, { useState } from 'react';
import { MessageCircle, Volume2, Users, Globe } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { 
  UserSetupSchema,
  LANGUAGES_LIST, 
  LEVELS_LIST, 
  VOICE_STYLES_LIST,
  type UserSetup,
  type Language,
  type Level,
  type VoiceStyle 
} from '../lib/types';
import { userSetupStorage } from '../lib/storage';

interface WelcomeSetupProps {
  onComplete: (setup: UserSetup) => void;
}

export function WelcomeSetup({ onComplete }: WelcomeSetupProps) {
  const [step, setStep] = useState<'welcome' | 'setup'>('welcome');
  const [name, setName] = useState('');
  const [language, setLanguage] = useState<Language>('es');
  const [level, setLevel] = useState<Level>('beginner');
  const [voiceStyle, setVoiceStyle] = useState<VoiceStyle>('female');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateAndSubmit = () => {
    try {
      const setup: UserSetup = {
        name: name.trim(),
        language,
        level,
        voiceStyle,
      };

      // Validate with Zod
      UserSetupSchema.parse(setup);

      // Save to localStorage and complete setup
      userSetupStorage.set(setup);
      onComplete(setup);
    } catch (error) {
      if (error instanceof Error) {
        // Handle Zod validation errors
        const zodError = JSON.parse(error.message);
        const newErrors: Record<string, string> = {};
        zodError.forEach((err: { path: string[]; message: string }) => {
          newErrors[err.path[0]] = err.message;
        });
        setErrors(newErrors);
      }
    }
  };

  if (step === 'welcome') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary-light to-surface">
        <div className="max-w-2xl w-full animate-fade-in">
          <Card className="text-center">
            <CardHeader className="pb-6">
              <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-3xl mb-2">Welcome to LinguaViva</CardTitle>
              <CardDescription className="text-lg">
                Your AI-powered conversation partner for language learning
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Volume2 className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-semibold mb-1">Voice-First Learning</h3>
                  <p className="text-sm text-foreground-secondary">
                    Practice speaking and listening with natural AI conversation
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-1">Adaptive Difficulty</h3>
                  <p className="text-sm text-foreground-secondary">
                    AI adjusts conversation complexity to match your skill level
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">4 Languages</h3>
                  <p className="text-sm text-foreground-secondary">
                    Spanish, French, German, and Italian conversation practice
                  </p>
                </div>
              </div>
              
              <div>
                <Button 
                  size="lg" 
                  onClick={() => setStep('setup')}
                  className="w-full md:w-auto px-8"
                >
                  Get Started
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary-light to-surface">
      <div className="max-w-2xl w-full animate-slide-up">
        <Card>
          <CardHeader>
            <CardTitle>Let&apos;s Set Up Your Profile</CardTitle>
            <CardDescription>
              Tell us about yourself so we can personalize your learning experience
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Name Input */}
            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={errors.name ? 'border-error' : ''}
              />
              {errors.name && (
                <p className="text-sm text-error">{errors.name}</p>
              )}
            </div>

            {/* Language Selection */}
            <div className="space-y-3">
              <Label>Choose Your Target Language</Label>
              <RadioGroup value={language} onValueChange={(value) => setLanguage(value as Language)}>
                {LANGUAGES_LIST.map((lang) => (
                  <RadioGroupItem key={lang.code} value={lang.code} id={lang.code}>
                    <div>
                      <div className="font-medium">{lang.name}</div>
                    </div>
                  </RadioGroupItem>
                ))}
              </RadioGroup>
            </div>

            {/* Level Selection */}
            <div className="space-y-3">
              <Label>Your Current Level</Label>
              <RadioGroup value={level} onValueChange={(value) => setLevel(value as Level)}>
                {LEVELS_LIST.map((lvl) => (
                  <RadioGroupItem key={lvl.value} value={lvl.value} id={lvl.value}>
                    <div>
                      <div className="font-medium">{lvl.label}</div>
                      <div className="text-sm text-foreground-secondary">{lvl.description}</div>
                    </div>
                  </RadioGroupItem>
                ))}
              </RadioGroup>
            </div>

            {/* Voice Selection */}
            <div className="space-y-3">
              <Label>AI Voice Preference</Label>
              <RadioGroup value={voiceStyle} onValueChange={(value) => setVoiceStyle(value as VoiceStyle)}>
                {VOICE_STYLES_LIST.map((voice) => (
                  <RadioGroupItem key={voice.value} value={voice.value} id={voice.value}>
                    <div className="font-medium">{voice.label}</div>
                  </RadioGroupItem>
                ))}
              </RadioGroup>
            </div>

            <div className="flex gap-3 pt-4">
              <Button 
                variant="outline" 
                onClick={() => setStep('welcome')}
                className="flex-1"
              >
                Back
              </Button>
              <Button 
                onClick={validateAndSubmit}
                className="flex-1"
              >
                Start Conversation
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}