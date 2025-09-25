import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Message } from '../../types';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-3xl ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
        <div
          className={`px-4 py-3 rounded-2xl ${
            message.sender === 'user'
              ? 'bg-slate-800 text-white'
              : 'bg-white border border-slate-200 text-slate-800'
          } shadow-sm`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
          
          {message.sender === 'assistant' && (
            <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
              <span className="text-xs text-slate-500">
                AI Legal Assistant • {formatTime(message.timestamp)}
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center space-x-1 text-xs text-slate-500 hover:text-slate-700 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          )}
          
          {message.sender === 'user' && (
            <div className="text-xs text-slate-300 mt-2">
              {formatTime(message.timestamp)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};