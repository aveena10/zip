import React, { useState, useEffect } from 'react';
import { Sidebar } from '../sidebar/Sidebar';
import { ChatWindow } from '../chat/ChatWindow';
import { ChatSession, User } from '../../types';
import { ChatService } from '../../services/chatService';

interface MainLayoutProps {
  user: User;
  onLogout: () => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ user, onLogout }) => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);

  useEffect(() => {
    const userSessions = ChatService.getSessions(user.id);
    setSessions(userSessions);
  }, [user.id]);

  const handleNewChat = () => {
    const newSession = ChatService.createSession(
      user.id,
      `New Conversation ${new Date().toLocaleDateString()}`,
      'general'
    );
    setCurrentSession(newSession);
  };

  const handleSelectSession = (session: ChatSession) => {
    setCurrentSession(session);
  };

  const handleUpdateSession = (updatedSession: ChatSession) => {
    // Save session to storage
    ChatService.saveSession(updatedSession);
    
    // Update current session
    setCurrentSession(updatedSession);
    
    // Update sessions list
    setSessions(prevSessions => {
      const existingIndex = prevSessions.findIndex(s => s.id === updatedSession.id);
      if (existingIndex >= 0) {
        const newSessions = [...prevSessions];
        newSessions[existingIndex] = updatedSession;
        return newSessions;
      } else {
        return [updatedSession, ...prevSessions];
      }
    });
  };

  const handleDeleteSession = (sessionId: string) => {
    if (window.confirm('Are you sure you want to delete this conversation?')) {
      ChatService.deleteSession(sessionId, user.id);
      setSessions(prevSessions => prevSessions.filter(s => s.id !== sessionId));
      
      if (currentSession?.id === sessionId) {
        setCurrentSession(null);
      }
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        user={user}
        sessions={sessions}
        currentSessionId={currentSession?.id || null}
        onNewChat={handleNewChat}
        onSelectSession={handleSelectSession}
        onDeleteSession={handleDeleteSession}
        onLogout={onLogout}
      />
      <ChatWindow
        session={currentSession}
        onUpdateSession={handleUpdateSession}
      />
    </div>
  );
};