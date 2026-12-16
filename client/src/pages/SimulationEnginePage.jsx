import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { simulationsApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Card, Badge, Skeleton } from '../components/UIElements';
import DeveloperWorkspace from '../components/workspaces/DeveloperWorkspace';
import DataAnalystWorkspace from '../components/workspaces/DataAnalystWorkspace';
import DesignerWorkspace from '../components/workspaces/DesignerWorkspace';
import MarketerWorkspace from '../components/workspaces/MarketerWorkspace';
import ProjectCoordinatorWorkspace from '../components/workspaces/ProjectCoordinatorWorkspace';
import {
  Play,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Trophy,
  BarChart2,
  Compass,
  Code2,
  Lightbulb,
  Award,
  Download,
  Share2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Bookmark,
  RefreshCw,
  Check,
  X
} from 'lucide-react';

export const SimulationEnginePage = () => {
  const params = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  // Normalize parameters: either /simulations/:careerId/:level or /simulations/:id
  let careerId = params.careerId;
  let level = params.level || 'easy';

  if (!careerId && params.id) {
    if (params.id.startsWith('sim-')) {
      const parts = params.id.replace('sim-', '').split('-');
      // Could be sim-software-developer or sim-software-developer-medium
      if (['easy', 'medium', 'hard'].includes(parts[parts.length - 1])) {
        level = parts.pop();
        careerId = parts.join('-');
      } else {
        careerId = parts.join('-');
        level = 'easy';
      }
    } else {
      careerId = params.id;
    }
  }

  const [loading, setLoading] = useState(true);
  const [levelData, setLevelData] = useState(null);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { [questionId]: answerValue }
  const [questionFeedback, setQuestionFeedback] = useState({}); // { [questionId]: { isCorrect, explanation, hint } }
  const [showHint, setShowHint] = useState(false);
  const [showConcept, setShowConcept] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState(null);
  const [showCertificate, setShowCertificate] = useState(false);

  // Matching pair interaction state
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState({}); // { [leftId]: rightText }

  // Ordering interaction state
  const [orderedItems, setOrderedItems] = useState([]);

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const res = await simulationsApi.getLevelQuestions(careerId, level);
        if (res.success) {
          setLevelData(res);
          // Try to restore saved progress
          if (isAuthenticated) {
            try {
              const progRes = await simulationsApi.getProgress(careerId, level);
              if (progRes.success && progRes.progress) {
                setAnswers(progRes.progress.savedAnswers || {});
                if (progRes.progress.lastActiveTask && progRes.progress.lastActiveTask > 1) {
                  setCurrentTaskIndex(Math.min(progRes.progress.lastActiveTask - 1, res.questions.length - 1));
                }
              }
            } catch (pErr) {
              // Ignore progress restoration error
            }
          }
        }
      } catch (err) {
        console.error('Failed to load level questions:', err);
      } finally {
        setLoading(false);
      }
    };

    if (careerId) {
      fetchQuestions();
    }
  }, [careerId, level, isAuthenticated]);

  const currentQuestion = levelData?.questions?.[currentTaskIndex];

  // Initialize ordering state when question changes
  useEffect(() => {
    if (currentQuestion?.type === 'ordering' && currentQuestion?.orderingItems) {
      // Check if user already ordered, otherwise shuffle/load initial
      const existing = answers[currentQuestion.id];
      if (existing && Array.isArray(existing)) {
        const mapped = existing.map((id) => currentQuestion.orderingItems.find((item) => item.id === id)).filter(Boolean);
        setOrderedItems(mapped);
      } else {
        // Initial copy
        setOrderedItems([...currentQuestion.orderingItems]);
      }
    }
    setShowHint(false);
    setShowConcept(true);
  }, [currentTaskIndex, currentQuestion]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-96" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  if (!levelData || !levelData.questions || levelData.questions.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-800">Simulation Track Not Found</h2>
        <p className="text-slate-600">
          We could not load tasks for <span className="font-semibold">{careerId}</span> at level <span className="font-semibold">{level}</span>.
        </p>
        <Link to="/simulations" className="inline-block px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium shadow">
          Back to Career Tracks
        </Link>
      </div>
    );
  }

  const totalTasks = levelData.questions.length;
  const progressPercent = Math.round(((currentTaskIndex + 1) / totalTasks) * 100);
  const currentAnswer = answers[currentQuestion?.id];
  const currentFeedback = questionFeedback[currentQuestion?.id];

  // Answer selection handlers
  const handleSelectOption = (optionId) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
    // Clear previous feedback so user can re-check
    setQuestionFeedback((prev) => {
      const copy = { ...prev };
      delete copy[currentQuestion.id];
      return copy;
    });
  };

  const handleToggleMultiSelect = (optionId) => {
    const prevSelected = Array.isArray(currentAnswer) ? currentAnswer : [];
    const nextSelected = prevSelected.includes(optionId)
      ? prevSelected.filter((id) => id !== optionId)
      : [...prevSelected, optionId];
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: nextSelected }));
  };

  const handleMoveOrderItem = (index, direction) => {
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= orderedItems.length) return;
    const newItems = [...orderedItems];
    const temp = newItems[index];
    newItems[index] = newItems[nextIndex];
    newItems[nextIndex] = temp;
    setOrderedItems(newItems);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: newItems.map((item) => item.id)
    }));
  };

  const handlePairSelection = (leftId, rightText) => {
    const updated = { ...matchedPairs, [leftId]: rightText };
    setMatchedPairs(updated);
    // Format for server evaluation
    const pairsArray = Object.entries(updated).map(([id, selectedRight]) => ({ id, selectedRight }));
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: pairsArray }));
  };

  // Immediate Question Verification
  const handleCheckAnswer = async () => {
    if (!currentAnswer) return;
    try {
      const res = await simulationsApi.evaluateQuestion(currentQuestion.id, currentAnswer);
      if (res.success) {
        setQuestionFeedback((prev) => ({
          ...prev,
          [currentQuestion.id]: res
        }));
        // Auto-save progress
        if (isAuthenticated) {
          simulationsApi.saveProgress({
            careerId,
            level,
            levelNumber: levelData.levelNumber,
            lastActiveTask: currentTaskIndex + 1,
            answers
          }).catch(() => {});
        }
      }
    } catch (err) {
      console.error('Failed to verify answer:', err);
    }
  };

  // Next / Previous navigation
  const handleNextTask = () => {
    if (currentTaskIndex < totalTasks - 1) {
      setCurrentTaskIndex(currentTaskIndex + 1);
    }
  };

  const handlePrevTask = () => {
    if (currentTaskIndex > 0) {
      setCurrentTaskIndex(currentTaskIndex - 1);
    }
  };

  // Submit full level for rubric scoring
  const handleSubmitLevel = async () => {
    setIsSubmitting(true);
    try {
      const res = await simulationsApi.submitLevelAttempt(careerId, level, answers);
      if (res.success) {
        setEvaluationResult(res.evaluation);
      }
    } catch (err) {
      console.error('Failed to submit simulation level:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Render Career Workspace
  const renderWorkspace = () => {
    switch (careerId) {
      case 'software-developer':
        return <DeveloperWorkspace question={currentQuestion} />;
      case 'data-analyst':
        return <DataAnalystWorkspace question={currentQuestion} />;
      case 'ui-ux-designer':
        return <DesignerWorkspace question={currentQuestion} />;
      case 'digital-marketer':
        return <MarketerWorkspace question={currentQuestion} />;
      case 'project-coordinator':
        return <ProjectCoordinatorWorkspace question={currentQuestion} />;
      default:
        return null;
    }
  };

  // ==========================================================================
  // RESULTS VIEW (LEVEL COMPLETION)
  // ==========================================================================
  if (evaluationResult) {
    const passed = evaluationResult.passed;
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8 font-sans">
        {/* Certificate Modal */}
        {showCertificate && (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl border-4 border-indigo-100 text-center space-y-6 relative">
              <button
                onClick={() => setShowCertificate(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full bg-slate-100"
              >
                ✕
              </button>
              <div className="w-16 h-16 bg-gradient-to-tr from-amber-400 to-amber-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-amber-500/30 text-white">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase">CareerPath Career Simulation Platform</span>
                <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Certificate of Competency</h2>
                <p className="text-sm text-slate-500 mt-1">This certifies that</p>
                <p className="text-2xl font-bold text-indigo-900 mt-1">{user?.name || 'CareerPath Fellow'}</p>
                <p className="text-sm text-slate-600 max-w-md mx-auto mt-2">
                  has successfully demonstrated practical workplace problem-solving in the
                  <span className="font-bold text-slate-800"> {evaluationResult.careerTitle} ({evaluationResult.level.toUpperCase()} LEVEL) </span>
                  simulation on the CareerPath e-commerce project.
                </p>
              </div>
              <div className="flex justify-between items-center border-t border-b border-slate-100 py-3 text-xs text-slate-500">
                <span>Verified Score: <strong className="text-emerald-600">{evaluationResult.score}%</strong></span>
                <span>Date: {new Date().toLocaleDateString()}</span>
                <span>Credential ID: SS-{Date.now().toString().slice(-6)}</span>
              </div>
              <div className="flex justify-center space-x-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow hover:bg-indigo-700 transition flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Print or Save PDF</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Results Header Card */}
        <div className={`p-8 rounded-3xl border shadow-xl text-center space-y-4 ${passed ? 'bg-gradient-to-b from-emerald-50 to-white border-emerald-200' : 'bg-gradient-to-b from-amber-50 to-white border-amber-200'}`}>
          <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto shadow-lg text-white ${passed ? 'bg-emerald-600 shadow-emerald-600/30' : 'bg-amber-600 shadow-amber-600/30'}`}>
            {passed ? <Trophy className="w-10 h-10" /> : <RotateCcw className="w-10 h-10" />}
          </div>
          <div>
            <span className="text-xs font-bold tracking-wider uppercase text-slate-500">
              {evaluationResult.careerTitle} • Level {evaluationResult.levelNumber} ({evaluationResult.level})
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 mt-1">
              {passed ? 'Level Completed Successfully!' : 'Great Effort! Practice & Retry'}
            </h1>
            <p className="text-sm text-slate-600 max-w-lg mx-auto mt-2">
              {passed
                ? 'You demonstrated solid competence solving realistic CareerPath e-commerce challenges across all 5 evaluation rubrics.'
                : 'You are developing real professional instincts. Review the task explanations below and retry to unlock the next level.'}
            </p>
          </div>

          <div className="flex items-center justify-center space-x-6 py-4">
            <div className="text-center">
              <span className="text-3xl font-extrabold text-slate-900 font-mono">{evaluationResult.score}%</span>
              <span className="text-xs text-slate-500 block">Weighted Score</span>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="text-center">
              <span className="text-3xl font-extrabold text-emerald-600 font-mono">{evaluationResult.correctCount}/{evaluationResult.totalCount}</span>
              <span className="text-xs text-slate-500 block">Tasks Solved</span>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="text-center">
              <span className="text-3xl font-extrabold text-indigo-600 font-mono">+{evaluationResult.score * 10}</span>
              <span className="text-xs text-slate-500 block">Points Earned</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {passed && (
              <button
                onClick={() => setShowCertificate(true)}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition flex items-center space-x-2"
              >
                <Award className="w-4 h-4" />
                <span>View Certificate of Achievement</span>
              </button>
            )}
            <button
              onClick={() => {
                setEvaluationResult(null);
                setCurrentTaskIndex(0);
              }}
              className="px-5 py-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl transition"
            >
              Retry Simulation
            </button>
            <Link
              to="/dashboard"
              className="px-5 py-3 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl transition"
            >
              Return to Dashboard
            </Link>
          </div>
        </div>

        {/* 5-Category Rubric Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-800 text-lg flex items-center space-x-2">
            <BarChart2 className="w-5 h-5 text-indigo-600" />
            <span>Official Assessment Rubric Breakdown</span>
          </h3>
          <p className="text-xs text-slate-500">
            Scores are weighted according to the CareerPath professional competency framework.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
            {[
              { key: 'knowledge', label: 'Knowledge & Concepts', weight: '20%' },
              { key: 'decision', label: 'Workplace Decisions', weight: '25%' },
              { key: 'practical', label: 'Practical Activities', weight: '30%' },
              { key: 'problem-solving', label: 'Problem Solving', weight: '15%' },
              { key: 'completion', label: 'Task Completion', weight: '10%' },
            ].map((rub) => {
              const rData = evaluationResult.rubricBreakdown?.[rub.key];
              const score = rData ? rData.score : 80;
              return (
                <div key={rub.key} className="p-4 rounded-xl border border-slate-100 bg-slate-50/60 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700">{rub.label}</span>
                    <span className="text-[10px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded font-mono">{rub.weight}</span>
                  </div>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-2xl font-extrabold text-slate-900 font-mono">{score}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${score >= 70 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Skills Mastered vs Growth Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h4 className="font-bold text-slate-800 text-sm flex items-center space-x-2 text-emerald-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Skills Demonstrated & Mastered</span>
            </h4>
            <div className="space-y-2">
              {evaluationResult.skillsMastered?.length ? (
                evaluationResult.skillsMastered.map((s, i) => (
                  <div key={i} className="flex justify-between items-center text-xs p-2 rounded bg-emerald-50 text-emerald-900 font-medium">
                    <span>{s.skill}</span>
                    <span className="font-mono font-bold text-emerald-700">{s.percentage}%</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500 italic">Complete more tasks correctly to unlock mastered skill badges.</p>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h4 className="font-bold text-slate-800 text-sm flex items-center space-x-2 text-indigo-700">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Recommended Next Steps</span>
            </h4>
            <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-950 space-y-2">
              <p className="font-semibold">{evaluationResult.recommendedNextActivity}</p>
              <p className="text-indigo-800 text-[11px] leading-relaxed">
                Connect your progress to the interactive Learning Roadmap to continue developing professional competencies across the CareerPath e-commerce project.
              </p>
              <Link
                to="/roadmap"
                className="inline-flex items-center space-x-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 pt-1"
              >
                <span>Open Personalized Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // ACTIVE QUESTION INTERFACE
  // ==========================================================================
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6 font-sans">
      {/* Top Breadcrumb & Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3">
          <Link to="/simulations" className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 transition">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-slate-900 text-base">{levelData.careerTitle}</span>
              <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                Level {levelData.levelNumber}: {levelData.level}
              </span>
            </div>
            <p className="text-xs text-slate-500">CareerPath E-Commerce Project Simulation</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="text-right">
            <span className="text-xs font-bold text-slate-800">Task {currentTaskIndex + 1} of {totalTasks}</span>
            <span className="text-[11px] text-slate-500 block font-mono">{progressPercent}% Completed</span>
          </div>
          <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200">
            <div className="bg-indigo-600 h-full rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </div>

      {/* Beginner-Friendly Learning Card: "Before Every New Topic" */}
      {currentQuestion?.topicIntro && (
        <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-white border border-indigo-200 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-indigo-900 font-bold text-sm">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Before We Start: Concept & Key Terms</span>
            </div>
            <button
              onClick={() => setShowConcept(!showConcept)}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center space-x-1"
            >
              <span>{showConcept ? 'Hide Concept' : 'Show Concept'}</span>
              {showConcept ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {showConcept && (
            <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed pt-1">
              <p className="font-medium text-slate-800">{currentQuestion.topicIntro.concept}</p>

              {currentQuestion.topicIntro.keyTerms && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {currentQuestion.topicIntro.keyTerms.map((term, i) => (
                    <div key={i} className="p-2 rounded-lg bg-white/80 border border-indigo-100 text-[11px]">
                      <strong className="text-indigo-950 block">{term.term}</strong>
                      <span className="text-slate-600">{term.definition}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-[11px] flex items-start space-x-2">
                <span className="font-bold shrink-0">CareerPath Context:</span>
                <span>{currentQuestion.topicIntro.realWorldExample}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Interactive Career Simulation Workspace */}
      {renderWorkspace()}

      {/* Main Question Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
              {currentQuestion?.rubricCategory} Assessment
            </span>
            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono">
              Task #{currentQuestion?.taskNumber}
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 leading-snug">
            {currentQuestion?.title}
          </h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            {currentQuestion?.instruction}
          </p>
        </div>

        {/* Dynamic Answer Formats */}
        <div className="space-y-3 pt-2">
          {/* 1. Single Choice / Scenario Decision / Numerical / True-False / Interactive Code */}
          {(currentQuestion?.type === 'single-choice' ||
            currentQuestion?.type === 'scenario-decision' ||
            currentQuestion?.type === 'numerical' ||
            currentQuestion?.type === 'true-false' ||
            currentQuestion?.type === 'interactive-code') && (
            <div className="space-y-2.5">
              {currentQuestion?.options?.map((option) => {
                const isSelected = currentAnswer === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => handleSelectOption(option.id)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition flex items-start space-x-3.5 ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/60 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0 transition ${
                      isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'
                    }`}>
                      {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                    <span className="text-sm font-medium text-slate-800 leading-relaxed">
                      {option.text}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* 2. Multiple Select */}
          {currentQuestion?.type === 'multi-select' && (
            <div className="space-y-2.5">
              <span className="text-xs text-indigo-700 font-semibold block">Select all options that apply:</span>
              {currentQuestion?.options?.map((option) => {
                const isSelected = Array.isArray(currentAnswer) && currentAnswer.includes(option.id);
                return (
                  <button
                    key={option.id}
                    onClick={() => handleToggleMultiSelect(option.id)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition flex items-start space-x-3.5 ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/60 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-md border-2 mt-0.5 flex items-center justify-center shrink-0 transition ${
                      isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </div>
                    <span className="text-sm font-medium text-slate-800 leading-relaxed">
                      {option.text}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* 3. Matching Pairs */}
          {currentQuestion?.type === 'matching' && (
            <div className="space-y-4">
              <span className="text-xs text-indigo-700 font-semibold block">Click a term on the left, then click its matching description on the right:</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Left side items */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[11px]">Concepts / Terms</span>
                  {currentQuestion.matchingPairs?.map((pair) => {
                    const isSelected = selectedLeft === pair.id;
                    const matched = matchedPairs[pair.id];
                    return (
                      <button
                        key={pair.id}
                        onClick={() => setSelectedLeft(pair.id)}
                        className={`w-full text-left p-3 rounded-xl border-2 transition flex justify-between items-center ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50 font-bold'
                            : matched
                            ? 'border-emerald-400 bg-emerald-50/60 text-emerald-950 font-semibold'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span>{pair.left}</span>
                        {matched && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Right side items */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[11px]">Definitions / Descriptions</span>
                  {currentQuestion.matchingPairs?.map((pair) => (
                    <button
                      key={pair.id}
                      onClick={() => {
                        if (selectedLeft) {
                          handlePairSelection(selectedLeft, pair.right);
                          setSelectedLeft(null);
                        }
                      }}
                      className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/30 transition text-slate-700"
                    >
                      {pair.right}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. Ordering / Arrange Steps */}
          {currentQuestion?.type === 'ordering' && (
            <div className="space-y-2.5">
              <span className="text-xs text-indigo-700 font-semibold block">Use the Up/Down arrows to arrange these steps in the correct chronological order:</span>
              {orderedItems.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between space-x-3 text-xs"
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs shrink-0 font-mono">
                      {idx + 1}
                    </span>
                    <span className="font-medium text-slate-800">{item.text}</span>
                  </div>
                  <div className="flex items-center space-x-1 shrink-0">
                    <button
                      disabled={idx === 0}
                      onClick={() => handleMoveOrderItem(idx, 'up')}
                      className="p-1 rounded hover:bg-slate-200 disabled:opacity-30"
                    >
                      <ChevronUp className="w-4 h-4 text-slate-600" />
                    </button>
                    <button
                      disabled={idx === orderedItems.length - 1}
                      onClick={() => handleMoveOrderItem(idx, 'down')}
                      className="p-1 rounded hover:bg-slate-200 disabled:opacity-30"
                    >
                      <ChevronDown className="w-4 h-4 text-slate-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Optional Progressive Hint */}
        <div className="pt-2">
          {showHint ? (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 space-y-1">
              <div className="font-bold flex items-center space-x-1 text-amber-950">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <span>Helpful Hint:</span>
              </div>
              <p className="leading-relaxed">{currentQuestion?.hint}</p>
            </div>
          ) : (
            <button
              onClick={() => setShowHint(true)}
              className="text-xs text-amber-700 hover:text-amber-800 font-semibold flex items-center space-x-1 py-1"
            >
              <Lightbulb className="w-4 h-4" />
              <span>Need a Hint? (No penalty)</span>
            </button>
          )}
        </div>

        {/* Immediate Feedback Banner after checking */}
        {currentFeedback && (
          <div
            className={`p-5 rounded-2xl border text-xs leading-relaxed space-y-2 ${
              currentFeedback.isCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            <div className="flex items-center space-x-2 font-bold text-sm">
              {currentFeedback.isCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Correct! Well done.</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>Not quite! Let's understand this concept.</span>
                </>
              )}
            </div>
            <p>{currentFeedback.explanation}</p>
            {!currentFeedback.isCorrect && (
              <p className="text-[11px] text-amber-800 font-medium pt-1">
                💡 Review the hint or try selecting another option without penalty.
              </p>
            )}
          </div>
        )}

        {/* Action Buttons: Check Answer & Task Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <button
            disabled={currentTaskIndex === 0}
            onClick={handlePrevTask}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 transition flex items-center space-x-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous Task</span>
          </button>

          <div className="flex items-center space-x-2">
            {!currentFeedback ? (
              <button
                disabled={!currentAnswer}
                onClick={handleCheckAnswer}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white text-xs font-bold rounded-xl shadow-md transition"
              >
                Check Answer
              </button>
            ) : (
              <button
                onClick={() => {
                  setQuestionFeedback((prev) => {
                    const c = { ...prev };
                    delete c[currentQuestion.id];
                    return c;
                  });
                }}
                className="px-4 py-2.5 bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold rounded-xl transition"
              >
                Try Again
              </button>
            )}

            {currentTaskIndex < totalTasks - 1 ? (
              <button
                onClick={handleNextTask}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow transition flex items-center space-x-1"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                disabled={isSubmitting}
                onClick={handleSubmitLevel}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-600/30 transition flex items-center space-x-1"
              >
                <Trophy className="w-4 h-4" />
                <span>{isSubmitting ? 'Scoring...' : 'Complete & View Evaluation'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
