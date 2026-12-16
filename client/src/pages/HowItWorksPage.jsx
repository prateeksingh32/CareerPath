import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Badge } from '../components/UIElements';
import { Compass, CheckCircle2, Play, BarChart2, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';

export const HowItWorksPage = () => {
  const steps = [
    {
      num: '01',
      title: 'Discover Aligned Careers',
      desc: 'Complete our multi-dimensional assessment covering academic foundations, technical interests, problem-solving styles, and career values. Our dual-mode recommendation engine (Rule-based heuristics + FastAPI TF-IDF Cosine Similarity) suggests roles where you have the highest natural aptitude.',
      icon: Compass,
    },
    {
      num: '02',
      title: 'Experience Job Simulations',
      desc: 'Rather than reading static job descriptions, step directly into authentic workplace scenarios. Investigate a regional sales decline with SQL queries, conduct a mobile checkout UX audit against Jakob Nielsen’s heuristics, or trace e-commerce discount logic regressions in production code.',
      icon: Play,
    },
    {
      num: '03',
      title: 'Analyze Your Skill-Gap Radar',
      desc: 'Each workplace decision you make maps to granular competency weights. The platform computes your demonstrated proficiency versus the baseline standards demanded by hiring managers, visualized through interactive Recharts Radar and Bar charts.',
      icon: BarChart2,
    },
    {
      num: '04',
      title: 'Execute Personalized Roadmaps',
      desc: 'Remediate detected deficits with a structured, step-by-step curriculum. Each milestone pairs rigorous learning objectives with authentic practice tasks and vetted free or open-source educational resources.',
      icon: BookOpen,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <Badge variant="brand">Platform Architecture</Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          How CareerPath Works
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Traditional career guidance relies on guesswork and generic questionnaires. CareerPath replaces uncertainty with immersive experiential simulations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.num} className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-2xl font-black text-slate-200">{s.num}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{s.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </Card>
          );
        })}
      </div>

      {/* Methodology & Ethics */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-brand-600">
          <ShieldCheck className="w-5 h-5" />
          <h3 className="text-lg font-bold text-slate-900">Evaluation Philosophy & Data Integrity</h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          CareerPath uses deterministic scoring rules for simulations and transparent matching algorithms. We do not generate arbitrary scores independently of user actions or invent unverified salary claims. All career taxonomies reference open European Commission ESCO definitions and U.S. O*NET standards.
        </p>
        <div className="pt-2">
          <Link
            to="/careers"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-sm transition"
          >
            Explore Careers Directory <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
