import { Injectable } from '@angular/core';
import { GoogleGenAI } from '@google/genai';
import { Tool } from '../data';

@Injectable({
  providedIn: 'root'
})
export class AiService {
  private ai: GoogleGenAI | null = null;

  constructor() {
    // Lazy initialization to prevent crashes if environment is missing in production
    this.initAi();
  }

  private initAi() {
    try {
      // Safe check for process.env
      if (typeof process !== 'undefined' && process.env && process.env['API_KEY']) {
        this.ai = new GoogleGenAI({ apiKey: process.env['API_KEY'] });
      } else {
        console.warn('GoogleGenAI: API Key not found in process.env');
      }
    } catch (e) {
      console.error('GoogleGenAI initialization failed', e);
    }
  }

  // Only the advisor functionality remains for the EMI calculator
  async askAdvisor(query: string, contextData: string): Promise<string> {
    if (!this.ai) {
        this.initAi(); // Try again just in case
        if (!this.ai) return 'AI Service not configured (Missing API Key).';
    }

    const prompt = `
      You are a helpful financial and utility advisor.
      User Query: "${query}"
      Context/Calculator Results: "${contextData}"

      Provide a short, helpful, and friendly piece of advice based on the data. Keep it under 100 words.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return response.text || 'No advice available.';
    } catch (error) {
      console.error('AI Request failed', error);
      return 'Could not generate advice at this time.';
    }
  }

  // SEO Generator
  async generateSeoStrategy(tool: Tool): Promise<string> {
    if (!this.ai) {
        this.initAi();
        if (!this.ai) return '<p class="text-red-500">AI Service unavailable. Please check API Key configuration.</p>';
    }

    const prompt = `
      Create a comprehensive, HTML-formatted SEO Content Strategy for a tool named "${tool.name}".
      
      Tool Description: ${tool.description}
      Category: ${tool.category}

      The output must be valid HTML (no markdown backticks).
      Include these sections using <h3> for headers:
      1. Target Audience
      2. Primary & Secondary Keywords
      3. Content Outline (Briefly describe 3 blog post ideas)
      4. Technical SEO Checklist (Title, Meta Description, URL structure)
      
      Make it professional and actionable.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return response.text || 'Generation failed.';
    } catch (error) {
       console.error('SEO Gen failed', error);
       return 'Could not generate content. Please try again.';
    }
  }
}