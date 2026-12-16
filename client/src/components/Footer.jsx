import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ExternalLink, Heart, ShieldCheck, Sparkles } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">CareerPath</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              “Try the career before you choose it.” Interactive job simulations, diagnostic assessments, skill-gap analysis, and tailored learning roadmaps.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs text-brand-300">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              <span>Minor Project 1 — EdTech Platform</span>
            </div>
          </div>

          {/* Core Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/careers" className="hover:text-brand-400 transition">Explore Careers</Link></li>
              <li><Link to="/simulations" className="hover:text-brand-400 transition">Job Simulations</Link></li>
              <li><Link to="/assessment" className="hover:text-brand-400 transition">Interest Assessment</Link></li>
              <li><Link to="/how-it-works" className="hover:text-brand-400 transition">How It Works</Link></li>
              <li><Link to="/roadmap" className="hover:text-brand-400 transition">Learning Roadmaps</Link></li>
            </ul>
          </div>

          {/* Popular Career Simulations */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Simulations</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/simulations/sim-data-analyst" className="hover:text-brand-400 transition">Data Analyst: Sales Mystery</Link></li>
              <li><Link to="/simulations/sim-ui-ux-designer" className="hover:text-brand-400 transition">UI/UX Designer: Checkout Audit</Link></li>
              <li><Link to="/simulations/sim-software-developer" className="hover:text-brand-400 transition">Software Developer: Cart Bug</Link></li>
              <li><Link to="/skill-gap" className="hover:text-brand-400 transition">Skill-Gap Radar</Link></li>
            </ul>
          </div>

          {/* Reference & Disclaimers */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Data & Ethics</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Career competency taxonomy aligned with European Commission ESCO standards and U.S. O*NET definitions.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Rule-based & AI-assisted recommendations. Not deterministic career guarantees.</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} CareerPath. Built for Minor Project 1 Evaluation.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-slate-400">About Project</Link>
            <Link to="/how-it-works" className="hover:text-slate-400">Documentation</Link>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400 flex items-center gap-1">Designed with purpose</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
