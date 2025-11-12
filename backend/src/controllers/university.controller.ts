import { Request, Response } from 'express';
import University from '../models/University';

export const universityController = {
  // Get all universities
  async getAll(req: Request, res: Response) {
    try {
      const universities = await University.find().sort({ worldRanking: 1 });
      res.json(universities);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get universities by book
  async getUniversitiesByBook(req: Request, res: Response) {
    try {
      const { bookId } = req.params;
      const universities = await University.find({
        'courses.textbooks': bookId
      }).sort({ worldRanking: 1 });

      // Add course-list details for each university
      const result = universities.map(uni => ({
        ...uni.toObject(),
        coursesUsingBook: uni.courses.filter(course =>
          course.textbooks.includes(bookId)
        )
      }));

      res.json(result);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get university by ID
  async getById(req: Request, res: Response) {
    try {
      const university = await University.findById(req.params.id);
      if (!university) {
        return res.status(404).json({ error: 'University not found' });
      }
      res.json(university);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  // Create new university
  async create(req: Request, res: Response) {
    try {
      const university = new University(req.body);
      await university.save();
      res.status(201).json(university);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  // Add course-list to university
  async addCourse(req: Request, res: Response) {
    try {
      const { universityId } = req.params;
      const courseData = req.body;

      const university = await University.findByIdAndUpdate(
        universityId,
        {
          $push: {
            courses: {
              ...courseData,
              lastUpdated: new Date()
            }
          }
        },
        { new: true }
      );

      if (!university) {
        return res.status(404).json({ error: 'University not found' });
      }

      res.json(university);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
};
