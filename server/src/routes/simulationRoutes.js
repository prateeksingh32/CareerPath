import express from 'express';
import {
  getSimulations,
  getSimulationById,
  getLevelQuestions,
  checkQuestionAnswer,
  saveLearnerProgress,
  getLearnerProgress,
  submitLevelAttempt,
  submitSimulationAttempt,
  getUserSimulationAttempts,
} from '../controllers/simulationController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// General simulation listing
router.get('/', getSimulations);
router.get('/my-attempts', protect, getUserSimulationAttempts);

// CareerPath 150 Question Bank by Career & Level
router.get('/career/:careerId/level/:level', getLevelQuestions);
router.post('/career/:careerId/level/:level/submit', protect, submitLevelAttempt);

// Interactive feedback & progress saving
router.post('/evaluate-question', checkQuestionAnswer);
router.post('/save-progress', protect, saveLearnerProgress);
router.get('/progress/:careerId/:level', protect, getLearnerProgress);

// Legacy routes
router.get('/:id', getSimulationById);
router.post('/:id/attempt', protect, submitSimulationAttempt);

export default router;
