import { Router } from 'express';
import { universityController } from '../controllers/university.controller';

const router = Router();

router.get('/', universityController.getAll);
router.get('/book/:bookId', universityController.getUniversitiesByBook);
router.get('/:id', universityController.getById);
router.post('/', universityController.create);
router.post('/:universityId/courses', universityController.addCourse);

export default router;
