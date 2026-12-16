import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adminApi } from '../services/api';
import { Card, Badge, Skeleton } from '../components/UIElements';
import {
  ShieldCheck,
  Database,
  Users,
  CheckCircle2,
  Plus,
  Trash2,
  Search,
  BarChart3,
  FileText,
  AlertCircle,
  X
} from 'lucide-react';

const CAREER_OPTIONS = [
  { id: 'software-developer', label: 'Software Developer' },
  { id: 'data-analyst', label: 'Data Analyst' },
  { id: 'ui-ux-designer', label: 'UI/UX Designer' },
  { id: 'digital-marketer', label: 'Digital Marketer' },
  { id: 'project-coordinator', label: 'Project Coordinator' },
];

export const AdminPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Question filters
  const [careerFilter, setCareerFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Create Question Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    careerId: 'software-developer',
    level: 'easy',
    title: '',
    type: 'single-choice',
    instruction: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    explanation: '',
    hint: '',
  });
  const [saving, setSaving] = useState(false);

  const isAdmin = user?.role === 'admin';

  const loadData = async () => {
    if (!isAdmin) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const [statsRes, qRes, subRes] = await Promise.all([
        adminApi.getStats(),
        adminApi.getQuestions({
          ...(careerFilter ? { careerId: careerFilter } : {}),
          ...(levelFilter ? { level: levelFilter } : {}),
          ...(searchQuery ? { search: searchQuery } : {}),
        }),
        adminApi.getSubmissions(),
      ]);
      if (statsRes.success) setStats(statsRes.stats);
      if (qRes.success) setQuestions(qRes.questions || []);
      if (subRes.success) setSubmissions(subRes.submissions || []);
    } catch (err) {
      setError(err.message || 'Failed to load admin data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [isAdmin, careerFilter, levelFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadData();
  };

  const handleDeleteQuestion = async (id) => {
    if (!window.confirm('Delete this question from the CareerPath question bank?')) return;
    try {
      await adminApi.deleteQuestion(id);
      setQuestions((prev) => prev.filter((q) => q.id !== id));
      setStats((prev) => (prev ? { ...prev, totalQuestions: prev.totalQuestions - 1 } : prev));
    } catch (err) {
      setError(err.message || 'Failed to delete question.');
    }
  };

  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const cleanOptions = newQuestion.options.filter((o) => o.trim() !== '');
      const payload = {
        ...newQuestion,
        options: cleanOptions.length ? cleanOptions : ['Option A', 'Option B'],
        correctAnswer: newQuestion.correctAnswer || cleanOptions[0] || 'Option A',
      };
      const res = await adminApi.createQuestion(payload);
      if (res.success && res.question) {
        setQuestions((prev) => [res.question, ...prev]);
        setStats((prev) => (prev ? { ...prev, totalQuestions: prev.totalQuestions + 1 } : prev));
        setShowCreateModal(false);
        setNewQuestion({
          careerId: 'software-developer',
          level: 'easy',
          title: '',
          type: 'single-choice',
          instruction: '',
          options: ['', '', '', ''],
          correctAnswer: '',
          explanation: '',
          hint: '',
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to create question.');
    } finally {
      setSaving(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
          <AlertCircle className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">Admin Access Required</h1>
        <p className="text-sm text-slate-600">
          Your account ({user?.email}) does not have administrator privileges to manage the CareerPath question bank.
        </p>
        <Link
          to="/dashboard"
          className="inline-block px-5 py-2.5 bg-brand-600 text-white text-sm font-bold rounded-xl hover:bg-brand-700 transition"
        >
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">CareerPath Administration</span>
            <h1 className="text-2xl font-extrabold text-slate-900">Platform Management Console</h1>
          </div>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-sm transition"
        >
          <Plus className="w-4 h-4" />
          Add Question
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError('')}><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2">
        {[
          { id: 'overview', label: 'Overview & Stats', icon: BarChart3 },
          { id: 'questions', label: `Question Bank (${questions.length})`, icon: Database },
          { id: 'submissions', label: `Submissions (${submissions.length})`, icon: FileText },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === tab.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
        </div>
      ) : (
        <>
          {activeTab === 'overview' && stats && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase">Total Questions</span>
                    <Database className="w-4 h-4 text-brand-600" />
                  </div>
                  <p className="text-3xl font-extrabold text-slate-900 mt-2">{stats.totalQuestions}</p>
                </Card>
                <Card className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase">Registered Users</span>
                    <Users className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-3xl font-extrabold text-slate-900 mt-2">{stats.totalUsers}</p>
                </Card>
                <Card className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase">Submissions</span>
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  </div>
                  <p className="text-3xl font-extrabold text-slate-900 mt-2">{stats.totalSubmissions}</p>
                </Card>
                <Card className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase">Average Score</span>
                    <BarChart3 className="w-4 h-4 text-amber-600" />
                  </div>
                  <p className="text-3xl font-extrabold text-slate-900 mt-2">{stats.averageScore}%</p>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6 space-y-4">
                  <h3 className="font-bold text-slate-900 text-sm">Questions by Career Track</h3>
                  <div className="space-y-2.5">
                    {Object.entries(stats.careerDistribution || {}).map(([career, count]) => (
                      <div key={career} className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700 capitalize">{career.replace(/-/g, ' ')}</span>
                        <Badge variant="brand">{count} questions</Badge>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card className="p-6 space-y-4">
                  <h3 className="font-bold text-slate-900 text-sm">Questions by Difficulty Level</h3>
                  <div className="space-y-2.5">
                    {Object.entries(stats.levelDistribution || {}).map(([lvl, count]) => (
                      <div key={lvl} className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700 capitalize">{lvl}</span>
                        <Badge variant="success">{count} questions</Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'questions' && (
            <div className="space-y-4">
              <Card className="p-4 flex flex-wrap items-center gap-3">
                <select
                  value={careerFilter}
                  onChange={(e) => setCareerFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
                >
                  <option value="">All Careers</option>
                  {CAREER_OPTIONS.map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
                <select
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
                >
                  <option value="">All Levels</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
                <form onSubmit={handleSearchSubmit} className="flex-1 flex items-center gap-2 min-w-[200px]">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search question title or prompt..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition"
                  >
                    Filter
                  </button>
                </form>
              </Card>

              <div className="space-y-3">
                {questions.map((q) => (
                  <Card key={q.id} className="p-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-mono text-slate-400">{q.id}</span>
                        <Badge variant="brand">{q.careerId}</Badge>
                        <Badge variant="warning">{q.level}</Badge>
                        <Badge>{q.type}</Badge>
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm">{q.title}</h4>
                      <p className="text-xs text-slate-600 line-clamp-2">{q.instruction}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteQuestion(q.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition shrink-0"
                      title="Delete question"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'submissions' && (
            <Card className="p-6">
              {submissions.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">No simulation submissions recorded yet.</p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {submissions.map((sub, idx) => (
                    <div key={sub.id || idx} className="py-3 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-slate-900">{sub.simulationTitle || sub.careerId || 'Simulation'}</p>
                        <p className="text-slate-500">User: {sub.userId} • Level: {sub.level || 'N/A'}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-extrabold text-brand-700">{sub.score}%</span>
                        <p className="text-[11px] text-slate-400">
                          {sub.completedAt ? new Date(sub.completedAt).toLocaleString() : 'Completed'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}
        </>
      )}

      {/* Create Question Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">Add Simulation Question</h3>
              <button onClick={() => setShowCreateModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateQuestion} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Career</label>
                  <select
                    value={newQuestion.careerId}
                    onChange={(e) => setNewQuestion({ ...newQuestion, careerId: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  >
                    {CAREER_OPTIONS.map((c) => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Level</label>
                  <select
                    value={newQuestion.level}
                    onChange={(e) => setNewQuestion({ ...newQuestion, level: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Task Title</label>
                <input
                  required
                  value={newQuestion.title}
                  onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                  placeholder="e.g., Fix Cart Subtotal Rounding"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Question Prompt</label>
                <textarea
                  required
                  rows={3}
                  value={newQuestion.instruction}
                  onChange={(e) => setNewQuestion({ ...newQuestion, instruction: e.target.value })}
                  placeholder="Describe the CareerPath scenario and question..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Answer Options (first 2 required)</label>
                <div className="space-y-1.5">
                  {newQuestion.options.map((opt, idx) => (
                    <input
                      key={idx}
                      required={idx < 2}
                      value={opt}
                      onChange={(e) => {
                        const updated = [...newQuestion.options];
                        updated[idx] = e.target.value;
                        setNewQuestion({ ...newQuestion, options: updated });
                      }}
                      placeholder={`Option ${idx + 1}`}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200"
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Correct Answer (exact match to one option)</label>
                <input
                  required
                  value={newQuestion.correctAnswer}
                  onChange={(e) => setNewQuestion({ ...newQuestion, correctAnswer: e.target.value })}
                  placeholder="Exact text of the correct option"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Explanation</label>
                <input
                  value={newQuestion.explanation}
                  onChange={(e) => setNewQuestion({ ...newQuestion, explanation: e.target.value })}
                  placeholder="Why this answer is correct..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Create Question'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
