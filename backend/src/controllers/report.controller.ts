import { Request, Response } from 'express';
import correlationService from '../services/correlation.service';
import exportService from '../services/export.service';

export const reportController = {
  /**
   * Export availability report as Excel
   */
  async exportAvailabilityExcel(req: Request, res: Response) {
    try {
      const data = await correlationService.calculateBookAvailability();
      const filename = `book_availability_report_${new Date().toISOString().split('T')[0]}.xlsx`;
      await exportService.exportToExcel(data, filename, res);
    } catch (error: any) {
      console.error('Export error:', error);
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Export availability report as PDF
   */
  async exportAvailabilityPDF(req: Request, res: Response) {
    try {
      const data = await correlationService.calculateBookAvailability();
      const title = 'Book Availability Report - Astana IT University';
      await exportService.exportToPDF(data, title, res);
    } catch (error: any) {
      console.error('Export error:', error);
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Export missing books as Excel
   */
  async exportMissingBooksExcel(req: Request, res: Response) {
    try {
      const data = await correlationService.identifyMissingBooks();
      const filename = `missing_books_report_${new Date().toISOString().split('T')[0]}.xlsx`;
      await exportService.exportMissingBooksToExcel(data, filename, res);
    } catch (error: any) {
      console.error('Export error:', error);
      res.status(500).json({ error: error.message });
    }
  },

  /**
   * Get dashboard statistics
   */
  async getDashboardStats(req: Request, res: Response) {
    try {
      const availability = await correlationService.calculateBookAvailability();
      
      const totalCourses = availability.length;
      const compliantCourses = availability.filter(c => c.meetsStandard).length;
      const coursesWithBooks = availability.filter(c => c.hasBooks).length;
      const avgCoverage = Math.round(
        availability.reduce((sum, c) => sum + c.coverageRate, 0) / totalCourses
      );
      
      res.json({
        totalCourses,
        compliantCourses,
        complianceRate: Math.round((compliantCourses / totalCourses) * 100),
        coursesWithBooks,
        coursesWithoutBooks: totalCourses - coursesWithBooks,
        avgCoverage,
        belowStandard: totalCourses - compliantCourses
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
};

