import React, { useState } from 'react';
import { BookOpen, X, Search, Sparkles, HelpCircle } from 'lucide-react';

export const JARGON_DICTIONARY = [
  { term: 'SQL', category: 'Data', meaning: 'A simple way to ask a database questions like "Show me all sales from last month" without needing complex programming.' },
  { term: 'Figma', category: 'Design', meaning: 'A free, collaborative web app used by designers worldwide to sketch and build what mobile screens and websites look like.' },
  { term: 'Bug', category: 'Coding', meaning: 'A mistake or glitch in computer code that makes an app do something unintended (like displaying a negative shopping cart total).' },
  { term: 'UI (User Interface)', category: 'Design', meaning: 'The visual look of an app—including buttons, colors, icons, images, and fonts.' },
  { term: 'UX (User Experience)', category: 'Design', meaning: 'How easy, fast, and pleasant it feels for a human being to achieve their goal inside an app.' },
  { term: 'Front-End', category: 'Coding', meaning: 'The visible part of a website or app that runs on your screen and reacts when you click or tap.' },
  { term: 'Back-End', category: 'Coding', meaning: 'The hidden engine behind the scenes (servers and databases) that safely stores passwords and processes payments.' },
  { term: 'API', category: 'Tech', meaning: 'A digital messenger that lets two apps talk to each other (for example, letting Uber display Google Maps inside its app).' },
  { term: 'Wireframe', category: 'Design', meaning: 'A simple black-and-white sketch or blueprint of an app screen before any colors or photos are added.' },
  { term: 'Sprint', category: 'Management', meaning: 'A focused 1 or 2-week period where a tech team works together to finish a specific list of app improvements.' },
  { term: 'Accessibility (WCAG)', category: 'Design', meaning: 'Designing apps so that people with vision difficulties, colorblindness, or physical challenges can easily read and use them.' },
  { term: 'Edge Case', category: 'Coding', meaning: 'A rare or unexpected situation (like someone ordering 0 items or applying an expired coupon) that code must handle safely.' }
];

export const JargonBusterModal = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filtered = JARGON_DICTIONARY.filter(
    (item) =>
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.meaning.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Tech Words Explained Simply</h3>
              <p className="text-xs text-slate-500">Everyday definitions for common career and software terms.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="py-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search a term (e.g. SQL, Figma, Bug, Front-End)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            />
          </div>
        </div>

        {/* Term List */}
        <div className="overflow-y-auto space-y-3 pr-1 flex-1">
          {filtered.map((item) => (
            <div key={item.term} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900">{item.term}</span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                  {item.category}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{item.meaning}</p>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-xs text-slate-400 py-6">No matching tech terms found.</p>
          )}
        </div>
      </div>
    </div>
  );
};
