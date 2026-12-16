// ============================================================================
// CAREERPATH QUESTION BANK INDEX (150 Questions Total)
// ============================================================================

import { softwareDeveloperQuestions } from './softwareDeveloper.js';
import { dataAnalystQuestions } from './dataAnalyst.js';
import { uiUxDesignerQuestions } from './uiUxDesigner.js';
import { digitalMarketerQuestions } from './digitalMarketer.js';
import { projectCoordinatorQuestions } from './projectCoordinator.js';

export const allQuestions = [
  ...softwareDeveloperQuestions,
  ...dataAnalystQuestions,
  ...uiUxDesignerQuestions,
  ...digitalMarketerQuestions,
  ...projectCoordinatorQuestions,
];

export const careersMetadata = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    icon: 'Code2',
    color: 'from-blue-500 to-indigo-600',
    description: 'Build and debug the CareerPath e-commerce website, shopping cart, and backend payment APIs.',
    skills: ['Web Architecture', 'JavaScript', 'HTML/CSS', 'APIs', 'Security', 'Debugging']
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    icon: 'BarChart3',
    color: 'from-emerald-500 to-teal-600',
    description: 'Explore sales datasets, detect anomalies, analyze cart abandonment, and present executive metrics.',
    skills: ['SQL Querying', 'Data Cleaning', 'Trend Analysis', 'Funnel Analytics', 'A/B Testing']
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    icon: 'Palette',
    color: 'from-purple-500 to-pink-600',
    description: 'Design intuitive customer shopping journeys, eliminate checkout friction, and optimize accessibility.',
    skills: ['Visual Hierarchy', 'Wireframing', 'Heuristic Evaluation', 'Mobile UX', 'Design Systems']
  },
  {
    id: 'digital-marketer',
    title: 'Digital Marketer',
    icon: 'TrendingUp',
    color: 'from-amber-500 to-orange-600',
    description: 'Drive shopper traffic, optimize ad campaigns, test viral video hooks, and recover abandoned carts.',
    skills: ['SEO', 'Paid Ads', 'ROAS Analysis', 'Copywriting', 'Email Automation', 'Attribution']
  },
  {
    id: 'project-coordinator',
    title: 'Project Coordinator',
    icon: 'Layers',
    color: 'from-cyan-500 to-blue-600',
    description: 'Orchestrate sprints, manage Kanban task boards, unblock cross-functional teams, and run releases.',
    skills: ['Agile & Scrum', 'Kanban', 'Risk Management', 'Capacity Planning', 'Critical Path']
  }
];

export const getQuestionsByCareerAndLevel = (careerId, level) => {
  return allQuestions.filter(
    (q) => q.careerId === careerId && q.level.toLowerCase() === level.toLowerCase()
  );
};

export const getQuestionById = (id) => {
  return allQuestions.find((q) => q.id === id);
};

export const sanitizeQuestionForLearner = (q) => {
  // Strip isCorrect flags from options so client cannot peek at answers
  const sanitized = {
    ...q,
    options: q.options ? q.options.map((o) => ({
      id: o.id,
      text: o.text
    })) : undefined
  };
  return sanitized;
};
