import { Router } from 'express';
import { correlationController } from '../controllers/correlation.controller';

const router = Router();

router.get('/availability', correlationController.getBookAvailability);
router.get('/course/:courseId', correlationController.getCourseCorrelation);
router.get('/missing-books', correlationController.getMissingBooks);

export default router;

