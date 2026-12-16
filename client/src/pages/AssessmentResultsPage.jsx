import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { assessmentApi } from '../services/api';
import { Card, Badge, Skeleton } from '../components/UIElements';
import {
  Sparkles,
  Trophy,
  ArrowRight,
  Play,
  RotateCcw,
  CheckCircle2,
  TrendingUp,
  BrainCircuit,
  Compass
} from 'lucide-react';

export const AssessmentResultsPage = () => {
  const location = useLocation();
  const [recommendations, setRecommendations] = useState(location.state?.recommendations || []);
  const [engineUsed, setEngineUsed] = useState(location.state?.engineUsed || 'deterministic-rule-engine');
  const [loading, setLoading] = useState(!recommendations.length);

  useEffect(() => {
    if (!recommendations.length) {
      const fetchLatest = async () => {
        try {
          const res = await assessmentApi.getLatest();
          if (res.success && res.assessment) {
            setRecommendations(res.assessment.recommendations || []);
            setEngineUsed(res.assessment.engineUsed || 'rule-based');
          }
        } catch (err) {
          console.error('Failed to load assessment results:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchLatest();
    }
  }, [recommendations]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!recommendations.length) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">No Assessment Found</h2>
        <p className="text-slate-500 text-sm">
          Take our 3-minute diagnostic assessment to receive personalized career alignment suggestions.
        </p>
        <Link
          to="/assessment"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand-600 text-white font-bold text-xs rounded-xl"
        >
          Take Assessment
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-brand-900 to-navy-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30">
          <BrainCircuit className="w-3.5 h-3.5" />
          <span>Evaluation Engine: {engineUsed.includes('ai') ? 'FastAPI Scikit-Learn TF-IDF Recommender' : 'Competency Rule Engine'}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Your Personalized Career Matches
        </h1>
        <p className="text-brand-100 text-sm sm:text-base max-w-2xl leading-relaxed">
          Based on your interests, problem-solving preferences, and current skills, we have ranked potential career pathways for your exploration.
        </p>
      </div>

      {/* Career Recommendations List */}
      <div className="space-y-6">
        {recommendations.map((rec, index) => {
          const isTopMatch = index === 0;
          return (
            <Card
              key={rec.careerId || index}
              className={`p-6 sm:p-8 relative ${
                isTopMatch ? 'ring-2 ring-brand-500 border-transparent shadow-lg' : ''
              }`}
            >
              {isTopMatch && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-brand-600 text-white text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5" />
                  #1 Recommended Fit
                </div>
              )}

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      #{index + 1}
                    </span>
                    <Badge variant="brand">{rec.industry}</Badge>
                    <Badge variant={rec.difficulty === 'Beginner' ? 'success' : 'slate'}>
                      {rec.difficulty}
                    </Badge>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900">
                    <Link to={`/careers/${rec.careerId}`} className="hover:text-brand-600 transition">
                      {rec.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {rec.explanation}
                  </p>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                    {/* Matched skills */}
                    <div>
                      <span className="text-xs font-bold text-emerald-700 block mb-1.5 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Existing Transferable Skills:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {rec.matchedSkills?.length > 0 ? (
                          rec.matchedSkills.map((sk, i) => (
                            <span key={i} className="text-xs bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-md border border-emerald-200 font-medium">
                              {sk}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400 italic">Foundational entry-level potential</span>
                        )}
                      </div>
                    </div>

                    {/* Growth skills */}
                    <div>
                      <span className="text-xs font-bold text-amber-700 block mb-1.5 flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5 text-amber-600" />
                        Target Growth Areas:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {rec.growthSkills?.slice(0, 3).map((sk, i) => (
                          <span key={i} className="text-xs bg-amber-50 text-amber-800 px-2.5 py-0.5 rounded-md border border-amber-200 font-medium">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Score & CTAs */}
                <div className="flex md:flex-col items-center justify-between md:justify-center gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-8 shrink-0">
                  <div className="text-center">
                    <div className="text-3xl font-extrabold text-brand-700">
                      {rec.matchScore}%
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Compatibility
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 w-full">
                    {rec.simulationId ? (
                      <Link
                        to={`/simulations/${rec.simulationId}`}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-sm transition"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Try Simulation
                      </Link>
                    ) : null}

                    <Link
                      to={`/careers/${rec.careerId}`}
                      className="inline-flex items-center justify-center gap-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition"
                    >
                      View Blueprint <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="text-center pt-4">
        <Link
          to="/assessment"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Retake Diagnostic Assessment
        </Link>
      </div>
    </div>
  );
};
