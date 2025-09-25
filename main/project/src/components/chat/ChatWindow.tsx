import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { TypingIndicator } from './TypingIndicator';
import { Message, ChatSession } from '../../types';
import { AIService } from '../../services/aiService';

interface ChatWindowProps {
  session: ChatSession | null;
  onUpdateSession: (session: ChatSession) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ session, onUpdateSession }) => {
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [session?.messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!session) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    const updatedSession = {
      ...session,
      messages: [...session.messages, userMessage],
      updatedAt: new Date().toISOString()
    };

    onUpdateSession(updatedSession);
    setIsTyping(true);

    try {
      const response = await AIService.generateResponse(text, session.category);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'assistant',
        timestamp: new Date().toISOString()
      };

      const finalSession = {
        ...updatedSession,
        messages: [...updatedSession.messages, assistantMessage],
        updatedAt: new Date().toISOString()
      };

      onUpdateSession(finalSession);
    } catch (error) {
      console.error('Error generating response:', error);
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I apologize, but I'm experiencing technical difficulties. Please try again in a moment.",
        sender: 'assistant',
        timestamp: new Date().toISOString()
      };

      const finalSession = {
        ...updatedSession,
        messages: [...updatedSession.messages, errorMessage],
        updatedAt: new Date().toISOString()
      };

      onUpdateSession(finalSession);
    } finally {
      setIsTyping(false);
    }
  };

  if (!session) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <div className="text-3xl">⚖️</div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Welcome to Legal Assistant</h2>
          <p className="text-slate-600 mb-6">
            Start a new conversation to get expert legal guidance powered by AI. 
            Ask questions about contracts, employment law, tenant rights, and more.
          </p>
          <div className="grid grid-cols-2 gap-3 text-sm text-slate-600">
            <div className="bg-white p-3 rounded-lg border">
              <div className="font-medium text-slate-800">📋 Contract Law</div>
              <div>Terms, agreements, disputes</div>
            </div>
            <div className="bg-white p-3 rounded-lg border">
              <div className="font-medium text-slate-800">🏠 Tenant Rights</div>
              <div>Rent, evictions, landlord issues</div>
            </div>
            <div className="bg-white p-3 rounded-lg border">
              <div className="font-medium text-slate-800">💼 Employment Law</div>
              <div>Workplace rights, wages, discrimination</div>
            </div>
            <div className="bg-white p-3 rounded-lg border">
              <div className="font-medium text-slate-800">🏢 Business Law</div>
              <div>LLC, corporations, contracts</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50">
      {/* Chat Header */}
      <div className="bg-white border-b border-slate-200 p-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
            <div className="text-lg">⚖️</div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-800">{session.title}</h3>
            <p className="text-sm text-slate-600 capitalize">{session.category} • {session.messages.length} messages</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {session.messages.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">⚖️</div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
              Let's discuss your legal question
            </h3>
            <p className="text-slate-600 max-w-md mx-auto">
              I'm here to help with legal guidance. Please remember that this is general information 
              and not a substitute for professional legal advice.
            </p>
          </div>
        ) : (
          session.messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))
        )}
        
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={isTyping}
        placeholder="Ask me any legal question..."
      />
    </div>
  );
};