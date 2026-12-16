import express from 'express';
import { getCareers, getCareerById, toggleSaveCareer, compareCareers } from '../controllers/careerController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getCareers);
router.get('/compare', compareCareers);
router.get('/:id', getCareerById);
router.post('/:id/save', protect, toggleSaveCareer);

export default router;
