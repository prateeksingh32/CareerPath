import { defaultRoadmaps } from '../data/defaultRoadmaps.js';
import { defaultCareers } from '../data/defaultCareers.js';

export const getOrCreateUserRoadmap = async (userId, careerId, skillGaps = []) => {
  const baseRoadmap = defaultRoadmaps[careerId];
  const career = defaultCareers.find((c) => c.id === careerId);

  if (!baseRoadmap && !career) {
    throw new Error(`Career ${careerId} not found.`);
  }

  // If we already have a curated roadmap for this career, use it
  if (baseRoadmap) {
    const milestones = baseRoadmap.milestones.map((m) => {
      // Check if this skill is in the identified gaps
      const matchingGap = skillGaps.find(
        (g) => g.skill.toLowerCase().includes(m.skill.toLowerCase()) || m.skill.toLowerCase().includes(g.skill.toLowerCase())
      );
      const priority = matchingGap && matchingGap.status === 'Critical Gap' ? 'High Priority' : 'Standard';

      return {
        ...m,
        priority,
      };
    });

    const completedCount = milestones.filter((m) => m.completed).length;
    const overallProgress = Math.round((completedCount / milestones.length) * 100);

    return {
      userId,
      careerId,
      careerTitle: baseRoadmap.careerTitle,
      description: baseRoadmap.description,
      milestones,
      overallProgress,
    };
  }

  // Synthesize dynamic roadmap from career skills
  const milestones = career.requiredSkills.map((s, idx) => ({
    id: `${careerId}-m${idx + 1}`,
    title: `Develop Core Competency: ${s.name}`,
    skill: s.name,
    learningObjective: `Attain ${s.level} level proficiency in ${s.name} for modern industry requirements.`,
    resource: career.learningResources[idx % career.learningResources.length] || {
      title: `${s.name} Open Learning Curriculum`,
      url: 'https://ocw.mit.edu',
      type: 'Curriculum',
      free: true,
    },
    practiceActivity: `Build an authentic project demonstrating ${s.name} in a realistic workplace context.`,
    estimatedEffort: '12-16 hours',
    completed: false,
    priority: 'Standard',
  }));

  return {
    userId,
    careerId,
    careerTitle: career.title,
    description: `Targeted learning path engineered for ${career.title}.`,
    milestones,
    overallProgress: 0,
  };
};
