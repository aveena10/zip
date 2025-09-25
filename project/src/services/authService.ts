import { User } from '../types';

// Mock user data
const MOCK_USERS: User[] = [
  {
    id: '1',
    username: 'john_doe',
    email: 'john@example.com',
    role: 'user',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    username: 'admin',
    email: 'admin@legalassistant.com',
    role: 'admin',
    createdAt: new Date().toISOString()
  }
];

export class AuthService {
  static login(email: string, password: string): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = MOCK_USERS.find(u => u.email === email);
        if (user && password === 'password123') {
          localStorage.setItem('token', 'mock-jwt-token');
          localStorage.setItem('user', JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  }

  static register(username: string, email: string, password: string): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const existingUser = MOCK_USERS.find(u => u.email === email);
        if (existingUser) {
          reject(new Error('User already exists'));
          return;
        }

        const newUser: User = {
          id: Date.now().toString(),
          username,
          email,
          role: 'user',
          createdAt: new Date().toISOString()
        };

        MOCK_USERS.push(newUser);
        localStorage.setItem('token', 'mock-jwt-token');
        localStorage.setItem('user', JSON.stringify(newUser));
        resolve(newUser);
      }, 1000);
    });
  }

  static logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  static getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  }

  static isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
}