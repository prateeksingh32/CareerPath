import express from 'express';
import { getSkillGapAnalysis } from '../controllers/skillGapController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getSkillGapAnalysis);

export default router;
