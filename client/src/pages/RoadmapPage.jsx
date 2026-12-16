import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { roadmapApi } from '../services/api';
import { Card, Badge, Skeleton } from '../components/UIElements';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Sparkles,
  RotateCcw,
  CheckSquare,
  Square,
  ArrowRight,
  Layers,
  ChevronRight
} from 'lucide-react';

export const RoadmapPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCareerId = searchParams.get('careerId') || 'data-analyst';

  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recalculating, setRecalculating] = useState(false);

  const careerOptions = [
    { id: 'data-analyst', title: 'Data Analyst' },
    { id: 'ui-ux-designer', title: 'UI/UX Designer' },
    { id: 'software-developer', title: 'Software Developer' },
  ];

  useEffect(() => {
    fetchRoadmap();
  }, [selectedCareerId]);

  const fetchRoadmap = async () => {
    setLoading(true);
    try {
      const res = await roadmapApi.getRoadmap(selectedCareerId);
      if (res.success) {
        setRoadmap(res.roadmap);
      }
    } catch (err) {
      console.error('Failed to load roadmap:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleMilestone = async (milestoneId) => {
    try {
      const res = await roadmapApi.toggleMilestone(milestoneId, selectedCareerId);
      if (res.success) {
        setRoadmap(res.roadmap);
      }
    } catch (err) {
      console.error('Failed to toggle milestone:', err);
    }
  };

  const handleRecalculate = async () => {
    setRecalculating(true);
    try {
      const res = await roadmapApi.recalculate(selectedCareerId, []);
      if (res.success) {
        setRoadmap(res.roadmap);
      }
    } catch (err) {
      console.error('Failed to recalculate roadmap:', err);
    } finally {
      setRecalculating(false);
    }
  };

  const completedCount = roadmap?.milestones?.filter((m) => m.completed).length || 0;
  const totalCount = roadmap?.milestones?.length || 1;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="brand">Your Learning Path</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Step-by-Step Study Roadmap
          </h1>
          <p className="text-slate-600 mt-2 text-sm sm:text-base max-w-xl leading-relaxed">
            Step-by-step milestones to help you learn the skills you need at your own pace with free tutorials and mini-projects.
          </p>
        </div>

        {/* Career Selector, Print & Recalculate */}
        <div className="flex items-center gap-3 shrink-0">
          <select
            value={selectedCareerId}
            onChange={(e) => setSearchParams({ careerId: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            {careerOptions.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>

          <button
            onClick={() => window.print()}
            title="Print or save this checklist as PDF"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition flex items-center gap-1.5"
          >
            <span>Print Plan</span>
          </button>

          <button
            onClick={handleRecalculate}
            disabled={recalculating}
            title="Refresh roadmap milestones"
            className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-brand-600 transition"
          >
            <RotateCcw className={`w-4 h-4 ${recalculating ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      ) : roadmap ? (
        <div className="space-y-8">
          {/* Progress Overview Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Track: {roadmap.careerTitle}
              </span>
              <h3 className="text-xl font-bold text-slate-900">
                {completedCount} of {totalCount} Milestones Completed
              </h3>
              <p className="text-xs text-slate-500">{roadmap.description}</p>
            </div>

            <div className="w-full sm:w-56 space-y-2 shrink-0">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Pathway Progress</span>
                <span className="text-brand-700">{progressPercent}%</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-brand-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Connected Milestones List */}
          <div className="space-y-6">
            {roadmap.milestones?.map((milestone, idx) => {
              const isDone = milestone.completed;
              return (
                <Card
                  key={milestone.id || idx}
                  className={`p-6 sm:p-8 transition-all ${
                    isDone ? 'bg-slate-50/70 border-slate-200' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Checkbox Button */}
                    <button
                      onClick={() => handleToggleMilestone(milestone.id)}
                      className="mt-1 text-slate-400 hover:text-brand-600 transition shrink-0"
                      title={isDone ? 'Mark as incomplete' : 'Mark as complete'}
                    >
                      {isDone ? (
                        <CheckSquare className="w-6 h-6 text-emerald-600 fill-emerald-50" />
                      ) : (
                        <Square className="w-6 h-6 hover:text-brand-600" />
                      )}
                    </button>

                    <div className="space-y-4 flex-1">
                      {/* Milestone Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-brand-700 uppercase tracking-wider">
                              Milestone {idx + 1}
                            </span>
                            <Badge variant={isDone ? 'success' : 'brand'}>
                              {milestone.skill}
                            </Badge>
                            {milestone.priority === 'High Priority' && (
                              <Badge variant="warning">High Priority Gap</Badge>
                            )}
                          </div>
                          <h4 className={`text-lg font-bold mt-1 ${
                            isDone ? 'line-through text-slate-400' : 'text-slate-900'
                          }`}>
                            {milestone.title}
                          </h4>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold bg-slate-100 px-2.5 py-1 rounded-full self-start">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{milestone.estimatedEffort}</span>
                        </div>
                      </div>

                      {/* Learning Objective */}
                      <p className="text-sm text-slate-600 leading-relaxed">
                        <strong>Objective:</strong> {milestone.learningObjective}
                      </p>

                      {/* Practice Activity */}
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs text-slate-700">
                        <strong className="text-slate-900 block mb-1">Authentic Practice Task:</strong>
                        {milestone.practiceActivity}
                      </div>

                      {/* Recommended Resource link */}
                      {milestone.resource && (
                        <div className="pt-2 flex items-center justify-between">
                          <a
                            href={milestone.resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:text-brand-800 group"
                          >
                            <span>Resource: {milestone.resource.title}</span>
                            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                          </a>

                          {milestone.resource.free && (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                              Free Open Educational Material
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
};
