/// <reference types="vite/client" />

declare module '@google/generative-ai' {
  export class GoogleGenerativeAI {
    constructor(apiKey: string);
    getGenerativeModel(options: { model: string }): GenerativeModel;
  }

  interface GenerativeModel {
    generateContent(prompt: string): Promise<GenerateContentResult>;
  }

  interface GenerateContentResult {
    response: {
      text(): Promise<string>;
    };
  }
}
