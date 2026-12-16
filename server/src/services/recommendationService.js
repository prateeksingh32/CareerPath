import { defaultCareers } from '../data/defaultCareers.js';

export const calculateRuleBasedRecommendations = (assessmentData) => {
  const {
    interests = [],
    workStyle = [],
    currentSkills = [],
    targetIndustries = [],
    learningGoals = [],
  } = assessmentData;

  const normalizedInterests = interests.map((i) => i.toLowerCase());
  const normalizedIndustries = targetIndustries.map((ind) => ind.toLowerCase());
  const userSkillMap = new Map();
  currentSkills.forEach((s) => {
    const levelScore = s.level === 'Advanced' ? 1.0 : s.level === 'Intermediate' ? 0.7 : 0.4;
    userSkillMap.set(s.name.toLowerCase(), levelScore);
  });

  const scoredCareers = defaultCareers.map((career) => {
    let score = 30; // base score
    let matchedSkills = [];
    let growthSkills = [];

    // 1. Skill overlap (up to 40 points)
    let totalSkillWeight = 0;
    let earnedSkillWeight = 0;

    career.requiredSkills.forEach((reqSkill) => {
      const lowerReq = reqSkill.name.toLowerCase();
      totalSkillWeight += reqSkill.weight || 0.8;

      let found = false;
      for (const [userSkill, proficiency] of userSkillMap.entries()) {
        if (lowerReq.includes(userSkill) || userSkill.includes(lowerReq)) {
          earnedSkillWeight += (reqSkill.weight || 0.8) * proficiency;
          matchedSkills.push(reqSkill.name);
          found = true;
          break;
        }
      }

      if (!found) {
        growthSkills.push(reqSkill.name);
      }
    });

    if (totalSkillWeight > 0) {
      score += Math.round((earnedSkillWeight / totalSkillWeight) * 40);
    }

    // 2. Keyword & Interest alignment (up to 20 points)
    let interestMatches = 0;
    career.matchKeywords.forEach((kw) => {
      if (normalizedInterests.some((int) => int.includes(kw) || kw.includes(int))) {
        interestMatches++;
      }
    });
    score += Math.min(20, interestMatches * 7);

    // 3. Industry preference (up to 10 points)
    if (normalizedIndustries.some((ind) => career.industry.toLowerCase().includes(ind))) {
      score += 10;
    }

    // Clamp score between 35 and 96
    const finalScore = Math.min(96, Math.max(35, score));

    // Explanation generator
    let explanation = `Shows strong synergy with your interest in ${interests.slice(0, 2).join(' and ') || 'technology and problem solving'}.`;
    if (matchedSkills.length > 0) {
      explanation += ` You already demonstrate foundational knowledge in ${matchedSkills.slice(0, 2).join(', ')}.`;
    }
    if (growthSkills.length > 0) {
      explanation += ` Key growth areas to develop include ${growthSkills.slice(0, 2).join(', ')}.`;
    }

    return {
      careerId: career.id,
      title: career.title,
      industry: career.industry,
      difficulty: career.difficulty,
      matchScore: finalScore,
      matchedSkills,
      growthSkills,
      explanation,
      simulationId: career.simulationId,
    };
  });

  // Sort descending by matchScore
  return scoredCareers.sort((a, b) => b.matchScore - a.matchScore);
};

export const getCareerRecommendations = async (assessmentData) => {
  const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

  // Attempt to call AI microservice if accessible
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1200);

    const res = await fetch(`${aiServiceUrl}/recommend-careers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(assessmentData),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (res.ok) {
      const data = await res.json();
      if (data && data.recommendations && data.recommendations.length > 0) {
        return {
          source: 'fastapi-ai-service',
          recommendations: data.recommendations,
        };
      }
    }
  } catch (err) {
    // Graceful fallback to rule-based engine
  }

  return {
    source: 'deterministic-rule-engine',
    recommendations: calculateRuleBasedRecommendations(assessmentData),
  };
};
