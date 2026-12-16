import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  ArrowRight,
  Sparkles,
  TrendingUp,
  BrainCircuit,
  Target,
  BarChart3,
  CheckCircle2,
  Code2,
  Layers,
  Shield,
  Play,
  Flame,
  Check,
  ChevronRight,
  Database,
  LineChart,
  Lightbulb,
  Smile,
  Heart
} from 'lucide-react';
import { Card, Badge } from '../components/UIElements';

export const LandingPage = () => {
  // Mini Simulation Demo State
  const [selectedDemoOption, setSelectedDemoOption] = useState(null);
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  // 10-Second Quick Matchmaker State
  const [quizVibe, setQuizVibe] = useState(null); // 'creative', 'problem-solver', 'numbers', 'people'
  const [matchedCareer, setMatchedCareer] = useState(null);

  const demoOptions = [
    { id: 'opt-a', text: 'Northeast Region: Looks a little quiet (-1.2%)', correct: false, feedback: 'Incorrect. Northeast actually experienced 2.3% quarter-on-quarter growth.' },
    { id: 'opt-b', text: 'Midwest Region: Severe -31.9% decline with 11.8% return rate', correct: true, feedback: 'Spot on! The Midwest lost -$440k due to delivery delays and damaged packages in high-value electronics.' },
    { id: 'opt-c', text: 'West Region: Highest total volume', correct: false, feedback: 'Incorrect. West has the highest volume and grew steadily.' },
  ];

  const handleMatchmaker = (vibe) => {
    setQuizVibe(vibe);
    if (vibe === 'creative') {
      setMatchedCareer({
        id: 'ui-ux-designer',
        title: 'UI/UX Designer',
        tagline: 'Designing apps & websites that look great and feel effortless to use.',
        simId: 'sim-ui-ux-designer',
      });
    } else if (vibe === 'problem-solver') {
      setMatchedCareer({
        id: 'software-developer',
        title: 'Software Developer',
        tagline: 'Writing code to build apps, solve puzzles, and bring digital ideas alive.',
        simId: 'sim-software-developer',
      });
    } else if (vibe === 'numbers') {
      setMatchedCareer({
        id: 'data-analyst',
        title: 'Data Analyst',
        tagline: 'Spotting trends, solving mysteries with numbers, and making colorful charts.',
        simId: 'sim-data-analyst',
      });
    } else {
      setMatchedCareer({
        id: 'project-manager',
        title: 'Project Coordinator / Manager',
        tagline: 'Leading team members, organizing schedules, and helping launches run smoothly.',
        simId: null,
      });
    }
  };

  const featuredCareers = [
    {
      id: 'software-developer',
      title: 'Software Developer',
      category: 'Coding & Apps',
      difficulty: 'Beginner to Intermediate',
      description: 'Build phone apps, websites, and games that millions of people use every day.',
      skills: ['JavaScript / Python', 'Problem Solving', 'Bug Fixing', 'Web Basics'],
      icon: Code2,
      color: 'from-blue-600 to-indigo-600',
    },
    {
      id: 'data-analyst',
      title: 'Data Analyst',
      category: 'Numbers & Insights',
      difficulty: 'Beginner Friendly',
      description: 'Find hidden patterns in data and build colorful charts to help companies make smart choices.',
      skills: ['Excel Sheets', 'SQL Searches', 'Chart Storytelling', 'Detective Thinking'],
      icon: LineChart,
      color: 'from-emerald-600 to-teal-600',
    },
    {
      id: 'ui-ux-designer',
      title: 'UI/UX Designer',
      category: 'Design & Creativity',
      difficulty: 'Beginner Friendly',
      description: 'Design how apps look, feel, and work so they are delightful and simple for anyone to use.',
      skills: ['Figma Tool', 'Visual Layout', 'User Empathy', 'App Wireframes'],
      icon: Layers,
      color: 'from-purple-600 to-pink-600',
    },
    {
      id: 'cybersecurity-analyst',
      title: 'Cybersecurity Defender',
      category: 'Safety & Protection',
      difficulty: 'Intermediate',
      description: 'Protect people and organizations from hackers, scams, and digital security threats.',
      skills: ['Network Basics', 'Threat Detection', 'Linux Terminal', 'Detail Focus'],
      icon: Shield,
      color: 'from-rose-600 to-orange-600',
    },
    {
      id: 'digital-marketer',
      title: 'Digital Marketer',
      category: 'Social Media & Growth',
      difficulty: 'Beginner Friendly',
      description: 'Help cool products get noticed through creative social campaigns, search, and storytelling.',
      skills: ['Creative Copywriting', 'Instagram & TikTok Trends', 'Google SEO', 'Analytics'],
      icon: Target,
      color: 'from-amber-600 to-orange-600',
    },
    {
      id: 'project-manager',
      title: 'Project Coordinator',
      category: 'Leadership & Teamwork',
      difficulty: 'Beginner Friendly',
      description: 'Lead teams, organize timelines, and make sure exciting projects launch without stress.',
      skills: ['Clear Communication', 'Agile Teamwork', 'Organization', 'Planning'],
      icon: TrendingUp,
      color: 'from-cyan-600 to-blue-600',
    },
  ];

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 lg:pt-20">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-brand-300/30 to-accent-teal/20 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full gradient-hero-badge text-brand-800 text-xs font-semibold mb-6 shadow-sm">
            <Sparkles className="w-4 h-4 text-brand-600" />
            <span>Try the Career Before You Choose It</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-[1.12]">
            Don’t Just Guess Your Future.{' '}
            <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-accent-teal bg-clip-text text-transparent">
              Test Drive It First.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Discover careers that fit your personality, try real 15-minute workday simulations, see which skills you already have, and get a step-by-step roadmap to get hired.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/careers"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-800 rounded-xl shadow-lg shadow-brand-500/25 transition-all hover:-translate-y-0.5"
            >
              Find Careers
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/simulations/sim-data-analyst"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-slate-700 hover:text-brand-700 bg-white hover:bg-brand-50/50 border border-slate-300 rounded-xl shadow-sm transition-all hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4 fill-brand-600 text-brand-600" />
              Try a 15-Min Workday
            </Link>
          </div>

          {/* Quick 10-Second Matchmaker Widget */}
          <div className="mt-12 max-w-2xl mx-auto bg-white rounded-3xl p-6 border border-brand-200/80 shadow-md text-left space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">✨</span>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Not sure where to start? Pick what sounds most fun:
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { key: 'creative', label: '🎨 Designing & Visuals' },
                { key: 'problem-solver', label: '💻 Building & Coding' },
                { key: 'numbers', label: '📊 Numbers & Trends' },
                { key: 'people', label: '🤝 Leading Teams' },
              ].map((b) => (
                <button
                  key={b.key}
                  onClick={() => handleMatchmaker(b.key)}
                  className={`p-2.5 rounded-xl text-xs font-bold text-center border transition ${
                    quizVibe === b.key
                      ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

            {matchedCareer && (
              <div className="p-3.5 rounded-2xl bg-brand-50 border border-brand-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-700 block">Suggested match for you:</span>
                  <h4 className="text-sm font-bold text-slate-900">{matchedCareer.title}</h4>
                  <p className="text-xs text-slate-600">{matchedCareer.tagline}</p>
                </div>
                {matchedCareer.simId ? (
                  <Link
                    to={`/simulations/${matchedCareer.simId}`}
                    className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 bg-brand-600 text-white rounded-xl shadow-sm hover:bg-brand-700 whitespace-nowrap self-start sm:self-center"
                  >
                    Try Workday <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <Link
                    to={`/careers/${matchedCareer.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 bg-white text-brand-700 border border-brand-300 rounded-xl hover:bg-brand-50 whitespace-nowrap self-start sm:self-center"
                  >
                    View Guide <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS (01 Discover, 02 Simulate, 03 Assess, 04 Grow) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="brand">Simple 4-Step Process</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            How CareerPath Works
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            No confusion, no stress. A clear path from "I don't know what to do" to "I know exactly what to learn."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm relative group hover:border-brand-300 transition-all">
            <span className="text-4xl font-extrabold text-brand-100 group-hover:text-brand-200 transition-colors">01</span>
            <div className="mt-2">
              <h3 className="text-lg font-bold text-slate-900">Discover</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Take a friendly 3-minute quiz about what you enjoy to see matching career recommendations.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm relative group hover:border-brand-300 transition-all">
            <span className="text-4xl font-extrabold text-brand-100 group-hover:text-brand-200 transition-colors">02</span>
            <div className="mt-2">
              <h3 className="text-lg font-bold text-slate-900">Simulate</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Try authentic, fun 15-minute workplace challenges in design, coding, or data analytics.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm relative group hover:border-brand-300 transition-all">
            <span className="text-4xl font-extrabold text-brand-100 group-hover:text-brand-200 transition-colors">03</span>
            <div className="mt-2">
              <h3 className="text-lg font-bold text-slate-900">Assess</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                See your skill match radar chart: find out what you are already good at and what to learn next.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm relative group hover:border-brand-300 transition-all">
            <span className="text-4xl font-extrabold text-brand-100 group-hover:text-brand-200 transition-colors">04</span>
            <div className="mt-2">
              <h3 className="text-lg font-bold text-slate-900">Grow</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Follow your step-by-step checklist of free guides and hands-on mini projects to get internship-ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CAREER CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <Badge variant="brand">Explore In-Demand Roles</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Popular Career Pathways
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base max-w-xl">
              Honest guides covering day-in-the-life routines, salaries, skills, and interactive workday simulations.
            </p>
          </div>
          <Link
            to="/careers"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-800"
          >
            Browse all careers <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCareers.map((career) => {
            const Icon = career.icon;
            return (
              <Card key={career.id} className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${career.color} text-white flex items-center justify-center shadow-md`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge variant={career.difficulty === 'Beginner Friendly' ? 'success' : 'brand'}>
                      {career.difficulty}
                    </Badge>
                  </div>

                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{career.category}</span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1">{career.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {career.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <span className="text-xs font-medium text-slate-400 block mb-2">Skills You'll Use:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {career.skills.map((skill, i) => (
                        <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/careers/${career.id}`}
                    className="text-xs sm:text-sm font-semibold text-brand-600 hover:text-brand-800 inline-flex items-center gap-1"
                  >
                    View Career Guide <ArrowRight className="w-4 h-4" />
                  </Link>
                  {career.id === 'data-analyst' || career.id === 'software-developer' || career.id === 'ui-ux-designer' ? (
                    <Link
                      to={`/simulations/sim-${career.id}`}
                      className="text-xs font-bold bg-brand-50 text-brand-700 px-3 py-1.5 rounded-lg border border-brand-200 hover:bg-brand-100 transition"
                    >
                      Try Workday
                    </Link>
                  ) : null}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 4. INTERACTIVE SIMULATION PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-navy-900 to-navy-950 text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl border border-slate-800">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold mb-3 border border-brand-500/30">
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Interactive Workday Sandbox</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Sample Task: The Mystery Sales Drop
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              Apex Retail's store manager asks: “Why did sales suddenly drop in one region?” Take a look at the numbers and spot which region is in trouble.
            </p>
          </div>

          {/* Mini Data Table */}
          <div className="bg-slate-900/90 rounded-2xl p-4 sm:p-6 border border-slate-800 mb-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="pb-3 font-semibold">Region</th>
                  <th className="pb-3 font-semibold">Q1 Sales</th>
                  <th className="pb-3 font-semibold">Q2 Sales</th>
                  <th className="pb-3 font-semibold text-rose-400">Q3 Sales</th>
                  <th className="pb-3 font-semibold">Return Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                <tr>
                  <td className="py-2.5 text-slate-200 font-sans font-medium">Northeast</td>
                  <td className="py-2.5 text-slate-400">$1,250,000</td>
                  <td className="py-2.5 text-slate-400">$1,290,000</td>
                  <td className="py-2.5 text-slate-300">$1,320,000</td>
                  <td className="py-2.5 text-emerald-400">3.1%</td>
                </tr>
                <tr className="bg-rose-950/20">
                  <td className="py-2.5 text-white font-sans font-bold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    Midwest (Alert)
                  </td>
                  <td className="py-2.5 text-slate-400">$1,420,000</td>
                  <td className="py-2.5 text-slate-400">$1,380,000</td>
                  <td className="py-2.5 text-rose-400 font-bold">$940,000 (-31.9%)</td>
                  <td className="py-2.5 text-rose-400 font-bold">11.8%</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-200 font-sans font-medium">South</td>
                  <td className="py-2.5 text-slate-400">$980,000</td>
                  <td className="py-2.5 text-slate-400">$1,040,000</td>
                  <td className="py-2.5 text-slate-300">$1,090,000</td>
                  <td className="py-2.5 text-emerald-400">4.2%</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-200 font-sans font-medium">West</td>
                  <td className="py-2.5 text-slate-400">$1,850,000</td>
                  <td className="py-2.5 text-slate-400">$1,910,000</td>
                  <td className="py-2.5 text-slate-300">$1,980,000</td>
                  <td className="py-2.5 text-emerald-400">2.9%</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Interactive Question */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-200">
              What is your diagnosis?
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {demoOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setSelectedDemoOption(opt);
                    setDemoSubmitted(true);
                  }}
                  className={`text-left p-4 rounded-xl text-sm font-medium border transition-all ${
                    selectedDemoOption?.id === opt.id
                      ? opt.correct
                        ? 'bg-emerald-950/40 border-emerald-500 text-emerald-200'
                        : 'bg-rose-950/40 border-rose-500 text-rose-200'
                      : 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{opt.text}</span>
                    {selectedDemoOption?.id === opt.id && (
                      opt.correct ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <span className="text-rose-400 text-xs font-bold">Review</span>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {demoSubmitted && selectedDemoOption && (
              <div className={`mt-4 p-4 rounded-xl border text-sm ${
                selectedDemoOption.correct
                  ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
                  : 'bg-amber-950/50 border-amber-500/40 text-amber-200'
              }`}>
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block mb-1">
                      {selectedDemoOption.correct ? 'Workplace Feedback: Excellent Observation!' : 'Hint'}
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed">{selectedDemoOption.feedback}</p>
                    <div className="mt-3">
                      <Link
                        to="/simulations/sim-data-analyst"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-brand-600 hover:bg-brand-500 px-3.5 py-1.5 rounded-lg transition"
                      >
                        Launch Full 4-Step Simulation <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. FINAL CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-brand-900 via-brand-800 to-navy-900 p-8 sm:p-14 text-center text-white overflow-hidden shadow-2xl">
          <div className="relative max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              “Your Future Should Be Experienced, Not Guessed.”
            </h2>
            <p className="text-brand-100 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              Find your genuine career interest before spending years on tuition. Take our friendly quiz or try a simulation today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                to="/careers"
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-brand-900 hover:bg-brand-50 font-bold rounded-xl shadow-lg transition-all hover:shadow-xl"
              >
                Find Careers
              </Link>
              <Link
                to="/simulations/sim-data-analyst"
                className="w-full sm:w-auto px-8 py-3.5 bg-brand-700/80 hover:bg-brand-600 text-white font-bold rounded-xl border border-brand-500/30 transition-all hover:shadow-lg"
              >
                Try a Workday
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
