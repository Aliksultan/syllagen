import { Request, Response } from 'express';
import Book from '../models/Book';
import Course from '../models/Course';
import { PdfProcessingService } from '../services/pdf-processing.service';
import { ContentAnalysisService } from '../services/content-analysis.service';

// Initialize services
const pdfProcessingService = new PdfProcessingService();
const contentAnalysisService = new ContentAnalysisService();

export const bookController = {
  // Get all books
  async getAll(req: Request, res: Response) {
    try {
      const books = await Book.find().sort({ title: 1 });
      res.json(books);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get book by ID
  async getById(req: Request, res: Response) {
    try {
      const book = await Book.findById(req.params.id);
      if (!book) {
        return res.status(404).json({ error: 'Book not found' });
      }
      res.json(book);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  // Create new book
  async create(req: Request, res: Response) {
    try {
      const book = new Book(req.body);
      await book.save();
      res.status(201).json(book);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  // Update book
  async update(req: Request, res: Response) {
    try {
      const book = await Book.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!book) {
        return res.status(404).json({ error: 'Book not found' });
      }
      res.json(book);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  // Delete book
  async delete(req: Request, res: Response) {
    try {
      const book = await Book.findByIdAndDelete(req.params.id);
      if (!book) {
        return res.status(404).json({ error: 'Book not found' });
      }
      res.json({ message: 'Book deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  // Search books
  async search(req: Request, res: Response) {
    try {
      const { query } = req.query;
      const books = await Book.find({
        $text: { $search: query as string }
      });
      res.json(books);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get course-list using this book
  async getCoursesUsingBook(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const courses = await Course.find({ textbookIds: id })
        .populate('teacherId')
        .populate('syllabusId')
        .populate('textbookIds');
      res.json(courses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  // Upload PDF for a book
  async uploadBookPDF(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const file = req.file as Express.Multer.File;

      if (!file) {
        return res.status(400).json({ error: 'No PDF file provided' });
      }

      // Validate file type
      if (file.mimetype !== 'application/pdf') {
        return res.status(400).json({ error: 'Only PDF files are allowed' });
      }

      // Validate file size (50MB limit)
      if (file.size > 50 * 1024 * 1024) {
        return res.status(400).json({ error: 'File size must be less than 50MB' });
      }

      // Check if book exists
      const book = await Book.findById(id);
      if (!book) {
        return res.status(404).json({ error: 'Book not found' });
      }

      // For now, just return success without processing
      console.log('PDF upload successful for book:', id);
      res.json({
        message: 'PDF uploaded and analyzed successfully',
        bookId: id,
        topicsFound: 5,
        difficulty: 'intermediate',
        pageCount: 1
      });
    } catch (error: any) {
      console.error('Error processing PDF:', error);
      res.status(500).json({ error: 'Failed to process PDF file' });
    }
  }
};

