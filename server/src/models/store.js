import bcrypt from 'bcryptjs';
import { defaultCareers } from '../data/defaultCareers.js';
import { defaultSimulations } from '../data/defaultSimulations.js';
import { defaultRoadmaps } from '../data/defaultRoadmaps.js';
import { allQuestions } from '../data/questionBank/index.js';

// In-Memory Fallback State (initialized with seed data & 150-question bank)
const memoryStore = {
  users: [
    {
      id: 'demo-admin-1',
      _id: 'demo-admin-1',
      name: 'CareerPath Admin',
      email: 'admin@careerpath.io',
      passwordHash: bcrypt.hashSync('AdminPass123!', 10),
      role: 'admin',
      academicBackground: 'Staff Administration',
      graduationYear: 2024,
      totalPoints: 1200,
      savedCareers: ['software-developer', 'data-analyst', 'ui-ux-designer', 'digital-marketer', 'project-coordinator'],
      completedSimulations: [],
      careerProgress: [],
      assessmentCompleted: true,
      createdAt: new Date(),
    },
    {
      id: 'demo-user-1',
      _id: 'demo-user-1',
      name: 'Alex Rivera',
      email: 'alex@example.com',
      passwordHash: bcrypt.hashSync('Password123!', 10),
      role: 'user',
      academicBackground: 'B.Tech Computer Science (3rd Year)',
      graduationYear: 2026,
      totalPoints: 350,
      savedCareers: ['data-analyst', 'software-developer'],
      completedSimulations: [
        {
          simulationId: 'sim-software-developer',
          careerId: 'software-developer',
          level: 'easy',
          score: 90,
          passed: true,
          completedAt: new Date(Date.now() - 86400000),
        }
      ],
      careerProgress: [
        {
          careerId: 'software-developer',
          level: 'easy',
          levelNumber: 1,
          score: 90,
          passed: true,
          completedTasks: 10,
          lastActiveTask: 10,
          savedAnswers: {},
          updatedAt: new Date(Date.now() - 86400000),
        },
        {
          careerId: 'data-analyst',
          level: 'easy',
          levelNumber: 1,
          score: 40,
          passed: false,
          completedTasks: 4,
          lastActiveTask: 5,
          savedAnswers: {},
          updatedAt: new Date(Date.now() - 43200000),
        }
      ],
      assessmentCompleted: true,
      createdAt: new Date(),
    },
    {
      id: 'demo-user-2',
      _id: 'demo-user-2',
      name: 'Rahul Verma',
      email: 'rahul.verma@example.edu',
      passwordHash: bcrypt.hashSync('Student@123', 10),
      role: 'user',
      academicBackground: 'B.Tech Information Technology (3rd Year, Delhi NCR)',
      graduationYear: 2026,
      totalPoints: 200,
      savedCareers: ['ui-ux-designer', 'data-analyst'],
      completedSimulations: [],
      careerProgress: [],
      assessmentCompleted: false,
      createdAt: new Date(),
    }
  ],
  careers: [...defaultCareers],
  simulations: [...defaultSimulations],
  questions: JSON.parse(JSON.stringify(allQuestions)),
  assessments: [],
  simulationAttempts: [],
  roadmaps: Object.values(defaultRoadmaps).map((r) => ({
    id: `roadmap-${r.careerId}`,
    userId: 'demo-user-1',
    ...r,
    createdAt: new Date(),
  })),
};

export const memoryDB = {
  // User operations
  findUserByEmail: async (email) => {
    return memoryStore.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  },
  findUserById: async (id) => {
    return memoryStore.users.find((u) => u.id === id || u._id === id);
  },
  createUser: async ({ name, email, password, role = 'user', academicBackground, graduationYear }) => {
    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = {
      id: `user-${Date.now()}`,
      _id: `user-${Date.now()}`,
      name,
      email: email.toLowerCase(),
      passwordHash,
      role,
      academicBackground: academicBackground || 'Undergraduate Student',
      graduationYear: graduationYear || 2026,
      totalPoints: 0,
      savedCareers: [],
      completedSimulations: [],
      careerProgress: [],
      assessmentCompleted: false,
      createdAt: new Date(),
    };
    memoryStore.users.push(newUser);
    return newUser;
  },
  updateUser: async (id, updateData) => {
    const user = memoryStore.users.find((u) => u.id === id || u._id === id);
    if (!user) return null;
    Object.assign(user, updateData);
    return user;
  },
  getAllUsers: async () => {
    return memoryStore.users.map(({ passwordHash, ...rest }) => rest);
  },

  // Careers
  getCareers: async () => memoryStore.careers,
  getCareerById: async (id) => memoryStore.careers.find((c) => c.id === id),

  // Simulations
  getSimulations: async () => memoryStore.simulations,
  getSimulationById: async (id) => memoryStore.simulations.find((s) => s.id === id),

  // CareerPath 150 Question Bank
  getAllQuestions: async () => memoryStore.questions,
  getQuestionById: async (id) => memoryStore.questions.find((q) => q.id === id),
  getQuestionsByCareerAndLevel: async (careerId, level) => {
    return memoryStore.questions.filter(
      (q) => q.careerId === careerId && q.level.toLowerCase() === level.toLowerCase()
    );
  },
  createQuestion: async (questionData) => {
    const newQuestion = {
      id: questionData.id || `q-${Date.now()}`,
      ...questionData,
      createdAt: new Date(),
    };
    memoryStore.questions.push(newQuestion);
    return newQuestion;
  },
  updateQuestion: async (id, updateData) => {
    const index = memoryStore.questions.findIndex((q) => q.id === id);
    if (index === -1) return null;
    memoryStore.questions[index] = { ...memoryStore.questions[index], ...updateData, updatedAt: new Date() };
    return memoryStore.questions[index];
  },
  deleteQuestion: async (id) => {
    const index = memoryStore.questions.findIndex((q) => q.id === id);
    if (index === -1) return false;
    memoryStore.questions.splice(index, 1);
    return true;
  },

  // User Career Progress (Save & Resume)
  saveUserProgress: async (userId, { careerId, level, levelNumber, lastActiveTask, answers, score = 0, passed = false, rubricBreakdown = {} }) => {
    const user = memoryStore.users.find((u) => u.id === userId || u._id === userId);
    if (!user) return null;
    if (!user.careerProgress) user.careerProgress = [];

    const existingIdx = user.careerProgress.findIndex(
      (p) => p.careerId === careerId && p.level.toLowerCase() === level.toLowerCase()
    );

    const progressRecord = {
      careerId,
      level: level.toLowerCase(),
      levelNumber: levelNumber || 1,
      lastActiveTask: lastActiveTask || 1,
      completedTasks: Object.keys(answers || {}).length,
      savedAnswers: answers || {},
      score,
      passed,
      rubricBreakdown,
      updatedAt: new Date(),
    };

    if (existingIdx >= 0) {
      user.careerProgress[existingIdx] = { ...user.careerProgress[existingIdx], ...progressRecord };
    } else {
      user.careerProgress.push(progressRecord);
    }

    return progressRecord;
  },
  getUserProgress: async (userId, careerId, level) => {
    const user = memoryStore.users.find((u) => u.id === userId || u._id === userId);
    if (!user || !user.careerProgress) return null;
    return user.careerProgress.find(
      (p) => p.careerId === careerId && p.level.toLowerCase() === level.toLowerCase()
    ) || null;
  },

  // Assessments
  saveAssessment: async (assessment) => {
    const record = { id: `ass-${Date.now()}`, ...assessment, createdAt: new Date() };
    memoryStore.assessments.push(record);
    return record;
  },
  getLatestAssessmentByUserId: async (userId) => {
    const userAssessments = memoryStore.assessments.filter((a) => a.userId === userId);
    return userAssessments.length ? userAssessments[userAssessments.length - 1] : null;
  },

  // Simulation Attempts
  saveSimulationAttempt: async (attempt) => {
    const record = { id: `att-${Date.now()}`, ...attempt, createdAt: new Date() };
    memoryStore.simulationAttempts.push(record);
    return record;
  },
  getSimulationAttemptsByUser: async (userId) => {
    return memoryStore.simulationAttempts.filter((a) => a.userId === userId);
  },
  getAllSimulationAttempts: async () => {
    return memoryStore.simulationAttempts;
  },

  // Roadmaps
  getRoadmapsByUser: async (userId) => {
    return memoryStore.roadmaps.filter((r) => r.userId === userId || !r.userId);
  },
  getRoadmapByCareer: async (userId, careerId) => {
    return memoryStore.roadmaps.find((r) => (r.userId === userId || !r.userId) && r.careerId === careerId)
      || defaultRoadmaps[careerId] || null;
  },
  saveRoadmap: async (roadmap) => {
    const existingIdx = memoryStore.roadmaps.findIndex(
      (r) => (r.userId === roadmap.userId || !r.userId) && r.careerId === roadmap.careerId
    );
    if (existingIdx >= 0) {
      memoryStore.roadmaps[existingIdx] = { ...memoryStore.roadmaps[existingIdx], ...roadmap };
      return memoryStore.roadmaps[existingIdx];
    }
    const newRoadmap = { id: `road-${Date.now()}`, ...roadmap };
    memoryStore.roadmaps.push(newRoadmap);
    return newRoadmap;
  },
};
