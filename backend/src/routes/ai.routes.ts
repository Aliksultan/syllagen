import { Router } from 'express';
import { aiController } from '../controllers/ai.controller';

const router = Router();

router.post('/create-course', aiController.createCourse);
router.post('/generate-syllabus', aiController.generateSyllabus);
router.post('/correlate', aiController.analyzeCorrelation);
router.post('/recommend-books', aiController.recommendBooks);

export default router;

