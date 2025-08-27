'use client';

import React, { useState } from 'react';
import { Search, Bell, Plus, MessageCircle } from 'lucide-react';
// Chat history component

interface ChatHistoryProps {
  onStartNewChat: () => void;
  onSelectChat: (sessionId: string) => void;
  onBack: () => void;
}

// Mock data for chat history
const MOCK_SESSIONS = [
  {
    id: '1',
    name: 'Spanish Practice',
    lastMessage: 'Great job with those verb conjugations!',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    unreadCount: 3,
    isOnline: false,
    language: 'es' as const,
  },
  {
    id: '2', 
    name: 'French Conversation',
    lastMessage: 'Bonjour! Comment allez-vous?',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    unreadCount: 0,
    isOnline: true,
    language: 'fr' as const,
  },
  {
    id: '3',
    name: 'German Lessons',
    lastMessage: 'Wie geht es dir heute?',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    unreadCount: 2,
    isOnline: false,
    language: 'de' as const,
  },
  {
    id: '4',
    name: 'Italian Practice',
    lastMessage: 'Ciao! Come stai?',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
    unreadCount: 0,
    isOnline: true,
    language: 'it' as const,
  },
];

const LANGUAGE_AVATARS = {
  es: '🇪🇸',
  fr: '🇫🇷', 
  de: '🇩🇪',
  it: '🇮🇹',
};

const formatTimestamp = (date: Date) => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
};

export function ChatHistory({ onStartNewChat, onSelectChat, onBack }: ChatHistoryProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSessions = MOCK_SESSIONS.filter(session =>
    session.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    session.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-purple-100 via-pink-50 to-purple-200">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-purple-200/50 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Chats</h1>
          <div className="flex items-center space-x-3">
            <button className="p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
              <Search className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search Chats"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:bg-white transition-all duration-300 outline-none"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="space-y-3">
          {filteredSessions.map((session) => (
            <button
              key={session.id}
              onClick={() => onSelectChat(session.id)}
              className="w-full flex items-center space-x-4 p-4 bg-white/70 hover:bg-white/90 backdrop-blur-sm rounded-2xl transition-all duration-200 hover:scale-102 hover:shadow-lg"
            >
              {/* Avatar */}
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-2xl shadow-lg">
                  {LANGUAGE_AVATARS[session.language]}
                </div>
                {session.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
                )}
              </div>

              {/* Chat Info */}
              <div className="flex-1 text-left">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-800">{session.name}</h3>
                  <span className="text-sm text-gray-500">{formatTimestamp(session.timestamp)}</span>
                </div>
                <p className="text-gray-600 text-sm line-clamp-1">{session.lastMessage}</p>
              </div>

              {/* Unread Count */}
              {session.unreadCount > 0 && (
                <div className="w-6 h-6 bg-gray-800 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {session.unreadCount}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white/80 backdrop-blur-sm border-t border-purple-200/50 px-6 py-4">
        <div className="flex items-center justify-center space-x-8">
          <button 
            onClick={onBack}
            className="p-3 bg-purple-100 hover:bg-purple-200 rounded-2xl transition-colors"
          >
            <MessageCircle className="w-6 h-6 text-purple-600" />
          </button>
          
          <button 
            onClick={onStartNewChat}
            className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            <Plus className="w-8 h-8 text-white" />
          </button>

          <button className="p-3 bg-purple-100 hover:bg-purple-200 rounded-2xl transition-colors">
            <div className="w-6 h-6 bg-purple-600 rounded-full"></div>
          </button>
        </div>
      </div>
    </div>
  );
}