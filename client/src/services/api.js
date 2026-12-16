const rawApiUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');
const API_BASE_URL = rawApiUrl
  ? (rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`)
  : '/api';

export const getAuthToken = () => localStorage.getItem('careerpath_token');
export const setAuthToken = (token) => {
  if (token) localStorage.setItem('careerpath_token', token);
  else localStorage.removeItem('careerpath_token');
};

const request = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const text = await response.text();
    let data = {};
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { message: text };
      }
    }

    if (!response.ok) {
      throw new Error(data.message || `Request failed with status ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error(`[API Call Failed: ${endpoint}]`, error.message);
    throw error;
  }
};

// Auth API
export const authApi = {
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (userData) => request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  getMe: () => request('/auth/me'),
  updateProfile: (profileData) => request('/auth/profile', { method: 'PUT', body: JSON.stringify(profileData) }),
  forgotPassword: (email) => request('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),
};

// Careers API
export const careersApi = {
  getCareers: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/careers${query ? `?${query}` : ''}`);
  },
  getCareerById: (id) => request(`/careers/${id}`),
  compareCareers: (ids) => request(`/careers/compare?ids=${ids.join(',')}`),
  toggleSaveCareer: (id) => request(`/careers/${id}/save`, { method: 'POST' }),
};

// Assessment API
export const assessmentApi = {
  submit: (assessmentData) => request('/assessments/submit', { method: 'POST', body: JSON.stringify(assessmentData) }),
  getLatest: () => request('/assessments/latest'),
};

// Simulations API
export const simulationsApi = {
  getSimulations: () => request('/simulations'),
  getSimulationById: (id) => request(`/simulations/${id}`),
  submitAttempt: (id, answers) => request(`/simulations/${id}/attempt`, { method: 'POST', body: JSON.stringify({ answers }) }),
  getMyAttempts: () => request('/simulations/my-attempts'),
  
  // CareerPath 150-Question Bank by Career & Level
  getLevelQuestions: (careerId, level) => request(`/simulations/career/${careerId}/level/${level}`),
  submitLevelAttempt: (careerId, level, answers) => request(`/simulations/career/${careerId}/level/${level}/submit`, {
    method: 'POST',
    body: JSON.stringify({ answers })
  }),
  evaluateQuestion: (questionId, answer) => request('/simulations/evaluate-question', {
    method: 'POST',
    body: JSON.stringify({ questionId, answer })
  }),
  saveProgress: (progressData) => request('/simulations/save-progress', {
    method: 'POST',
    body: JSON.stringify(progressData)
  }),
  getProgress: (careerId, level) => request(`/simulations/progress/${careerId}/${level}`),
};

// Admin API
export const adminApi = {
  getQuestions: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/admin/questions${query ? `?${query}` : ''}`);
  },
  createQuestion: (questionData) => request('/admin/questions', {
    method: 'POST',
    body: JSON.stringify(questionData)
  }),
  updateQuestion: (id, updateData) => request(`/admin/questions/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updateData)
  }),
  deleteQuestion: (id) => request(`/admin/questions/${id}`, { method: 'DELETE' }),
  getSubmissions: () => request('/admin/submissions'),
  getStats: () => request('/admin/stats'),
};

// Skill Gap API
export const skillGapApi = {
  getAnalysis: (careerId) => request(`/skill-gap?careerId=${careerId}`),
};

// Roadmap API
export const roadmapApi = {
  getRoadmap: (careerId) => request(`/roadmaps?careerId=${careerId}`),
  toggleMilestone: (milestoneId, careerId) => request(`/roadmaps/toggle/${milestoneId}`, { method: 'POST', body: JSON.stringify({ careerId }) }),
  recalculate: (careerId, skillGaps) => request('/roadmaps/recalculate', { method: 'POST', body: JSON.stringify({ careerId, skillGaps }) }),
};

// Dashboard API
export const dashboardApi = {
  getOverview: () => request('/dashboard/overview'),
};

// External Career Data API
export const externalApi = {
  getData: (careerId) => request(`/external-data/${careerId}`),
};
