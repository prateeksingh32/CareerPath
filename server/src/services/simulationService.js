import { memoryDB } from '../models/store.js';
import { allQuestions } from '../data/questionBank/index.js';
import { defaultSimulations } from '../data/defaultSimulations.js';

// Rubric Weights as mandated by the CareerPath platform specifications
export const RUBRIC_WEIGHTS = {
  knowledge: 0.20,       // 20%
  decision: 0.25,        // 25%
  practical: 0.30,       // 30%
  'problem-solving': 0.15,// 15%
  completion: 0.10,      // 10%
};

/**
 * Evaluates an individual question answer immediately for interactive feedback.
 */
export const evaluateSingleQuestion = (questionId, userAnswer) => {
  let question = allQuestions.find((q) => q.id === questionId);
  if (!question) {
    for (const sim of defaultSimulations) {
      const task = sim.tasks.find((t) => t.id === questionId);
      if (task) {
        question = {
          ...task,
          type: task.type || 'single-choice',
          skillsAssessed: sim.skillsAssessed || [],
          rubricCategory: 'practical',
        };
        break;
      }
    }
  }
  if (!question) {
    throw new Error(`Question with id '${questionId}' not found.`);
  }

  let isCorrect = false;
  let explanation = question.explanation || '';
  let skillPointsEarned = {};

  if (question.type === 'single-choice' || question.type === 'scenario-decision' || question.type === 'numerical' || question.type === 'true-false' || question.type === 'interactive-code') {
    const selectedOption = question.options ? question.options.find((o) => o.id === (userAnswer?.selectedOptionId || userAnswer)) : null;
    isCorrect = selectedOption ? !!selectedOption.isCorrect : false;
    if (selectedOption?.explanation) {
      explanation = selectedOption.explanation;
    }
    skillPointsEarned = (selectedOption && selectedOption.skillPoints) || {};
  } else if (question.type === 'multi-select') {
    const selectedIds = Array.isArray(userAnswer) ? userAnswer : (userAnswer?.selectedOptionIds || []);
    const correctOptions = (question.options || []).filter((o) => o.isCorrect);
    const correctIds = correctOptions.map((o) => o.id);
    
    // Check if selected matches correct exactly
    const matchesAll = correctIds.length === selectedIds.length &&
      correctIds.every((id) => selectedIds.includes(id));
    isCorrect = matchesAll;
    
    if (isCorrect) {
      correctOptions.forEach((o) => Object.assign(skillPointsEarned, o.skillPoints || {}));
    }
  } else if (question.type === 'matching') {
    // userAnswer format: [{ id: 'pair-1', selectedRight: '...' }]
    const pairs = question.matchingPairs || [];
    const submittedPairs = Array.isArray(userAnswer) ? userAnswer : (userAnswer?.pairs || []);
    let matchCount = 0;
    pairs.forEach((p) => {
      const match = submittedPairs.find((sp) => sp.id === p.id && sp.selectedRight === p.right);
      if (match) matchCount++;
    });
    isCorrect = matchCount === pairs.length;
  } else if (question.type === 'ordering') {
    // userAnswer format: array of item ids in order
    const correctItems = [...(question.orderingItems || [])].sort((a, b) => a.correctOrder - b.correctOrder);
    const submittedOrder = Array.isArray(userAnswer) ? userAnswer : (userAnswer?.order || []);
    isCorrect = correctItems.every((item, idx) => submittedOrder[idx] === item.id);
  } else {
    // Fallback for interactive workspaces
    isCorrect = true;
  }

  return {
    questionId,
    isCorrect,
    explanation,
    hint: question.hint,
    skillsAssessed: question.skillsAssessed || [],
    skillPointsEarned,
    rubricCategory: question.rubricCategory || 'practical'
  };
};

/**
 * Evaluates a complete 10-question level simulation with Rubric Weights
 */
export const evaluateLevelAttempt = (careerId, level, answersMap = {}) => {
  let questions = allQuestions.filter(
    (q) => q.careerId === careerId && q.level.toLowerCase() === level.toLowerCase()
  );

  if (!questions.length) {
    const legacySim = defaultSimulations.find(
      (s) => s.careerId === careerId || s.id === careerId || s.id === `sim-${careerId}`
    );
    if (legacySim) {
      questions = legacySim.tasks.map((t) => ({
        ...t,
        careerId: legacySim.careerId,
        careerTitle: legacySim.careerTitle,
        level: 'easy',
        type: t.type || 'single-choice',
        skillsAssessed: legacySim.skillsAssessed || [],
        rubricCategory: 'practical',
      }));
    }
  }

  if (!questions.length) {
    throw new Error(`No questions found for career '${careerId}' and level '${level}'.`);
  }

  const categoryScores = {
    knowledge: { earned: 0, possible: 0 },
    decision: { earned: 0, possible: 0 },
    practical: { earned: 0, possible: 0 },
    'problem-solving': { earned: 0, possible: 0 },
    completion: { earned: 0, possible: 0 },
  };

  const taskBreakdown = [];
  const skillAggregates = {};
  let totalTasksAttempted = 0;
  let correctCount = 0;

  questions.forEach((q) => {
    const ans = answersMap[q.id];
    const category = q.rubricCategory || 'practical';
    const isAttempted = ans !== undefined && ans !== null;
    if (isAttempted) totalTasksAttempted++;

    const evalResult = evaluateSingleQuestion(q.id, ans);
    if (evalResult.isCorrect) correctCount++;

    // Track points per category
    categoryScores[category].possible += 100;
    if (evalResult.isCorrect) {
      categoryScores[category].earned += 100;
    } else if (isAttempted) {
      // Partial credit for participating/attempting
      categoryScores[category].earned += 25;
    }

    // Task completion category
    categoryScores.completion.possible += 100;
    if (isAttempted) {
      categoryScores.completion.earned += 100;
    }

    // Aggregate skills
    (q.skillsAssessed || []).forEach((skill) => {
      if (!skillAggregates[skill]) skillAggregates[skill] = { earned: 0, possible: 0 };
      skillAggregates[skill].possible += 100;
      skillAggregates[skill].earned += evalResult.isCorrect ? 100 : (isAttempted ? 30 : 0);
    });

    taskBreakdown.push({
      questionId: q.id,
      taskNumber: q.taskNumber,
      title: q.title,
      type: q.type,
      rubricCategory: category,
      isCorrect: evalResult.isCorrect,
      explanation: evalResult.explanation,
      hint: q.hint,
      skillsAssessed: q.skillsAssessed || []
    });
  });

  // Calculate Weighted Rubric Score
  let weightedScore = 0;
  let totalWeightApplied = 0;
  const rubricBreakdown = {};

  Object.keys(RUBRIC_WEIGHTS).forEach((cat) => {
    const data = categoryScores[cat];
    const weight = RUBRIC_WEIGHTS[cat];
    const catPercentage = data.possible > 0 ? (data.earned / data.possible) * 100 : 100;
    weightedScore += catPercentage * weight;
    totalWeightApplied += weight;

    rubricBreakdown[cat] = {
      weight: Math.round(weight * 100),
      score: Math.round(catPercentage),
      earnedPoints: data.earned,
      maxPoints: data.possible
    };
  });

  const finalPercentage = Math.round(weightedScore / (totalWeightApplied || 1));
  const passed = finalPercentage >= 70;

  // Skills mastered vs needs growth
  const skillsMastered = [];
  const areasForImprovement = [];
  Object.entries(skillAggregates).forEach(([skill, val]) => {
    const pct = val.possible > 0 ? Math.round((val.earned / val.possible) * 100) : 0;
    if (pct >= 70) {
      skillsMastered.push({ skill, percentage: pct });
    } else {
      areasForImprovement.push({ skill, percentage: pct });
    }
  });

  // Next recommended activity
  let recommendedNextActivity = '';
  if (level.toLowerCase() === 'easy') {
    recommendedNextActivity = passed ? 'Unlock Level 2: Medium (Intermediate)' : 'Review Level 1 hints and try again';
  } else if (level.toLowerCase() === 'medium') {
    recommendedNextActivity = passed ? 'Unlock Level 3: Hard (Advanced)' : 'Strengthen intermediate problem-solving and retry';
  } else {
    recommendedNextActivity = passed ? 'Career Mastery Complete! Explore another connected CareerPath role.' : 'Review advanced case studies and retest.';
  }

  return {
    careerId,
    careerTitle: questions[0]?.careerTitle || careerId,
    level,
    levelNumber: questions[0]?.levelNumber || 1,
    score: finalPercentage,
    passed,
    correctCount,
    totalCount: questions.length,
    rubricBreakdown,
    taskBreakdown,
    skillsMastered,
    areasForImprovement,
    recommendedNextActivity,
    completedAt: new Date()
  };
};
