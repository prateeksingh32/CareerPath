import { defaultSimulations } from '../data/defaultSimulations.js';
import { allQuestions, getQuestionsByCareerAndLevel, sanitizeQuestionForLearner } from '../data/questionBank/index.js';
import { evaluateSingleQuestion, evaluateLevelAttempt } from '../services/simulationService.js';
import { memoryDB } from '../models/store.js';
import { SimulationAttempt } from '../models/SimulationAttempt.js';
import { User } from '../models/User.js';
import { getDbStatus } from '../config/db.js';

/**
 * Get all simulation tracks and levels
 */
export const getSimulations = async (req, res, next) => {
  try {
    const list = defaultSimulations.map((s) => ({
      id: s.id,
      title: s.title,
      careerId: s.careerId,
      careerTitle: s.careerTitle,
      industry: s.industry,
      difficulty: s.difficulty,
      estimatedMinutes: s.estimatedMinutes,
      scenario: s.scenario,
      skillsAssessed: s.skillsAssessed,
      taskCount: s.tasks.length,
    }));

    res.json({
      success: true,
      count: list.length,
      simulations: list,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get single simulation by ID (legacy route support)
 */
export const getSimulationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const sim = defaultSimulations.find((s) => s.id === id);

    if (!sim) {
      return res.status(404).json({
        success: false,
        message: `Simulation '${id}' not found.`,
      });
    }

    const sanitizedTasks = sim.tasks.map((t) => ({
      id: t.id,
      step: t.step,
      title: t.title,
      instruction: t.instruction,
      type: t.type,
      options: t.options ? t.options.map((o) => ({
        id: o.id,
        text: o.text,
      })) : undefined,
    }));

    res.json({
      success: true,
      simulation: {
        ...sim,
        tasks: sanitizedTasks,
      },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get 10 questions for a specific career and level (sanitized for learner)
 */
export const getLevelQuestions = async (req, res, next) => {
  try {
    const { careerId, level } = req.params;
    let questions = getQuestionsByCareerAndLevel(careerId, level);
    let careerTitle = questions[0]?.careerTitle;
    let levelNumber = questions[0]?.levelNumber || 1;

    // Fallback to legacy defaultSimulations (e.g. cybersecurity-analyst)
    if (!questions.length) {
      const legacySim = defaultSimulations.find(
        (s) => s.careerId === careerId || s.id === careerId || s.id === `sim-${careerId}`
      );
      if (legacySim) {
        careerTitle = legacySim.careerTitle;
        questions = legacySim.tasks.map((t, idx) => ({
          id: t.id,
          careerId: legacySim.careerId,
          careerTitle: legacySim.careerTitle,
          level: 'easy',
          levelNumber: 1,
          taskNumber: t.step || idx + 1,
          title: t.title,
          type: t.type || 'single-choice',
          instruction: t.instruction,
          hint: t.hint || '',
          jargon: t.jargon || {},
          options: t.options || [],
          skillsAssessed: legacySim.skillsAssessed || [],
          rubricCategory: 'practical',
          conceptIntro: idx === 0 ? {
            topic: legacySim.title,
            simpleExplanation: legacySim.scenario,
            realWorldExample: `Role: ${legacySim.careerTitle} (${legacySim.industry})`,
            keyTerms: Object.entries(t.jargon || {}).map(([term, def]) => ({ term, def })),
          } : undefined,
        }));
      }
    }

    if (!questions.length) {
      return res.status(404).json({
        success: false,
        message: `No questions found for career '${careerId}' at level '${level}'.`
      });
    }

    const sanitized = questions.map(sanitizeQuestionForLearner);

    res.json({
      success: true,
      careerId,
      careerTitle,
      level,
      levelNumber,
      totalTasks: sanitized.length,
      questions: sanitized
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Immediate single-question evaluation for interactive learning feedback
 */
export const checkQuestionAnswer = async (req, res, next) => {
  try {
    const { questionId, answer } = req.body;
    if (!questionId) {
      return res.status(400).json({ success: false, message: 'questionId is required.' });
    }

    const feedback = evaluateSingleQuestion(questionId, answer);
    res.json({
      success: true,
      ...feedback
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Save in-progress simulation state so learner can pause and resume
 */
export const saveLearnerProgress = async (req, res, next) => {
  try {
    const userId = req.user ? (req.user.id || req.user._id) : 'demo-user-1';
    const { careerId, level, levelNumber, lastActiveTask, answers, score, passed, rubricBreakdown } = req.body;

    const { isConnected } = getDbStatus();

    if (isConnected && req.user) {
      await User.findByIdAndUpdate(userId, {
        $push: {
          careerProgress: {
            careerId,
            level,
            levelNumber: levelNumber || 1,
            lastActiveTask: lastActiveTask || 1,
            completedTasks: Object.keys(answers || {}).length,
            savedAnswers: answers,
            score: score || 0,
            passed: passed || false,
            rubricBreakdown: rubricBreakdown || {},
            updatedAt: new Date()
          }
        }
      });
    } else {
      await memoryDB.saveUserProgress(userId, {
        careerId,
        level,
        levelNumber,
        lastActiveTask,
        answers,
        score,
        passed,
        rubricBreakdown
      });
    }

    res.json({
      success: true,
      message: 'Progress auto-saved successfully.',
      careerId,
      level
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get saved progress for a career and level
 */
export const getLearnerProgress = async (req, res, next) => {
  try {
    const userId = req.user ? (req.user.id || req.user._id) : 'demo-user-1';
    const { careerId, level } = req.params;

    const progress = await memoryDB.getUserProgress(userId, careerId, level);

    res.json({
      success: true,
      progress: progress || null
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Submit full level attempt for rubric scoring
 */
export const submitLevelAttempt = async (req, res, next) => {
  try {
    const { careerId, level } = req.params;
    const { answers = {} } = req.body;
    const userId = req.user ? (req.user.id || req.user._id) : 'demo-user-1';

    const evaluation = evaluateLevelAttempt(careerId, level, answers);

    const attemptRecord = {
      userId,
      simulationId: `sim-${careerId}-${level}`,
      careerId,
      careerTitle: evaluation.careerTitle,
      level,
      answers,
      score: evaluation.score,
      passed: evaluation.passed,
      totalTasks: evaluation.totalCount,
      correctTasks: evaluation.correctCount,
      rubricBreakdown: evaluation.rubricBreakdown,
      taskBreakdown: evaluation.taskBreakdown,
      skillsMastered: evaluation.skillsMastered,
      areasForImprovement: evaluation.areasForImprovement,
      recommendedNextActivity: evaluation.recommendedNextActivity,
      completedAt: new Date(),
    };

    const { isConnected } = getDbStatus();

    if (isConnected) {
      await SimulationAttempt.create(attemptRecord);
      if (req.user) {
        await User.findByIdAndUpdate(userId, {
          $inc: { totalPoints: evaluation.score * 10 },
          $push: {
            completedSimulations: {
              simulationId: attemptRecord.simulationId,
              careerId,
              level,
              score: evaluation.score,
              passed: evaluation.passed,
              completedAt: new Date()
            }
          }
        });
      }
    } else {
      await memoryDB.saveSimulationAttempt(attemptRecord);
      await memoryDB.saveUserProgress(userId, {
        careerId,
        level,
        levelNumber: evaluation.levelNumber,
        lastActiveTask: evaluation.totalCount,
        answers,
        score: evaluation.score,
        passed: evaluation.passed,
        rubricBreakdown: evaluation.rubricBreakdown
      });
      const user = await memoryDB.findUserById(userId);
      if (user) {
        user.totalPoints = (user.totalPoints || 0) + (evaluation.score * 10);
      }
    }

    res.json({
      success: true,
      evaluation,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Legacy submit endpoint support
 */
export const submitSimulationAttempt = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { answers = [] } = req.body;
    // Map array answers to object map if needed
    const answersMap = {};
    if (Array.isArray(answers)) {
      answers.forEach((a) => {
        answersMap[a.taskId] = a.selectedOptionId;
      });
    }

    const careerId = id.replace('sim-', '');
    const evaluation = evaluateLevelAttempt(careerId, 'easy', answersMap);

    res.json({
      success: true,
      evaluation,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get user's simulation attempts
 */
export const getUserSimulationAttempts = async (req, res, next) => {
  try {
    const userId = req.user ? (req.user.id || req.user._id) : 'demo-user-1';
    const { isConnected } = getDbStatus();

    let attempts;
    if (isConnected) {
      attempts = await SimulationAttempt.find({ userId }).sort({ createdAt: -1 });
    } else {
      attempts = await memoryDB.getSimulationAttemptsByUser(userId);
    }

    res.json({
      success: true,
      count: attempts.length,
      attempts,
    });
  } catch (err) {
    next(err);
  }
};
