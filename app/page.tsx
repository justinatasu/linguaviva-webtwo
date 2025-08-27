'use client';

import { useState, useEffect } from 'react';
import { WelcomeNew } from '../components/welcome-new';
import { ChatHistory } from '../components/chat-history';
import { ConversationEnhanced } from '../components/conversation-enhanced';
import { userSetupStorage, hasCompletedSetup } from '../lib/storage';
import type { UserSetup } from '../lib/types';

type AppView = 'welcome' | 'chatHistory' | 'conversation';

export default function Home() {
  const [setup, setSetup] = useState<UserSetup | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<AppView>('welcome');
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

  useEffect(() => {
    // Check if user has completed setup
    if (hasCompletedSetup()) {
      const userSetup = userSetupStorage.get();
      setSetup(userSetup);
      setCurrentView('chatHistory');
    }
    setLoading(false);
  }, []);

  const handleSetupComplete = (userSetup: UserSetup) => {
    setSetup(userSetup);
    setCurrentView('chatHistory');
  };

  const handleStartNewChat = () => {
    setActiveSessionId(null);
    setCurrentView('conversation');
  };

  const handleSelectChat = (sessionId: string) => {
    setActiveSessionId(sessionId);
    setCurrentView('conversation');
  };

  const handleBackToHistory = () => {
    setCurrentView('chatHistory');
    setActiveSessionId(null);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the app? This will clear all your data and return to the welcome page.')) {
      // Clear user setup from localStorage
      userSetupStorage.clear();
      setSetup(null);
      setCurrentView('welcome');
      setActiveSessionId(null);
    }
  };

  // Show loading state briefly while checking localStorage
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-50 to-purple-200">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
      </div>
    );
  }

  // Show welcome/setup if user hasn't completed setup
  if (currentView === 'welcome' || !setup) {
    return <WelcomeNew onComplete={handleSetupComplete} />;
  }

  // Show chat history
  if (currentView === 'chatHistory') {
    return (
      <ChatHistory
        onStartNewChat={handleStartNewChat}
        onSelectChat={handleSelectChat}
        onBack={() => setCurrentView('welcome')}
      />
    );
  }

  // Show conversation interface
  return (
    <ConversationEnhanced
      userSetup={setup}
      sessionId={activeSessionId}
      onBack={handleBackToHistory}
      onReset={handleReset}
    />
  );
}
