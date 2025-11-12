import { Router, Request } from 'express';
const multer = require('multer');
import { bookController } from '../controllers/book.controller';

// Configure multer for PDF uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
  fileFilter: (req: any, file: any, cb: any) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  }
});

const router = Router();

router.get('/', bookController.getAll);
router.get('/search', bookController.search);
router.get('/:id', bookController.getById);
router.get('/:id/courses', bookController.getCoursesUsingBook);
router.post('/', bookController.create);
router.post('/:id/upload-pdf', upload.single('pdf'), bookController.uploadBookPDF);
router.put('/:id', bookController.update);
router.delete('/:id', bookController.delete);

export default router;

