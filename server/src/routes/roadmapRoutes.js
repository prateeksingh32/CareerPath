import express from 'express';
import { getRoadmap, toggleMilestone, recalculateRoadmap } from '../controllers/roadmapController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getRoadmap);
router.post('/toggle/:milestoneId', protect, toggleMilestone);
router.post('/recalculate', protect, recalculateRoadmap);

export default router;
