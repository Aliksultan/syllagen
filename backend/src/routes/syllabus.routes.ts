import { Router } from 'express';
import { syllabusController } from '../controllers/syllabus.controller';

const router = Router();

router.get('/', syllabusController.getAll);
router.get('/:id', syllabusController.getById);
router.post('/', syllabusController.create);
router.put('/:id', syllabusController.update);
router.delete('/:id', syllabusController.delete);

export default router;

