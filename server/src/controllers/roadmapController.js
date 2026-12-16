import { getOrCreateUserRoadmap } from '../services/roadmapService.js';
import { memoryDB } from '../models/store.js';
import { Roadmap } from '../models/Roadmap.js';
import { getDbStatus } from '../config/db.js';

export const getRoadmap = async (req, res, next) => {
  try {
    const { careerId = 'data-analyst' } = req.query;
    const userId = req.user ? req.user.id : 'demo-user-1';
    const { isConnected } = getDbStatus();

    let roadmap;
    if (isConnected) {
      roadmap = await Roadmap.findOne({ userId, careerId });
      if (!roadmap) {
        const generated = await getOrCreateUserRoadmap(userId, careerId);
        roadmap = await Roadmap.create(generated);
      }
    } else {
      roadmap = await memoryDB.getRoadmapByCareer(userId, careerId);
      if (!roadmap || !roadmap.milestones) {
        roadmap = await getOrCreateUserRoadmap(userId, careerId);
        await memoryDB.saveRoadmap(roadmap);
      }
    }

    res.json({
      success: true,
      roadmap,
    });
  } catch (err) {
    next(err);
  }
};

export const toggleMilestone = async (req, res, next) => {
  try {
    const { milestoneId } = req.params;
    const { careerId = 'data-analyst' } = req.body;
    const userId = req.user ? req.user.id : 'demo-user-1';
    const { isConnected } = getDbStatus();

    let roadmap;
    if (isConnected) {
      roadmap = await Roadmap.findOne({ userId, careerId });
      if (!roadmap) {
        return res.status(404).json({ success: false, message: 'Roadmap not found.' });
      }

      const milestone = roadmap.milestones.find((m) => m.id === milestoneId);
      if (milestone) {
        milestone.completed = !milestone.completed;
        milestone.completedAt = milestone.completed ? new Date() : null;
      }

      const completedCount = roadmap.milestones.filter((m) => m.completed).length;
      roadmap.overallProgress = Math.round((completedCount / roadmap.milestones.length) * 100);
      await roadmap.save();
    } else {
      roadmap = await memoryDB.getRoadmapByCareer(userId, careerId);
      if (!roadmap) {
        return res.status(404).json({ success: false, message: 'Roadmap not found.' });
      }

      const milestone = roadmap.milestones.find((m) => m.id === milestoneId);
      if (milestone) {
        milestone.completed = !milestone.completed;
        milestone.completedAt = milestone.completed ? new Date() : null;
      }

      const completedCount = roadmap.milestones.filter((m) => m.completed).length;
      roadmap.overallProgress = Math.round((completedCount / roadmap.milestones.length) * 100);
      await memoryDB.saveRoadmap(roadmap);
    }

    res.json({
      success: true,
      roadmap,
    });
  } catch (err) {
    next(err);
  }
};

export const recalculateRoadmap = async (req, res, next) => {
  try {
    const { careerId = 'data-analyst', skillGaps = [] } = req.body;
    const userId = req.user ? req.user.id : 'demo-user-1';
    const { isConnected } = getDbStatus();

    const freshRoadmap = await getOrCreateUserRoadmap(userId, careerId, skillGaps);

    if (isConnected) {
      await Roadmap.findOneAndUpdate({ userId, careerId }, freshRoadmap, { upsert: true, new: true });
    } else {
      await memoryDB.saveRoadmap(freshRoadmap);
    }

    res.json({
      success: true,
      message: 'Learning roadmap recalculated based on latest performance data.',
      roadmap: freshRoadmap,
    });
  } catch (err) {
    next(err);
  }
};
