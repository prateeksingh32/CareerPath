import express from 'express';
import {
  getAdminQuestions,
  createAdminQuestion,
  updateAdminQuestion,
  deleteAdminQuestion,
  getAdminSubmissions,
  getAdminStats,
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, adminOnly);

// Question Management
router.get('/questions', getAdminQuestions);
router.post('/questions', createAdminQuestion);
router.put('/questions/:id', updateAdminQuestion);
router.delete('/questions/:id', deleteAdminQuestion);

// Submissions & Learner Review
router.get('/submissions', getAdminSubmissions);

// Overview Stats
router.get('/stats', getAdminStats);

export default router;
