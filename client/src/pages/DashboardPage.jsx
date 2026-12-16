import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dashboardApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Card, Badge, Skeleton, EmptyState } from '../components/UIElements';
import {
  Compass,
  LayoutDashboard,
  CheckCircle2,
  Play,
  ArrowRight,
  TrendingUp,
  Bookmark,
  Sparkles,
  BookOpen,
  Trophy,
  Clock,
  Briefcase
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export const DashboardPage = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await dashboardApi.getOverview();
        if (res.success) {
          setDashboardData(res.dashboard);
        }
      } catch (err) {
        console.error('Failed to load dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-6">
        <Skeleton className="h-10 w-1/3" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-36 w-full" />
          <Skeleton className="h-36 w-full" />
          <Skeleton className="h-36 w-full" />
        </div>
      </div>
    );
  }

  const d = dashboardData || {};
  const nextAction = d.nextAction || {
    title: 'Explore Careers',
    description: 'Begin exploring job descriptions and simulations.',
    link: '/careers',
    ctaText: 'Start Now',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Welcome & Next Suggested Action Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">Student Portal</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Welcome back, {user?.name || d.user?.name || 'Student'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {user?.academicBackground || d.user?.academicBackground || 'Undergraduate Student'}
          </p>
        </div>

        {/* Next Action Pill */}
        <div className="p-4 rounded-2xl bg-brand-50/80 border border-brand-200/80 max-w-md shrink-0 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-700 block">Suggested Next Step</span>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900">{nextAction.title}</h4>
            <p className="text-[11px] text-slate-600 line-clamp-1">{nextAction.description}</p>
          </div>
          <Link
            to={nextAction.link}
            className="px-3.5 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-sm shrink-0 whitespace-nowrap transition"
          >
            {nextAction.ctaText}
          </Link>
        </div>
      </div>

      {/* Top Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Assessment Status */}
        <Card className="p-5 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400">Career Quiz</span>
            <h4 className="text-lg font-bold text-slate-900 mt-1">
              {d.hasCompletedAssessment ? 'Completed ✓' : 'Not Started'}
            </h4>
            <Link
              to="/assessment"
              className="text-xs font-semibold text-brand-600 hover:text-brand-800 mt-1 inline-block"
            >
              {d.hasCompletedAssessment ? 'Review Results' : 'Take 3-Min Quiz'} →
            </Link>
          </div>
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            d.hasCompletedAssessment ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
          }`}>
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </Card>

        {/* Simulations Completed */}
        <Card className="p-5 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400">Workday Simulations</span>
            <h4 className="text-lg font-bold text-slate-900 mt-1">
              {d.recentSimulations?.length || 0} Finished
            </h4>
            <Link to="/simulations" className="text-xs font-semibold text-brand-600 hover:text-brand-800 mt-1 inline-block">
              Try Another Workday →
            </Link>
          </div>
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
            <Play className="w-5 h-5 fill-current" />
          </div>
        </Card>

        {/* Active Roadmap Progress */}
        <Card className="p-5 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400">Learning Path</span>
            <h4 className="text-lg font-bold text-slate-900 mt-1">
              {d.activeRoadmap?.overallProgress || 0}% Complete
            </h4>
            <Link to="/roadmap" className="text-xs font-semibold text-brand-600 hover:text-brand-800 mt-1 inline-block">
              Continue Tasks →
            </Link>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
        </Card>

        {/* Saved Careers */}
        <Card className="p-5 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400">Saved Roles</span>
            <h4 className="text-lg font-bold text-slate-900 mt-1">
              {d.savedCareers?.length || 0} Bookmarked
            </h4>
            <Link to="/careers" className="text-xs font-semibold text-brand-600 hover:text-brand-800 mt-1 inline-block">
              Find Careers →
            </Link>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Bookmark className="w-5 h-5" />
          </div>
        </Card>
      </div>

      {/* Main Grid: Recommended Careers & Skill Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 Cols: Recommended Careers & Recent Activity */}
        <div className="lg:col-span-8 space-y-8">
          {/* Recommended Careers */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Recommended Career Pathways</h3>
                <p className="text-xs text-slate-500">Based on your diagnostic profile and work preferences.</p>
              </div>
              <Link to="/careers" className="text-xs font-semibold text-brand-600 hover:text-brand-800">
                Explore All
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {d.recommendedCareers?.slice(0, 4).map((career, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <Badge variant="brand">{career.industry}</Badge>
                      <span className="text-xs font-bold text-emerald-600 font-mono">{career.matchScore}% Fit</span>
                    </div>
                    <h4 className="font-bold text-slate-900 mt-2 text-base">
                      {career.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{career.explanation}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between">
                    <Link
                      to={`/careers/${career.careerId}`}
                      className="text-xs font-semibold text-brand-600 hover:text-brand-800"
                    >
                      View Details →
                    </Link>
                    {career.simulationId && (
                      <Link
                        to={`/simulations/${career.simulationId}`}
                        className="text-xs font-bold bg-white text-slate-800 hover:bg-brand-50 px-2.5 py-1 rounded-lg border border-slate-200"
                      >
                        Try Sim
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Simulation History */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Simulation Attempts History</h3>
            {d.recentSimulations?.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {d.recentSimulations.map((sim, i) => (
                  <div key={i} className="py-3.5 flex items-center justify-between text-xs sm:text-sm">
                    <div className="space-y-0.5">
                      <span className="font-bold text-slate-900 block">{sim.careerId} Simulation</span>
                      <span className="text-xs text-slate-400">
                        {new Date(sim.completedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`font-mono font-bold ${sim.score >= 70 ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {sim.score}%
                      </span>
                      <Link
                        to={`/skill-gap?careerId=${sim.careerId}`}
                        className="text-xs font-semibold text-brand-600 hover:text-brand-800"
                      >
                        Skill Radar →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Play}
                title="No simulations attempted yet"
                description="Experience a realistic day in the life of a Data Analyst, UI Designer, or Developer."
                action={
                  <Link
                    to="/simulations"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline"
                  >
                    Start your first simulation <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                }
              />
            )}
          </div>
        </div>

        {/* Right 4 Cols: Skill Progress Chart & Saved Careers */}
        <div className="lg:col-span-4 space-y-8">
          {/* Skill Performance Chart */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900">Skill Competency Progress</h3>
            <p className="text-xs text-slate-400">Demonstrated scores vs target threshold (90%).</p>
            <div className="h-56 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={d.skillProgressData || []} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <XAxis dataKey="skill" tick={{ fill: '#64748b', fontSize: 10 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} />
                  <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '11px' }} />
                  <Bar dataKey="score" fill="#2563eb" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <Link
              to="/skill-gap"
              className="text-xs font-semibold text-brand-600 hover:text-brand-800 block text-center pt-2"
            >
              Inspect full radar chart →
            </Link>
          </div>

          {/* Bookmarked Careers */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900">Saved Careers ({d.savedCareers?.length || 0})</h3>
            {d.savedCareers?.length > 0 ? (
              <div className="space-y-2.5">
                {d.savedCareers.map((c) => (
                  <Link
                    key={c.id}
                    to={`/careers/${c.id}`}
                    className="p-3 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-200/60 block transition"
                  >
                    <span className="text-xs font-bold text-slate-900 block">{c.title}</span>
                    <span className="text-[11px] text-slate-500">{c.industry}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">You haven't bookmarked any careers yet. Tap the bookmark icon on any role to save it here.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
