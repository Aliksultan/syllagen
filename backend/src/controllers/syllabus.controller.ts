import { Request, Response } from 'express';
import Syllabus from '../models/Syllabus';

export const syllabusController = {
  async getAll(req: Request, res: Response) {
    try {
      const syllabuses = await Syllabus.find().sort({ name: 1 });
      res.json(syllabuses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  async getById(req: Request, res: Response) {
    try {
      const syllabus = await Syllabus.findById(req.params.id);
      if (!syllabus) {
        return res.status(404).json({ error: 'Syllabus not found' });
      }
      res.json(syllabus);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },

  async create(req: Request, res: Response) {
    try {
      const syllabus = new Syllabus(req.body);
      await syllabus.save();
      res.status(201).json(syllabus);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const syllabus = await Syllabus.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!syllabus) {
        return res.status(404).json({ error: 'Syllabus not found' });
      }
      res.json(syllabus);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  },

  async delete(req: Request, res: Response) {
    try {
      const syllabus = await Syllabus.findByIdAndDelete(req.params.id);
      if (!syllabus) {
        return res.status(404).json({ error: 'Syllabus not found' });
      }
      res.json({ message: 'Syllabus deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
};

