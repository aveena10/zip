import React from 'react';
import { Plus, MessageCircle, History, Settings, LogOut, User, Scale } from 'lucide-react';
import { ChatSession, User as UserType } from '../../types';

interface SidebarProps {
  user: UserType;
  sessions: ChatSession[];
  currentSessionId: string | null;
  onNewChat: () => void;
  onSelectSession: (session: ChatSession) => void;
  onDeleteSession: (sessionId: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  user,
  sessions,
  currentSessionId,
  onNewChat,
  onSelectSession,
  onDeleteSession,
  onLogout
}) => {
  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const groupedSessions = sessions.reduce((groups, session) => {
    const date = formatDate(session.createdAt);
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(session);
    return groups;
  }, {} as Record<string, ChatSession[]>);

  return (
    <div className="w-80 bg-slate-50 border-r border-slate-200 flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
            <Scale className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Legal Assistant</h2>
            <p className="text-sm text-slate-600">AI-Powered Legal Guidance</p>
          </div>
        </div>
        
        <button
          onClick={onNewChat}
          className="w-full flex items-center space-x-3 px-4 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>New Conversation</span>
        </button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <div className="flex items-center space-x-2 mb-4">
            <History className="h-5 w-5 text-slate-600" />
            <h3 className="text-sm font-medium text-slate-600 uppercase tracking-wide">
              Chat History
            </h3>
          </div>

          {Object.keys(groupedSessions).length === 0 ? (
            <div className="text-center py-8">
              <MessageCircle className="h-12 w-12 text-slate-300 mx-auto mb-3" />
              <p className="text-sm text-slate-500">No conversations yet</p>
              <p className="text-xs text-slate-400 mt-1">Start a new chat to begin</p>
            </div>
          ) : (
            <div className="space-y-4">
              {Object.entries(groupedSessions).map(([date, sessions]) => (
                <div key={date}>
                  <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                    {date}
                  </h4>
                  <div className="space-y-1">
                    {sessions.map((session) => (
                      <div
                        key={session.id}
                        className={`group relative p-3 rounded-lg cursor-pointer transition-colors ${
                          currentSessionId === session.id
                            ? 'bg-slate-200 border border-slate-300'
                            : 'hover:bg-slate-100'
                        }`}
                        onClick={() => onSelectSession(session)}
                      >
                        <h5 className="text-sm font-medium text-slate-800 truncate mb-1">
                          {session.title}
                        </h5>
                        <p className="text-xs text-slate-500">
                          {session.messages.length} messages • {session.category}
                        </p>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteSession(session.id);
                          }}
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-600 transition-all text-xs"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* User Profile & Settings */}
      <div className="border-t border-slate-200 p-4 space-y-2">
        <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer">
          <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-slate-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-800 truncate">{user.username}</p>
            <p className="text-xs text-slate-500 capitalize">{user.role}</p>
          </div>
        </div>
        
        <button className="w-full flex items-center space-x-3 px-2 py-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors">
          <Settings className="h-4 w-4" />
          <span className="text-sm">Settings</span>
        </button>
        
        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-2 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="h-4 w-4" />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
};