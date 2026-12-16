import { memoryDB } from '../models/store.js';
import { allQuestions } from '../data/questionBank/index.js';
import { SimulationAttempt } from '../models/SimulationAttempt.js';
import { User } from '../models/User.js';
import { getDbStatus } from '../config/db.js';

/**
 * Get all questions in the bank with full details (including correct answers)
 */
export const getAdminQuestions = async (req, res, next) => {
  try {
    const { careerId, level, type, search } = req.query;
    let questions = await memoryDB.getAllQuestions();

    if (careerId) {
      questions = questions.filter((q) => q.careerId === careerId);
    }
    if (level) {
      questions = questions.filter((q) => q.level.toLowerCase() === level.toLowerCase());
    }
    if (type) {
      questions = questions.filter((q) => q.type === type);
    }
    if (search) {
      const qLower = search.toLowerCase();
      questions = questions.filter(
        (q) => q.title?.toLowerCase().includes(qLower) || q.instruction?.toLowerCase().includes(qLower)
      );
    }

    res.json({
      success: true,
      count: questions.length,
      questions,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Create a new simulation question
 */
export const createAdminQuestion = async (req, res, next) => {
  try {
    const questionData = req.body;
    if (!questionData.title || !questionData.careerId || !questionData.level) {
      return res.status(400).json({
        success: false,
        message: 'title, careerId, and level are required fields.'
      });
    }

    const created = await memoryDB.createQuestion(questionData);

    res.status(201).json({
      success: true,
      message: 'Question created successfully in CareerPath database.',
      question: created,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Update an existing simulation question
 */
export const updateAdminQuestion = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updated = await memoryDB.updateQuestion(id, updateData);
    if (!updated) {
      return res.status(404).json({ success: false, message: `Question '${id}' not found.` });
    }

    res.json({
      success: true,
      message: 'Question updated successfully.',
      question: updated,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Delete a simulation question
 */
export const deleteAdminQuestion = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await memoryDB.deleteQuestion(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: `Question '${id}' not found.` });
    }

    res.json({
      success: true,
      message: 'Question deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get all learner submissions & performance
 */
export const getAdminSubmissions = async (req, res, next) => {
  try {
    const { isConnected } = getDbStatus();
    let submissions;
    if (isConnected) {
      submissions = await SimulationAttempt.find().sort({ completedAt: -1 }).limit(100);
    } else {
      submissions = await memoryDB.getAllSimulationAttempts();
    }

    res.json({
      success: true,
      count: submissions.length,
      submissions,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get overall admin dashboard statistics
 */
export const getAdminStats = async (req, res, next) => {
  try {
    const questions = await memoryDB.getAllQuestions();
    const users = await memoryDB.getAllUsers();
    const submissions = await memoryDB.getAllSimulationAttempts();

    const careerCounts = {};
    const levelCounts = { easy: 0, medium: 0, hard: 0 };
    questions.forEach((q) => {
      careerCounts[q.careerId] = (careerCounts[q.careerId] || 0) + 1;
      const lvl = q.level?.toLowerCase();
      if (levelCounts[lvl] !== undefined) levelCounts[lvl]++;
    });

    const avgScore = submissions.length
      ? Math.round(submissions.reduce((acc, s) => acc + (s.score || 0), 0) / submissions.length)
      : 82;

    res.json({
      success: true,
      stats: {
        totalQuestions: questions.length,
        totalUsers: users.length,
        totalSubmissions: submissions.length,
        averageScore: avgScore,
        careerDistribution: careerCounts,
        levelDistribution: levelCounts,
      }
    });
  } catch (err) {
    next(err);
  }
};
