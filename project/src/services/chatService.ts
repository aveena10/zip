import { ChatSession, Message } from '../types';

export class ChatService {
  static getSessions(userId: string): ChatSession[] {
    const sessions = localStorage.getItem(`chat_sessions_${userId}`);
    if (sessions) {
      return JSON.parse(sessions);
    }
    return [];
  }

  static saveSession(session: ChatSession): void {
    const sessions = this.getSessions(session.userId);
    const existingIndex = sessions.findIndex(s => s.id === session.id);
    
    if (existingIndex >= 0) {
      sessions[existingIndex] = session;
    } else {
      sessions.unshift(session);
    }
    
    localStorage.setItem(`chat_sessions_${session.userId}`, JSON.stringify(sessions));
  }

  static createSession(userId: string, title: string, category: string = 'general'): ChatSession {
    return {
      id: Date.now().toString(),
      userId,
      title,
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      category
    };
  }

  static addMessage(sessionId: string, userId: string, message: Message): void {
    const sessions = this.getSessions(userId);
    const sessionIndex = sessions.findIndex(s => s.id === sessionId);
    
    if (sessionIndex >= 0) {
      sessions[sessionIndex].messages.push(message);
      sessions[sessionIndex].updatedAt = new Date().toISOString();
      localStorage.setItem(`chat_sessions_${userId}`, JSON.stringify(sessions));
    }
  }

  static deleteSession(sessionId: string, userId: string): void {
    const sessions = this.getSessions(userId);
    const filteredSessions = sessions.filter(s => s.id !== sessionId);
    localStorage.setItem(`chat_sessions_${userId}`, JSON.stringify(filteredSessions));
  }
}