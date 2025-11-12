import { Request, Response } from 'express';
import correlationService from '../services/correlation.service';

export const correlationController = {
  /**
   * Get book availability analysis for all course-list
   */
  async getBookAvailability(req: Request, res: Response) {
    try {
      const results = await correlationService.calculateBookAvailability();
      res.json(results);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Get detailed correlation for specific course-list
   */
  async getCourseCorrelation(req: Request, res: Response) {
    try {
      const { courseId } = req.params;
      const result = await correlationService.getCourseCorrelation(courseId);
      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Identify missing books
   */
  async getMissingBooks(req: Request, res: Response) {
    try {
      const missingBooks = await correlationService.identifyMissingBooks();
      res.json(missingBooks);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
};

