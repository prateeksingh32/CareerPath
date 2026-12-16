import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { careersApi, externalApi } from '../services/api';
import { Card, Badge, Skeleton } from '../components/UIElements';
import {
  Compass,
  ArrowLeft,
  CheckCircle2,
  BookOpen,
  Play,
  Briefcase,
  GraduationCap,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Layers,
  Clock,
  ThumbsUp,
  AlertTriangle,
  IndianRupee,
  DollarSign
} from 'lucide-react';

export const CareerDetailPage = () => {
  const { id } = useParams();
  const [career, setCareer] = useState(null);
  const [externalData, setExternalData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'dayInLife', 'salary', 'resources'

  useEffect(() => {
    const loadDetails = async () => {
      setLoading(true);
      try {
        const res = await careersApi.getCareerById(id);
        if (res.success) {
          setCareer(res.career);
        }
        const ext = await externalApi.getData(id);
        if (ext.success) {
          setExternalData(ext.data);
        }
      } catch (err) {
        console.error('Failed to load career details:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-12 w-2/3" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (!career) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Career Profile Not Found</h2>
        <p className="text-slate-500">We couldn't find the career you're looking for.</p>
        <Link to="/careers" className="inline-flex items-center gap-1.5 text-brand-600 font-semibold">
          <ArrowLeft className="w-4 h-4" /> Back to Careers
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back Link */}
      <Link to="/careers" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-600 transition">
        <ArrowLeft className="w-4 h-4" /> Back to all careers
      </Link>

      {/* Hero Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-9 border border-slate-200/80 shadow-sm relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="brand">{career.industry}</Badge>
              <Badge variant="slate">{career.category}</Badge>
              <Badge variant={career.difficulty === 'Beginner Friendly' ? 'success' : 'brand'}>
                {career.difficulty}
              </Badge>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {career.title}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              {career.shortDescription || career.description}
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            {career.simulationId ? (
              <Link
                to={`/simulations/${career.simulationId}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 transition-all hover:shadow-xl text-sm"
              >
                <Play className="w-4 h-4 fill-current" />
                Try This Workday (15 Mins)
              </Link>
            ) : (
              <span className="p-3 bg-slate-50 border border-slate-200 text-xs text-slate-500 rounded-xl text-center">
                Simulation in development
              </span>
            )}
            <Link
              to={`/roadmap?careerId=${career.id}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              View Learning Path
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Tabs for Easy Reading */}
      <div className="flex border-b border-slate-200 overflow-x-auto gap-2">
        {[
          { key: 'overview', label: 'Overview & Skills' },
          { key: 'dayInLife', label: '⏰ A Day in the Life' },
          { key: 'salary', label: '💰 Salary & Honest Pros / Cons' },
          { key: 'resources', label: '📚 Free Learning Resources' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition ${
              activeTab === tab.key
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW & SKILLS */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-brand-600" />
                What Does a {career.title} Actually Do?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {career.description}
              </p>
              <div className="pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Typical Things You'll Work On:
                </h4>
                <ul className="space-y-2.5">
                  {career.responsibilities?.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card className="p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                Sample Real-World Tasks You'll Encounter
              </h3>
              <div className="space-y-2.5">
                {career.exampleTasks?.map((task, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs sm:text-sm font-medium text-slate-800">
                    {task}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column: Skills Explained in Plain Words */}
          <div className="space-y-6">
            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-brand-600" />
                Skills You’ll Need (Explained Simply)
              </h3>
              <div className="space-y-3">
                {career.requiredSkills?.map((s, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">{s.name}</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200">
                        {s.level}
                      </span>
                    </div>
                    {s.simpleDesc && (
                      <p className="text-[11px] text-slate-500 leading-snug">{s.simpleDesc}</p>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-brand-600" />
                Do I Need a Specific Degree?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {career.preferredEducation}
              </p>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 2: A DAY IN THE LIFE */}
      {activeTab === 'dayInLife' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-600" />
              A Typical Day as a {career.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Here is what an authentic workday looks like from morning coffee to signing off.
            </p>
          </div>

          <div className="relative pl-6 space-y-6 border-l-2 border-brand-200 pt-2">
            {career.dayInTheLife ? (
              career.dayInTheLife.map((slot, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-brand-600 border-2 border-white ring-4 ring-brand-100" />
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/70 space-y-1">
                    <span className="text-xs font-bold text-brand-700 font-mono">{slot.time}</span>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{slot.activity}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-500">Day in the life schedule preview available soon.</p>
            )}
          </div>
        </Card>
      )}

      {/* TAB 3: SALARY & PROS / CONS */}
      {activeTab === 'salary' && (
        <div className="space-y-6">
          {career.salaryInsights && (
            <Card className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                <h3 className="text-xl font-bold text-slate-900">Realistic Starting Salary Estimates</h3>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Fresher / Entry-Level Range:
                </span>
                <div className="text-xl sm:text-2xl font-extrabold text-emerald-900">
                  {career.salaryInsights.entryLevel}
                </div>
                <p className="text-xs text-emerald-700">{career.salaryInsights.growth}</p>
              </div>
              <p className="text-[11px] text-slate-400 italic">
                * Note: {career.salaryInsights.disclaimer}
              </p>
            </Card>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 space-y-3 bg-emerald-50/40 border-emerald-200/80">
              <h4 className="text-base font-bold text-emerald-900 flex items-center gap-2">
                <ThumbsUp className="w-5 h-5 text-emerald-600" />
                The Best Things About This Role
              </h4>
              <ul className="space-y-2">
                {career.pros?.map((pro, i) => (
                  <li key={i} className="text-xs sm:text-sm text-emerald-900 flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 space-y-3 bg-amber-50/40 border-amber-200/80">
              <h4 className="text-base font-bold text-amber-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                Things That Can Be Challenging
              </h4>
              <ul className="space-y-2">
                {career.cons?.map((con, i) => (
                  <li key={i} className="text-xs sm:text-sm text-amber-900 flex items-start gap-2">
                    <span className="text-amber-600 font-bold">!</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 4: FREE LEARNING RESOURCES */}
      {activeTab === 'resources' && (
        <Card className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-brand-600" />
              Recommended Free Tutorials & Guides
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              You don’t need to spend money on expensive bootcamps to get started. Here are handpicked free learning courses.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {career.learningResources?.map((res, i) => (
              <a
                key={i}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl border border-slate-200/80 hover:border-brand-500 hover:shadow-sm bg-white transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-200">
                      {res.type}
                    </span>
                    {res.free && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        100% Free
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-brand-600 transition">
                    {res.title}
                  </h4>
                </div>
                <span className="mt-3 text-xs font-semibold text-brand-600 flex items-center gap-1">
                  Start learning <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
