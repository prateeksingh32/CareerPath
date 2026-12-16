import { defaultCareers } from '../data/defaultCareers.js';
import { defaultSimulations } from '../data/defaultSimulations.js';
import { memoryDB } from '../models/store.js';
import { Assessment } from '../models/Assessment.js';
import { SimulationAttempt } from '../models/SimulationAttempt.js';
import { Roadmap } from '../models/Roadmap.js';
import { User } from '../models/User.js';
import { getDbStatus } from '../config/db.js';

export const getDashboardOverview = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { isConnected } = getDbStatus();

    let user;
    let latestAssessment;
    let attempts = [];
    let roadmaps = [];

    if (isConnected) {
      user = await User.findById(userId).select('-password');
      latestAssessment = await Assessment.findOne({ userId }).sort({ createdAt: -1 });
      attempts = await SimulationAttempt.find({ userId }).sort({ completedAt: -1 }).limit(5);
      roadmaps = await Roadmap.find({ userId });
    } else {
      user = await memoryDB.findUserById(userId);
      latestAssessment = await memoryDB.getLatestAssessmentByUserId(userId);
      attempts = await memoryDB.getSimulationAttemptsByUser(userId);
      roadmaps = await memoryDB.getRoadmapsByUser(userId);
    }

    // Saved careers details
    const savedCareerIds = (user && user.savedCareers) || [];
    const savedCareers = defaultCareers.filter((c) => savedCareerIds.includes(c.id));

    // Recommended careers
    let recommendedCareers = [];
    if (latestAssessment && latestAssessment.recommendations) {
      recommendedCareers = latestAssessment.recommendations.slice(0, 3);
    } else {
      // Default recommended sample for first-time dashboard preview
      recommendedCareers = defaultCareers.slice(0, 3).map((c) => ({
        careerId: c.id,
        title: c.title,
        industry: c.industry,
        difficulty: c.difficulty,
        matchScore: 88,
        matchedSkills: c.requiredSkills.slice(0, 2).map((s) => s.name),
        growthSkills: c.requiredSkills.slice(2, 4).map((s) => s.name),
        explanation: 'Recommended exploration based on high student engagement in tech & analytics.',
        simulationId: c.simulationId,
      }));
    }

    // Active roadmap progress
    const activeRoadmap = roadmaps.length > 0 ? roadmaps[0] : null;

    // Aggregate skills progress for Recharts
    const skillProgressData = [
      { skill: 'Data Analysis', score: 75, target: 90 },
      { skill: 'Problem Solving', score: 85, target: 95 },
      { skill: 'SQL & DB', score: 68, target: 85 },
      { skill: 'System Design', score: 60, target: 80 },
      { skill: 'Communication', score: 80, target: 85 },
    ];

    if (attempts.length > 0) {
      // If user has attempts, update scores from real data
      const latestAttempt = attempts[0];
      if (latestAttempt.skillBreakdown) {
        Object.entries(latestAttempt.skillBreakdown).forEach(([name, data]) => {
          const match = skillProgressData.find((s) => s.skill.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(s.skill.toLowerCase()));
          if (match) {
            match.score = data.percentage || match.score;
          }
        });
      }
    }

    // Determine smart next suggested action
    let nextAction = {
      title: 'Complete Your Diagnostic Assessment',
      description: 'Take the 3-minute career alignment assessment to generate personalized career recommendations.',
      link: '/assessment',
      ctaText: 'Start Assessment',
    };

    if (user && user.assessmentCompleted) {
      if (attempts.length === 0) {
        nextAction = {
          title: 'Try Your First Job Simulation',
          description: 'Step into the shoes of a Data Analyst and investigate a real-world regional sales decline.',
          link: '/simulations/sim-data-analyst',
          ctaText: 'Start Simulation',
        };
      } else {
        nextAction = {
          title: 'Work on Your Personalized Roadmap',
          description: 'Bridge your identified skill gaps with curated practice tasks and learning resources.',
          link: '/roadmap',
          ctaText: 'Resume Roadmap',
        };
      }
    }

    res.json({
      success: true,
      dashboard: {
        user: {
          id: user ? (user.id || user._id) : userId,
          name: user ? user.name : 'Student',
          email: user ? user.email : '',
          academicBackground: user ? user.academicBackground : '',
          assessmentCompleted: user ? !!user.assessmentCompleted : false,
        },
        hasCompletedAssessment: user ? !!user.assessmentCompleted : false,
        recommendedCareers,
        savedCareers,
        recentSimulations: attempts.slice(0, 4),
        recentScores: attempts.map((a) => ({
          simulationId: a.simulationId,
          score: a.score,
          passed: a.passed,
          completedAt: a.completedAt,
        })),
        skillProgressData,
        activeRoadmap: activeRoadmap ? {
          careerId: activeRoadmap.careerId,
          careerTitle: activeRoadmap.careerTitle,
          overallProgress: activeRoadmap.overallProgress || 0,
          milestoneCount: activeRoadmap.milestones ? activeRoadmap.milestones.length : 0,
          completedCount: activeRoadmap.milestones ? activeRoadmap.milestones.filter((m) => m.completed).length : 0,
        } : null,
        nextAction,
      },
    });
  } catch (err) {
    next(err);
  }
};
