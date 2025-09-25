import { GoogleGenerativeAI } from '@google/generative-ai';
import { Message } from '../types';

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

if (!API_KEY) {
  throw new Error('VITE_GOOGLE_API_KEY is not defined. Please add it to your .env file.');
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export class AIService {
  static async generateResponse(message: string, category?: string): Promise<string> {
    try {
      const messageLower = message.toLowerCase();

      // Determine category based on keywords if not provided
      let detectedCategory = category || 'general';

      if (messageLower.includes('contract') || messageLower.includes('agreement') || messageLower.includes('terms')) {
        detectedCategory = 'contract';
      } else if (messageLower.includes('rent') || messageLower.includes('landlord') || messageLower.includes('tenant') || messageLower.includes('lease')) {
        detectedCategory = 'tenant';
      } else if (messageLower.includes('employment') || messageLower.includes('job') || messageLower.includes('workplace') || messageLower.includes('wage')) {
        detectedCategory = 'employment';
      } else if (messageLower.includes('business') || messageLower.includes('company') || messageLower.includes('llc') || messageLower.includes('corporation')) {
        detectedCategory = 'business';
      } else if (messageLower.includes('divorce') || messageLower.includes('custody') || messageLower.includes('family') || messageLower.includes('child support')) {
        detectedCategory = 'family';
      } else if (messageLower.includes('criminal') || messageLower.includes('arrest') || messageLower.includes('charges') || messageLower.includes('court')) {
        detectedCategory = 'criminal';
      }

      const prompt = `You are a helpful legal information assistant. Based on the topic '${detectedCategory}', respond to the following question: "${message}". Provide general legal information only. Always end your response with: "This is not legal advice; consult a qualified attorney for your specific situation."`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return text;
    } catch (error) {
      console.error('Error generating AI response:', error);
      return 'Sorry, I encountered an error while generating a response. Please try again later. This is not legal advice; consult a qualified attorney for your specific situation.';
    }
  }

  static getTopics(): string[] {
    return [
      'Contract Law',
      'Tenant Rights',
      'Employment Law',
      'Business Law',
      'Family Law',
      'Criminal Law',
      'Personal Injury',
      'Estate Planning',
      'Immigration Law',
      'Intellectual Property'
    ];
  }
}
