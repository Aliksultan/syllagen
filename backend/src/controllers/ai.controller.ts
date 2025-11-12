import { Request, Response } from 'express';
import geminiService from '../services/gemini.service';
import Book from '../models/Book';
import Syllabus from '../models/Syllabus';
import Teacher from '../models/Teacher';

export const aiController = {
  /**
   * AI-powered course creation
   * POST /api/ai/create-course
   * Body: { courseName: string }
   */
  async createCourse(req: Request, res: Response) {
    try {
      const { courseName } = req.body;
      
      if (!courseName) {
        return res.status(400).json({ error: 'Course name is required' });
      }

      // Generate course details using Gemini
      const aiResponse = await geminiService.generateCourseDetails(courseName);
      
      // Find matching teacher by expertise
      const teachers = await Teacher.find();
      const suggestedTeacher = teachers.find(t => 
        t.expertise.some(exp => 
          courseName.toLowerCase().includes(exp.toLowerCase())
        )
      ) || teachers[0];

      // Find matching books from library
      const allBooks = await Book.find({ isAvailable: true });
      const matchingBooks = allBooks.filter(book => {
        const bookText = `${book.title} ${book.author} ${book.topics.join(' ')}`.toLowerCase();
        const keywords = courseName.toLowerCase().split(' ').filter((w: string) => w.length > 3);
        return keywords.some((keyword: string) => bookText.includes(keyword));
      }).slice(0, 4);

      res.json({
        ...aiResponse,
        suggestedTeacher: suggestedTeacher,
        recommendedBooks: matchingBooks,
        courseName
      });
    } catch (error: any) {
      console.error('AI course creation error:', error);
      res.status(500).json({ error: error.message || 'AI generation failed' });
    }
  },

  /**
   * Generate syllabus from book
   * POST /api/ai/generate-syllabus
   * Body: { bookId: string, config: object }
   */
  async generateSyllabus(req: Request, res: Response) {
    try {
      const { bookId, config } = req.body;
      
      const book = await Book.findById(bookId);
      if (!book) {
        return res.status(404).json({ error: 'Book not found' });
      }

      const aiResponse = await geminiService.generateSyllabusFromBook(
        book.title,
        book.author,
        config || {}
      );

      res.json({
        ...aiResponse,
        bookId: book._id,
        bookTitle: book.title
      });
    } catch (error: any) {
      console.error('Syllabus generation error:', error);
      res.status(500).json({ error: error.message || 'AI generation failed' });
    }
  },

  /**
   * Analyze syllabus-book correlation
   * POST /api/ai/correlate
   * Body: { syllabusId: string, bookId: string }
   */
  async analyzeCorrelation(req: Request, res: Response) {
    try {
      const { syllabusId, bookId } = req.body;
      
      const syllabus = await Syllabus.findById(syllabusId);
      const book = await Book.findById(bookId);
      
      if (!syllabus || !book) {
        return res.status(404).json({ error: 'Syllabus or Book not found' });
      }

      const analysis = await geminiService.analyzeCorrelation(
        syllabus.topics,
        book.title,
        book.author
      );

      res.json({
        ...analysis,
        syllabusName: syllabus.name,
        bookTitle: book.title
      });
    } catch (error: any) {
      console.error('Correlation analysis error:', error);
      res.status(500).json({ error: error.message || 'Analysis failed' });
    }
  },

  /**
   * Recommend books for uncovered topics
   * POST /api/ai/recommend-books
   * Body: { uncoveredTopics: string[] }
   */
  async recommendBooks(req: Request, res: Response) {
    try {
      const { uncoveredTopics } = req.body;
      
      if (!uncoveredTopics || !Array.isArray(uncoveredTopics)) {
        return res.status(400).json({ error: 'uncoveredTopics array is required' });
      }

      const recommendations = await geminiService.recommendBooksForTopics(uncoveredTopics);
      
      // Check which recommended books are already in library
      const allBooks = await Book.find({ isAvailable: true });
      const enhancedRecommendations = recommendations.map((rec: any) => {
        const existingBook = allBooks.find(b => 
          b.title.toLowerCase().includes(rec.title.toLowerCase()) ||
          rec.title.toLowerCase().includes(b.title.toLowerCase())
        );
        
        return {
          ...rec,
          inLibrary: !!existingBook,
          libraryBookId: existingBook?._id
        };
      });

      res.json(enhancedRecommendations);
    } catch (error: any) {
      console.error('Book recommendation error:', error);
      res.status(500).json({ error: error.message || 'Recommendation failed' });
    }
  }
};

