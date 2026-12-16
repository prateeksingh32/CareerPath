import { getCareerRecommendations } from '../services/recommendationService.js';
import { memoryDB } from '../models/store.js';
import { Assessment } from '../models/Assessment.js';
import { User } from '../models/User.js';
import { getDbStatus } from '../config/db.js';

export const submitAssessment = async (req, res, next) => {
  try {
    const {
      academicBackground,
      interests = [],
      workStyle = [],
      currentSkills = [],
      targetIndustries = [],
      learningGoals = [],
    } = req.body;

    const userId = req.user ? req.user.id : 'guest-user';

    // 1. Validation
    if (!interests.length && !currentSkills.length) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one interest and skill to compute recommendations.',
      });
    }

    // 2. Compute Recommendations
    const recommendationResult = await getCareerRecommendations({
      academicBackground,
      interests,
      workStyle,
      currentSkills,
      targetIndustries,
      learningGoals,
    });

    const assessmentPayload = {
      userId,
      academicBackground,
      interests,
      workStyle,
      currentSkills,
      targetIndustries,
      learningGoals,
      recommendations: recommendationResult.recommendations,
      engineUsed: recommendationResult.source,
      createdAt: new Date(),
    };

    // 3. Save to database / memory
    const { isConnected } = getDbStatus();
    let savedRecord;

    if (isConnected) {
      savedRecord = await Assessment.create(assessmentPayload);
      if (req.user) {
        await User.findByIdAndUpdate(req.user.id, { assessmentCompleted: true });
      }
    } else {
      savedRecord = await memoryDB.saveAssessment(assessmentPayload);
      if (req.user) {
        await memoryDB.updateUser(req.user.id, { assessmentCompleted: true });
      }
    }

    res.status(201).json({
      success: true,
      message: 'Assessment evaluated successfully.',
      engineUsed: recommendationResult.source,
      assessment: savedRecord,
      recommendations: recommendationResult.recommendations,
    });
  } catch (err) {
    next(err);
  }
};

export const getLatestAssessment = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { isConnected } = getDbStatus();

    let assessment;
    if (isConnected) {
      assessment = await Assessment.findOne({ userId }).sort({ createdAt: -1 });
    } else {
      assessment = await memoryDB.getLatestAssessmentByUserId(userId);
    }

    res.json({
      success: true,
      assessment,
    });
  } catch (err) {
    next(err);
  }
};
