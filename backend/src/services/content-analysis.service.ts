import { GoogleGenerativeAI } from '@google/generative-ai';

export class ContentAnalysisService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY || '';
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash-001' });
  }

  async extractTopics(text: string): Promise<string[]> {
    const prompt = `
Analyze this educational text and extract the main computer science topics/concepts covered:

Text: ${text.substring(0, 2000)}...

Return a JSON array of topic names. Focus on:
- Data structures and algorithms
- Programming concepts
- System design
- Software engineering principles

Example: ["Data Structures", "Algorithms", "Object-Oriented Programming"]

Response format: ["topic1", "topic2", "topic3"]
`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const topics = JSON.parse(jsonMatch[0]);
        return Array.isArray(topics) ? topics : [];
      }
      return [];
    } catch (error) {
      console.error('Error extracting topics:', error);
      return [];
    }
  }

  async assessDifficulty(text: string): Promise<'basic' | 'intermediate' | 'advanced'> {
    const prompt = `
Analyze this educational text and determine the difficulty level:

Text: ${text.substring(0, 1500)}...

Classify as:
- "basic": Introductory concepts, fundamental knowledge
- "intermediate": Requires some prior knowledge, more complex concepts
- "advanced": Graduate-level, specialized knowledge, complex algorithms

Return only one word: basic, intermediate, or advanced
`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      const difficulty = text.toLowerCase().trim();

      if (['basic', 'intermediate', 'advanced'].includes(difficulty)) {
        return difficulty as 'basic' | 'intermediate' | 'advanced';
      }
      return 'intermediate';
    } catch (error) {
      console.error('Error assessing difficulty:', error);
      return 'intermediate';
    }
  }
}
