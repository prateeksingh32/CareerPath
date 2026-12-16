import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { dashboardApi } from '../services/api';
import { Card, Badge } from '../components/UIElements';
import {
  Play,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Layers,
  Code2,
  BarChart3,
  Palette,
  TrendingUp,
  Award,
  Zap,
  BookOpen
} from 'lucide-react';

export const SimulationsListingPage = () => {
  const { user } = useAuth();
  const [selectedLevels, setSelectedLevels] = useState({
    'software-developer': 'easy',
    'data-analyst': 'easy',
    'ui-ux-designer': 'easy',
    'digital-marketer': 'easy',
    'project-coordinator': 'easy',
  });

  const careers = [
    {
      id: 'software-developer',
      title: 'Software Developer',
      icon: Code2,
      gradient: 'from-blue-600 to-indigo-700',
      tagColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      buttonBg: 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/30',
      description: 'Build the CareerPath shopping experience. Code product listings, debug the cart subtotal logic, build secure payment APIs, and release software updates with zero downtime.',
      skills: ['Web Architecture', 'HTML & CSS', 'JavaScript Logic', 'REST APIs', 'Bug Hunting', 'DevOps'],
      levels: [
        { id: 'easy', label: 'Level 1: Easy (Beginner)', tasks: '10 Tasks • Web Basics & Cart State' },
        { id: 'medium', label: 'Level 2: Medium (Intermediate)', tasks: '10 Tasks • APIs, Validation & Mutability' },
        { id: 'hard', label: 'Level 3: Hard (Advanced)', tasks: '10 Tasks • Scaling, Caching & SRE' },
      ],
      scenarioHook: 'CareerPath\'s Diwali sale is launching. Fix the cart calculation bug and scale the backend for 3,000 requests per second!'
    },
    {
      id: 'data-analyst',
      title: 'Data Analyst',
      icon: BarChart3,
      gradient: 'from-emerald-600 to-teal-700',
      tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      buttonBg: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/30',
      description: 'Act as the detective of CareerPath. Clean real-world sales spreadsheets, query product databases in SQL, detect return spikes in the Delhi hub, and present findings to executive leadership.',
      skills: ['SQL Querying', 'Table Interpretation', 'Trend Analysis', 'Funnel Analytics', 'A/B Testing', 'Data Storytelling'],
      levels: [
        { id: 'easy', label: 'Level 1: Easy (Beginner)', tasks: '10 Tasks • Tables, AOV & Deduplication' },
        { id: 'medium', label: 'Level 2: Medium (Intermediate)', tasks: '10 Tasks • SQL Aggregation & Returns' },
        { id: 'hard', label: 'Level 3: Hard (Advanced)', tasks: '10 Tasks • P-Values, Cohorts & Forecasting' },
      ],
      scenarioHook: 'North Zone sales collapsed by 36% during peak season. Interrogate the database and find the root cause!'
    },
    {
      id: 'ui-ux-designer',
      title: 'UI/UX Designer',
      icon: Palette,
      gradient: 'from-purple-600 to-pink-700',
      tagColor: 'bg-purple-50 text-purple-700 border-purple-200',
      buttonBg: 'bg-purple-600 hover:bg-purple-700 shadow-purple-600/30',
      description: 'Shape how millions of shoppers experience CareerPath. Create intuitive mobile wireframes, eliminate checkout form friction, ensure WCAG accessibility, and conduct usability tests.',
      skills: ['Visual Hierarchy', 'Wireframing', 'Heuristic Evaluation', 'Mobile Ergonomics', 'WCAG AAA', 'Design Tokens'],
      levels: [
        { id: 'easy', label: 'Level 1: Easy (Beginner)', tasks: '10 Tasks • UI vs UX, Colors & Hierarchy' },
        { id: 'medium', label: 'Level 2: Medium (Intermediate)', tasks: '10 Tasks • Form UX, Fitts’s Law & Heuristics' },
        { id: 'hard', label: 'Level 3: Hard (Advanced)', tasks: '10 Tasks • Design Systems, Tokens & ARIA' },
      ],
      scenarioHook: 'Shoppers are abandoning carts because checkout has 14 confusing steps. Redesign a 1-click mobile checkout!'
    },
    {
      id: 'digital-marketer',
      title: 'Digital Marketer',
      icon: TrendingUp,
      gradient: 'from-amber-500 to-orange-600',
      tagColor: 'bg-amber-50 text-amber-800 border-amber-200',
      buttonBg: 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/30',
      description: 'Drive profitable shopper traffic to CareerPath. Optimize SEO titles, test viral TikTok video hooks, launch Google Search ad campaigns, calculate ROAS, and recover abandoned carts with email automations.',
      skills: ['Search SEO', 'Social Ad Hooks', 'ROAS Analysis', 'Email Drip Sequences', 'Audience Segmentation', 'CRO'],
      levels: [
        { id: 'easy', label: 'Level 1: Easy (Beginner)', tasks: '10 Tasks • SEO, CTR & Ad Copywriting' },
        { id: 'medium', label: 'Level 2: Medium (Intermediate)', tasks: '10 Tasks • ROAS, Keywords & Cart Emails' },
        { id: 'hard', label: 'Level 3: Hard (Advanced)', tasks: '10 Tasks • Attribution, Funnels & LTV' },
      ],
      scenarioHook: 'Allocate a ₹10 Lakh ad budget to promote the SonicPro headphones and achieve a 4.5x Return on Ad Spend!'
    },
    {
      id: 'project-coordinator',
      title: 'Project Coordinator',
      icon: Layers,
      gradient: 'from-cyan-600 to-blue-700',
      tagColor: 'bg-cyan-50 text-cyan-800 border-cyan-200',
      buttonBg: 'bg-cyan-600 hover:bg-cyan-700 shadow-cyan-600/30',
      description: 'Orchestrate the entire cross-functional team. Run Agile daily standups, manage interactive Kanban boards, remove engineering blockers, mitigate critical launch risks, and coordinate midnight releases.',
      skills: ['Agile & Scrum', 'Kanban WIP', 'Daily Standups', 'Critical Path Method', 'Risk Mitigation', 'Release Runbooks'],
      levels: [
        { id: 'easy', label: 'Level 1: Easy (Beginner)', tasks: '10 Tasks • Kanban, Standups & Dependencies' },
        { id: 'medium', label: 'Level 2: Medium (Intermediate)', tasks: '10 Tasks • Scope Creep, Burndowns & Slack' },
        { id: 'hard', label: 'Level 3: Hard (Advanced)', tasks: '10 Tasks • EVM, Runbooks & Post-Mortems' },
      ],
      scenarioHook: 'Coordinate 5 teams across a 3-week sprint to deliver the high-stakes CareerPath Diwali platform release on time!'
    }
  ];

  const handleLevelChange = (careerId, levelId) => {
    setSelectedLevels((prev) => ({ ...prev, [careerId]: levelId }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 font-sans">
      {/* Platform Hero Section (matches clean light-mode LandingPage UI) */}
      <div className="text-center max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 border border-brand-200 px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-brand-600" />
          <span>Try the Career Before You Choose It</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Don’t Just Guess Your Future.{' '}
          <span className="text-brand-600">Test Drive It First.</span>
        </h1>

        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Discover careers that fit your personality, try real 15-minute workday simulations, see which skills you already have, and get a step-by-step roadmap to get hired.
        </p>

        {/* Clean White Summary Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 sm:p-6 mt-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
              <span className="text-brand-600 font-extrabold text-lg block">5 Careers</span>
              <span className="text-slate-500">Software, Data, UX, Marketing, PM</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
              <span className="text-emerald-600 font-extrabold text-lg block">3 Levels Each</span>
              <span className="text-slate-500">Easy, Medium, Hard</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
              <span className="text-amber-600 font-extrabold text-lg block">150 Tasks</span>
              <span className="text-slate-500">Interactive & Pragmatic</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
              <span className="text-purple-600 font-extrabold text-lg block">1 Shared Story</span>
              <span className="text-slate-500">Connected CareerPath Project</span>
            </div>
          </div>
        </div>
      </div>

      {/* Beginner Welcome Pill */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm text-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2.5">
          <BookOpen className="w-5 h-5 text-brand-600 shrink-0" />
          <span>
            <strong className="text-slate-900">Zero Prior Knowledge Required:</strong> Before every task, we explain concepts in simple terms with real-world CareerPath examples, hints, and immediate feedback.
          </span>
        </div>
        <span className="text-[11px] font-bold text-brand-700 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
          Self-Paced • Auto-Saved
        </span>
      </div>

      {/* 5 Distinctive Career Cards */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-slate-900">Choose a Career Path to Experience</h2>
          <span className="text-xs text-slate-500">Pick any career or level — explore freely without commitment</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {careers.map((career) => {
            const Icon = career.icon;
            const currentLevel = selectedLevels[career.id];

            return (
              <div
                key={career.id}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Card Header */}
                  <div className="p-6 border-b border-slate-100">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center space-x-3.5">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${career.gradient} text-white flex items-center justify-center shadow-md`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-900">{career.title}</h3>
                          <span className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded-full border ${career.tagColor} mt-0.5 inline-block`}>
                            CareerPath Track
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-semibold text-slate-400 block">Simulation Units</span>
                        <span className="text-xs font-extrabold text-slate-800">30 Questions (3 Levels)</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 mt-4 leading-relaxed">
                      {career.description}
                    </p>

                    {/* Workplace Scenario Hook */}
                    <div className="mt-3.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 flex items-start space-x-2">
                      <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span><strong>Scenario:</strong> {career.scenarioHook}</span>
                    </div>
                  </div>

                  {/* Skills Explored Pills */}
                  <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-100">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                      Competencies Developed
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {career.skills.map((s, i) => (
                        <span key={i} className="text-[11px] bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded-lg font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 3 Difficulty Level Selector */}
                  <div className="p-6 space-y-2.5">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Select Difficulty Level
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {career.levels.map((lvl) => {
                        const isSelected = currentLevel === lvl.id;
                        return (
                          <button
                            key={lvl.id}
                            onClick={() => handleLevelChange(career.id, lvl.id)}
                            className={`p-2.5 rounded-xl border text-left transition ${isSelected
                              ? 'border-indigo-600 bg-indigo-50/60 shadow-sm'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                              }`}
                          >
                            <span className={`block font-bold text-xs ${isSelected ? 'text-indigo-900' : 'text-slate-800'}`}>
                              {lvl.id.toUpperCase()}
                            </span>
                            <span className="text-[10px] text-slate-500 block leading-tight mt-0.5">
                              {lvl.id === 'easy' ? 'Beginner' : lvl.id === 'medium' ? 'Intermediate' : 'Advanced'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-xs text-slate-500">
                    <span>10 Interactive Tasks • Immediate Feedback</span>
                  </div>
                  <Link
                    to={`/simulations/${career.id}/${currentLevel}`}
                    className={`px-5 py-2.5 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center space-x-1.5 ${career.buttonBg}`}
                  >
                    <span>Start {currentLevel.toUpperCase()} Simulation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
