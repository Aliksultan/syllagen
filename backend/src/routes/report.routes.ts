import { Router } from 'express';
import { reportController } from '../controllers/report.controller';

const router = Router();

router.get('/dashboard', reportController.getDashboardStats);
router.get('/availability/excel', reportController.exportAvailabilityExcel);
router.get('/availability/pdf', reportController.exportAvailabilityPDF);
router.get('/missing-books/excel', reportController.exportMissingBooksExcel);

export default router;

