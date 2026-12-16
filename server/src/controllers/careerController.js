import { defaultCareers } from '../data/defaultCareers.js';
import { memoryDB } from '../models/store.js';
import { User } from '../models/User.js';
import { getDbStatus } from '../config/db.js';

export const getCareers = async (req, res, next) => {
  try {
    const { search, industry, difficulty, skill, sortBy } = req.query;

    let careers = [...defaultCareers];

    // Filter by Search Query
    if (search) {
      const q = search.toLowerCase();
      careers = careers.filter((c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.requiredSkills.some((s) => s.name.toLowerCase().includes(q))
      );
    }

    // Filter by Industry
    if (industry && industry !== 'All') {
      careers = careers.filter((c) => c.industry.toLowerCase().includes(industry.toLowerCase()));
    }

    // Filter by Difficulty
    if (difficulty && difficulty !== 'All') {
      careers = careers.filter((c) => c.difficulty.toLowerCase().includes(difficulty.toLowerCase()));
    }

    // Filter by Skill
    if (skill) {
      careers = careers.filter((c) =>
        c.requiredSkills.some((s) => s.name.toLowerCase().includes(skill.toLowerCase()))
      );
    }

    // Sorting
    if (sortBy === 'title') {
      careers.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'difficulty') {
      careers.sort((a, b) => a.difficulty.localeCompare(b.difficulty));
    }

    // Extract unique filter options for UI
    const industries = ['All', ...new Set(defaultCareers.map((c) => c.industry))];
    const difficulties = ['All', 'Beginner', 'Beginner to Intermediate', 'Intermediate', 'Advanced'];

    res.json({
      success: true,
      count: careers.length,
      industries,
      difficulties,
      careers,
    });
  } catch (err) {
    next(err);
  }
};

export const getCareerById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const career = defaultCareers.find((c) => c.id === id);

    if (!career) {
      return res.status(404).json({
        success: false,
        message: `Career '${id}' not found.`,
      });
    }

    res.json({
      success: true,
      career,
    });
  } catch (err) {
    next(err);
  }
};

export const toggleSaveCareer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const { isConnected } = getDbStatus();

    let savedCareers = [];

    if (isConnected) {
      const user = await User.findById(userId);
      if (!user) return res.status(404).json({ success: false, message: 'User not found.' });

      const index = user.savedCareers.indexOf(id);
      if (index > -1) {
        user.savedCareers.splice(index, 1);
      } else {
        user.savedCareers.push(id);
      }
      await user.save();
      savedCareers = user.savedCareers;
    } else {
      const user = await memoryDB.findUserById(userId);
      if (!user) return res.status(404).json({ success: false, message: 'User not found.' });

      user.savedCareers = user.savedCareers || [];
      const index = user.savedCareers.indexOf(id);
      if (index > -1) {
        user.savedCareers.splice(index, 1);
      } else {
        user.savedCareers.push(id);
      }
      savedCareers = user.savedCareers;
    }

    res.json({
      success: true,
      isSaved: savedCareers.includes(id),
      savedCareers,
    });
  } catch (err) {
    next(err);
  }
};

export const compareCareers = async (req, res, next) => {
  try {
    const { ids } = req.query; // comma-separated ids: "data-analyst,software-developer"
    if (!ids) {
      return res.status(400).json({ success: false, message: 'Provide comma-separated career IDs.' });
    }

    const idList = ids.split(',').map((id) => id.trim());
    const matched = defaultCareers.filter((c) => idList.includes(c.id));

    res.json({
      success: true,
      count: matched.length,
      careers: matched,
    });
  } catch (err) {
    next(err);
  }
};
