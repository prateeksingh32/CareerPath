import { calculateSkillGap } from '../services/skillGapService.js';
import { memoryDB } from '../models/store.js';
import { SimulationAttempt } from '../models/SimulationAttempt.js';
import { getDbStatus } from '../config/db.js';

export const getSkillGapAnalysis = async (req, res, next) => {
  try {
    const { careerId = 'data-analyst' } = req.query;
    const userId = req.user ? req.user.id : 'demo-user-1';

    // Retrieve user's simulation attempts to synthesize demonstrated skills
    const { isConnected } = getDbStatus();
    let attempts = [];

    if (isConnected) {
      attempts = await SimulationAttempt.find({ userId });
    } else {
      attempts = await memoryDB.getSimulationAttemptsByUser(userId);
    }

    // Merge demonstrated skills from attempts
    const demonstratedSkills = {};
    attempts.forEach((att) => {
      if (att.skillBreakdown) {
        Object.entries(att.skillBreakdown).forEach(([skill, val]) => {
          demonstratedSkills[skill] = val;
        });
      }
    });

    const analysis = calculateSkillGap(careerId, demonstratedSkills);

    res.json({
      success: true,
      analysis,
    });
  } catch (err) {
    next(err);
  }
};
