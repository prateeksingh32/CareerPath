import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { skillGapApi } from '../services/api';
import { Card, Badge, Skeleton } from '../components/UIElements';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';
import {
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  RotateCcw,
  BookOpen,
  HelpCircle,
  Lightbulb
} from 'lucide-react';

export const SkillGapPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCareerId = searchParams.get('careerId') || 'data-analyst';

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  const careerOptions = [
    { id: 'data-analyst', title: 'Data Analyst' },
    { id: 'ui-ux-designer', title: 'UI/UX Designer' },
    { id: 'software-developer', title: 'Software Developer' },
    { id: 'cybersecurity-analyst', title: 'Cybersecurity Defender' },
    { id: 'digital-marketer', title: 'Digital Marketer' },
    { id: 'project-manager', title: 'Project Coordinator' },
  ];

  useEffect(() => {
    const fetchAnalysis = async () => {
      setLoading(true);
      try {
        const res = await skillGapApi.getAnalysis(selectedCareerId);
        if (res.success) {
          setAnalysis(res.analysis);
        }
      } catch (err) {
        console.error('Failed to load skill gap analysis:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [selectedCareerId]);

  const handleCareerChange = (newCareerId) => {
    setSearchParams({ careerId: newCareerId });
  };

  const radarData = analysis?.skills?.map((s) => ({
    subject: s.skill.length > 18 ? `${s.skill.substring(0, 16)}...` : s.skill,
    'Your Skills': s.userScore,
    'Target Standard': s.requiredScore,
    fullMark: 100,
  })) || [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="brand">Your Skill Match</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Skills You Have vs. Skills You Need
          </h1>
          <p className="text-slate-600 mt-2 text-sm sm:text-base max-w-2xl leading-relaxed">
            See where you are already strong and discover the exact skills to learn next to land a role in{' '}
            <strong className="text-slate-900">{analysis?.careerTitle || 'your chosen career'}</strong>.
          </p>
        </div>

        {/* Career Selector Dropdown */}
        <div className="shrink-0">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Comparing against:
          </label>
          <select
            value={selectedCareerId}
            onChange={(e) => handleCareerChange(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            {careerOptions.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-80 w-full" />
        </div>
      ) : analysis ? (
        <div className="space-y-8">
          {/* Readiness Summary Banner */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            <div className="md:col-span-1 text-center md:text-left border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 md:pr-6">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                Overall Career Readiness
              </span>
              <div className="text-4xl font-extrabold text-brand-700 mt-1">
                {analysis.overallReadiness}%
              </div>
              <span className="text-xs text-slate-500 block mt-1">
                For {analysis.careerTitle}
              </span>
            </div>

            <div className="md:col-span-3 grid grid-cols-3 gap-4 text-center">
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-100">
                <span className="text-2xl font-bold text-emerald-700">{analysis.summary.proficientCount}</span>
                <span className="text-xs text-emerald-800 font-bold block mt-0.5">Ready to Go! ⭐</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-100">
                <span className="text-2xl font-bold text-amber-700">{analysis.summary.moderateGapCount}</span>
                <span className="text-xs text-amber-800 font-bold block mt-0.5">Good Start 👍</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-100">
                <span className="text-2xl font-bold text-purple-700">{analysis.summary.criticalGapCount}</span>
                <span className="text-xs text-purple-800 font-bold block mt-0.5">Skills to Learn 🚀</span>
              </div>
            </div>
          </div>

          {/* Visual Charts: Radar & Bar Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Radar Chart */}
            <Card className="p-6 sm:p-8">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base font-bold text-slate-900">
                  Skill Shape (Radar Chart)
                </h3>
                <span className="text-[11px] text-slate-400">Blue = You, Gray = Target</span>
              </div>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                The closer your blue shape reaches the outer circle, the more prepared you are for this job.
              </p>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" />
                    <Radar name="Your Skills" dataKey="Your Skills" stroke="#2563eb" fill="#3b82f6" fillOpacity={0.4} />
                    <Radar name="Target Standard" dataKey="Target Standard" stroke="#94a3b8" fill="#cbd5e1" fillOpacity={0.2} />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Bar Chart Comparison */}
            <Card className="p-6 sm:p-8">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base font-bold text-slate-900">
                  Side-by-Side Comparison
                </h3>
                <span className="text-[11px] text-slate-400">Skill by skill scores</span>
              </div>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                Compare your current demonstrated level (blue) directly with the typical hiring expectation (gray).
              </p>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={radarData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                    <XAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 10 }} interval={0} angle={-15} textAnchor="end" />
                    <YAxis domain={[0, 100]} tick={{ fill: '#475569', fontSize: 10 }} />
                    <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
                    <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                    <Bar dataKey="Your Skills" fill="#2563eb" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Target Standard" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* Simple Breakdown Table */}
          <Card className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  What Skills to Focus on Next
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Follow your tailored learning path to quickly level up the skills with growth gaps.
                </p>
              </div>
              <Link
                to={`/roadmap?careerId=${selectedCareerId}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-sm transition"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Open Learning Path <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400">
                    <th className="pb-3 font-semibold">Skill</th>
                    <th className="pb-3 font-semibold">Category</th>
                    <th className="pb-3 font-semibold">Target Level</th>
                    <th className="pb-3 font-semibold">Your Score</th>
                    <th className="pb-3 font-semibold">How You're Doing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {analysis.skills?.map((item, idx) => {
                    const friendlyStatus =
                      item.status === 'Proficient'
                        ? 'Ready to Go! ⭐'
                        : item.status === 'Moderate Gap'
                        ? 'Good Start 👍'
                        : 'Skill to Learn 🚀';

                    return (
                      <tr key={idx} className="hover:bg-slate-50/50">
                        <td className="py-3 font-bold text-slate-900">{item.skill}</td>
                        <td className="py-3 text-slate-500">{item.category}</td>
                        <td className="py-3 text-slate-700 font-medium">{item.levelRequired}</td>
                        <td className="py-3 font-mono font-bold text-slate-900">{item.userScore}%</td>
                        <td className="py-3">
                          <span className={`inline-flex text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            item.status === 'Proficient'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : item.status === 'Moderate Gap'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-purple-50 text-purple-700 border border-purple-200'
                          }`}>
                            {friendlyStatus}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
};
