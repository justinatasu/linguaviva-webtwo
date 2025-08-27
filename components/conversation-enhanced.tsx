'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, ArrowLeft, Settings, Copy, ThumbsUp, ThumbsDown, Volume2, RotateCcw } from 'lucide-react';
import type { UserSetup, ConversationTurn } from '../lib/types';

interface ConversationEnhancedProps {
  userSetup: UserSetup;
  sessionId?: string | null;
  onBack: () => void;
  onReset?: () => void;
}

// Sample conversation data with enhanced structure
const SAMPLE_CONVERSATION: ConversationTurn[] = [
  {
    id: '1',
    role: 'assistant',
    content: '¡Hola! ¿Sobre qué te gustaría hablar hoy?',
    timestamp: new Date(Date.now() - 1000 * 60 * 10),
    transcribed: false,
  },
  {
    id: '2',
    role: 'user', 
    content: 'Hola, me llamo Justin y soy estudiante que estando español en universidad',
    timestamp: new Date(Date.now() - 1000 * 60 * 9),
    transcribed: true,
  },
  {
    id: '3',
    role: 'assistant',
    content: '¡Hola Justin! ¡Qué bien que estás estudiando español! ¿Qué materia de español estudias?',
    timestamp: new Date(Date.now() - 1000 * 60 * 8),
    transcribed: false,
  },
  {
    id: '4',
    role: 'user',
    content: 'Estoy estudiando culturas y leer en español',
    timestamp: new Date(Date.now() - 1000 * 60 * 7),
    transcribed: true,
  },
];

const LANGUAGE_INFO = {
  es: { name: 'Español', flag: '🇪🇸', code: 'es-ES' },
  fr: { name: 'Français', flag: '🇫🇷', code: 'fr-FR' },
  de: { name: 'Deutsch', flag: '🇩🇪', code: 'de-DE' },
  it: { name: 'Italiano', flag: '🇮🇹', code: 'it-IT' },
};

const TypingIndicator = () => (
  <div className="flex items-center space-x-4 mb-4">
    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-lg shadow-lg">
      🤖
    </div>
    <div className="bg-white/80 backdrop-blur-sm px-6 py-4 rounded-2xl shadow-lg">
      <div className="flex space-x-2">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  </div>
);

const WaveformAnimation = () => (
  <div className="flex items-center space-x-1">
    {[...Array(8)].map((_, i) => (
      <div
        key={i}
        className="w-1 bg-white rounded-full animate-pulse"
        style={{
          height: `${Math.random() * 20 + 10}px`,
          animationDelay: `${i * 0.1}s`,
          animationDuration: '0.5s'
        }}
      />
    ))}
  </div>
);

export function ConversationEnhanced({ userSetup, onBack, onReset }: ConversationEnhancedProps) {
  const [message, setMessage] = useState('');
  const [conversations, setConversations] = useState<ConversationTurn[]>(SAMPLE_CONVERSATION);
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentLanguage = LANGUAGE_INFO[userSetup.language];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversations, isTyping]);

  const handleSendMessage = async () => {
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
    
    // Simulate AI response
    setIsTyping(true);
    setTimeout(() => {
      const aiResponse: ConversationTurn = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '¡Excelente! Me gusta mucho esa respuesta. ¿Podrías contarme más sobre eso?',
        timestamp: new Date(),
        transcribed: false,
      };
      setConversations(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // TODO: Implement actual voice recording
  };

  const handleActionClick = (action: string, messageId: string) => {
    console.log(`Action: ${action} for message: ${messageId}`);
    // TODO: Implement actual actions
  };

  const formatTimestamp = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-purple-200 via-pink-100 to-purple-300">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-purple-200/50 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-purple-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{currentLanguage.flag}</span>
              <div>
                <h2 className="font-bold text-gray-800">Chat Assistant</h2>
                <p className="text-sm text-gray-600">{currentLanguage.name}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button 
              onClick={onReset}
              className="p-2 hover:bg-red-50 hover:text-red-600 rounded-full transition-colors"
              title="Reset and start over"
            >
              <RotateCcw className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-purple-100 rounded-full transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Date Separator */}
      <div className="flex justify-center py-4">
        <div className="bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
          <span className="text-sm text-gray-600 font-medium">Today</span>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-6 pb-4">
        <div className="space-y-4">
          {conversations.map((turn) => (
            <div key={turn.id} className={`flex ${turn.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {turn.role === 'assistant' && (
                <div className="flex items-end space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-lg shadow-lg flex-shrink-0">
                    🤖
                  </div>
                  <div className="space-y-2">
                    <div className="bg-white/80 backdrop-blur-sm px-5 py-4 rounded-2xl rounded-bl-md shadow-lg max-w-xs lg:max-w-md">
                      <p className="text-gray-800 leading-relaxed">{turn.content}</p>
                      <div className="text-xs text-gray-500 mt-2">{formatTimestamp(turn.timestamp)}</div>
                    </div>
                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2 ml-2">
                      <button 
                        onClick={() => handleActionClick('copy', turn.id)}
                        className="p-2 hover:bg-white/60 rounded-full transition-colors"
                        title="Copy text"
                      >
                        <Copy className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleActionClick('like', turn.id)}
                        className="p-2 hover:bg-white/60 rounded-full transition-colors"
                        title="Thumbs up"
                      >
                        <ThumbsUp className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleActionClick('dislike', turn.id)}
                        className="p-2 hover:bg-white/60 rounded-full transition-colors"
                        title="Thumbs down"
                      >
                        <ThumbsDown className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleActionClick('audio', turn.id)}
                        className="p-2 hover:bg-white/60 rounded-full transition-colors"
                        title="Play audio"
                      >
                        <Volume2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button 
                        onClick={() => handleActionClick('regenerate', turn.id)}
                        className="p-2 hover:bg-white/60 rounded-full transition-colors"
                        title="Regenerate"
                      >
                        <RotateCcw className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {turn.role === 'user' && (
                <div className="flex items-end space-x-3">
                  <div className="space-y-2">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-4 rounded-2xl rounded-br-md shadow-lg max-w-xs lg:max-w-md">
                      <p className="leading-relaxed">{turn.content}</p>
                      <div className="text-xs text-purple-100 mt-2">{formatTimestamp(turn.timestamp)}</div>
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-lg shadow-lg flex-shrink-0">
                    👤
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && <TypingIndicator />}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white/80 backdrop-blur-sm border-t border-purple-200/50 p-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="w-full pl-6 pr-16 py-4 bg-white/70 border-2 border-purple-200/50 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 hover:border-purple-300 transition-all duration-300 outline-none text-lg placeholder:text-gray-400"
            />
            <button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-gray-800 hover:bg-gray-900 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-full transition-all duration-200 hover:scale-105"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>

          {/* Mic Button */}
          <button
            onClick={toggleRecording}
            className={`p-4 rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg ${
              isRecording
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white'
            }`}
          >
            {isRecording ? <WaveformAnimation /> : <Mic className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </div>
  );
}