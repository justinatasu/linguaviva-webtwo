'use client';

import React, { useState } from 'react';
import { Send, RotateCcw, Bookmark } from 'lucide-react';
import type { UserSetup, ConversationTurn } from '../lib/types';

interface ConversationInterfaceProps {
  userSetup: UserSetup;
  onReset?: () => void;
}

// Sample conversation data to match the design
const SAMPLE_CONVERSATION: ConversationTurn[] = [
  {
    id: '1',
    role: 'assistant',
    content: '¡Hola! ¿Sobre qué te gustaría hablar hoy?',
    timestamp: new Date(),
    transcribed: false,
  },
  {
    id: '2', 
    role: 'user',
    content: 'Hola, me llamo Justin y soy estudiante que estando español en universidad',
    timestamp: new Date(),
    transcribed: true,
  },
  {
    id: '3',
    role: 'assistant', 
    content: '¡Hola Justin! ¡Qué bien que estás estudiando español! ¿Qué materia de español estudias?',
    timestamp: new Date(),
    transcribed: false,
  },
  {
    id: '4',
    role: 'user',
    content: 'Estoy estudiando culturas y leer en español',
    timestamp: new Date(),
    transcribed: true,
  },
  {
    id: '5',
    role: 'assistant',
    content: '¡Interesante! ¿Qué tipo de textos en español estás leyendo ahora mismo?',
    timestamp: new Date(), 
    transcribed: false,
  },
];

const LANGUAGE_INFO = {
  es: { name: 'Español', flag: '🇪🇸', code: 'es-ES' },
  fr: { name: 'Français', flag: '🇫🇷', code: 'fr-FR' },
  de: { name: 'Deutsch', flag: '🇩🇪', code: 'de-DE' },
  it: { name: 'Italiano', flag: '🇮🇹', code: 'it-IT' },
};

export function ConversationInterface({ userSetup, onReset }: ConversationInterfaceProps) {
  const [message, setMessage] = useState('');
  const [conversations, setConversations] = useState<ConversationTurn[]>(SAMPLE_CONVERSATION);
  const currentLanguage = LANGUAGE_INFO[userSetup.language];

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage: ConversationTurn = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date(),
      transcribed: true,
    };

    setConversations([...conversations, newMessage]);
    setMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to start over? This will clear your current session and return to the welcome page.')) {
      onReset?.();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top Navigation */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left side - Language info */}
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{currentLanguage.flag}</span>
            <div>
              <div className="font-semibold text-gray-800">{currentLanguage.name}</div>
              <div className="text-sm text-gray-500">{currentLanguage.code}</div>
            </div>
          </div>

          {/* Center - User info */}
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-xs">👤</span>
            </div>
            <span className="text-sm text-gray-600">{userSetup.name}</span>
          </div>

          {/* Right side - Controls */}
          <div className="flex items-center space-x-2">
            <select className="text-sm border border-gray-300 rounded px-2 py-1">
              <option>Normal</option>
              <option>Slow</option>
              <option>Fast</option>
            </select>
            
            <select className="text-sm border border-gray-300 rounded px-2 py-1">
              <option>{userSetup.name} (Enhanced)</option>
              <option>{userSetup.name} (Basic)</option>
            </select>

            <button 
              className="p-2 hover:bg-gray-100 rounded transition-colors duration-200"
              title="Bookmark conversation"
            >
              <Bookmark className="w-4 h-4 text-gray-600" />
            </button>
            
            <button 
              onClick={handleReset}
              className="p-2 hover:bg-red-50 hover:text-red-600 rounded transition-colors duration-200"
              title="Reset and start over"
            >
              <RotateCcw className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {conversations.map((turn) => (
          <div
            key={turn.id}
            className={`flex ${turn.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`
                max-w-xs lg:max-w-md px-5 py-4 rounded-2xl shadow-sm
                ${turn.role === 'user' 
                  ? 'bg-gray-600 hover:bg-gray-700 text-white ml-auto' 
                  : 'bg-white text-gray-800 border border-gray-100 hover:shadow-md'
                }
                transition-all duration-200
              `}
            >
              <p className="text-base leading-relaxed">{turn.content}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          {/* Info/Settings button */}
          <button className="p-3 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all duration-200">
            <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-xs font-semibold">ℹ</span>
            </div>
          </button>

          {/* Input field */}
          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type here or use the mic..."
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 hover:border-gray-300 transition-all duration-300 outline-none text-lg placeholder:text-gray-400 shadow-sm"
            />
          </div>

          {/* Send button */}
          <button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className="p-3 rounded-full transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
              message.trim() 
                ? 'bg-purple-500 hover:bg-purple-600 text-white' 
                : 'bg-gray-200 text-gray-400'
            }`}>
              <Send className="w-5 h-5" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}