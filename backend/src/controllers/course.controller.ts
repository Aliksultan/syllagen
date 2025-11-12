import { Request, Response } from 'express';
import Course from '../models/Course';

export const courseController = {
  // Get all courses with populated references
  async getAll(req: Request, res: Response) {
    try {
      const courses = await Course.find()
        .populate('teacherId')
        .populate('syllabusId')
        .populate('textbookIds')
        .sort({ code: 1 });
      res.json(courses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get course by ID
  async getById(req: Request, res: Response) {
    try {
      const course = await Course.findById(req.params.id)
        .populate('teacherId')
        .populate('syllabusId')
        .populate('textbookIds');
      
      if (!course) {
        return res.status(404).json({ error: 'Course not found' });
      }
      res.json(course);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  // Create new course
  async create(req: Request, res: Response) {
    try {
      const course = new Course(req.body);
      await course.save();
      
      const populated = await Course.findById(course._id)
        .populate('teacherId')
        .populate('syllabusId')
        .populate('textbookIds');
      
      res.status(201).json(populated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  // Update course
  async update(req: Request, res: Response) {
    try {
      const course = await Course.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      ).populate('teacherId')
       .populate('syllabusId')
       .populate('textbookIds');
      
      if (!course) {
        return res.status(404).json({ error: 'Course not found' });
      }
      res.json(course);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  // Delete course
  async delete(req: Request, res: Response) {
    try {
      const course = await Course.findByIdAndDelete(req.params.id);
      if (!course) {
        return res.status(404).json({ error: 'Course not found' });
      }
      res.json({ message: 'Course deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
};

