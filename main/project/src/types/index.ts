export interface User {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin' | 'legal_expert';
  createdAt: string;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  category?: string;
  copied?: boolean;
}

export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
  category: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface LegalCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}