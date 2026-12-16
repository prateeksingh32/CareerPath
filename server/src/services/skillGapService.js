import { defaultCareers } from '../data/defaultCareers.js';

export const calculateSkillGap = (careerId, demonstratedSkills = {}) => {
  const career = defaultCareers.find((c) => c.id === careerId);
  if (!career) {
    throw new Error(`Career with ID ${careerId} not found.`);
  }

  // Benchmark skill requirement level mapped to 0-100 scale
  const benchmarkScores = {
    'Foundational': 60,
    'Intermediate': 80,
    'Advanced': 95,
  };

  const gapAnalysis = career.requiredSkills.map((reqSkill) => {
    const requiredScore = benchmarkScores[reqSkill.level] || 75;
    
    // Check if user has demonstrated skill from simulations or assessment
    let userScore = 40; // baseline if unassessed
    const matchedKey = Object.keys(demonstratedSkills).find(
      (k) => k.toLowerCase().includes(reqSkill.name.toLowerCase()) || reqSkill.name.toLowerCase().includes(k.toLowerCase())
    );

    if (matchedKey && demonstratedSkills[matchedKey]) {
      const demoData = demonstratedSkills[matchedKey];
      userScore = typeof demoData === 'number' ? demoData : demoData.percentage || 40;
    }

    const gap = Math.max(0, requiredScore - userScore);
    const status = userScore >= requiredScore ? 'Proficient' : userScore >= requiredScore - 20 ? 'Moderate Gap' : 'Critical Gap';

    return {
      skill: reqSkill.name,
      category: reqSkill.category,
      levelRequired: reqSkill.level,
      requiredScore,
      userScore,
      gap,
      status,
    };
  });

  const totalRequired = gapAnalysis.reduce((sum, item) => sum + item.requiredScore, 0);
  const totalUser = gapAnalysis.reduce((sum, item) => sum + item.userScore, 0);
  const overallReadiness = Math.round((totalUser / totalRequired) * 100);

  return {
    careerId: career.id,
    careerTitle: career.title,
    overallReadiness: Math.min(100, overallReadiness),
    skills: gapAnalysis,
    summary: {
      proficientCount: gapAnalysis.filter((g) => g.status === 'Proficient').length,
      moderateGapCount: gapAnalysis.filter((g) => g.status === 'Moderate Gap').length,
      criticalGapCount: gapAnalysis.filter((g) => g.status === 'Critical Gap').length,
    },
  };
};
