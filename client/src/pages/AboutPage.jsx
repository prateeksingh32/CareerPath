import React from 'react';
import { Card, Badge } from '../components/UIElements';
import { Compass, Code2, Database, BrainCircuit, Sparkles, CheckCircle2, ExternalLink } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <Badge variant="brand">Minor Project 1</Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          About CareerPath
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Designed as a professional college engineering project with the technological architecture to evolve into a production EdTech/CareerTech platform.
        </p>
      </div>

      <Card className="p-6 sm:p-8 space-y-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
          <p className="text-sm text-slate-600 leading-relaxed mt-2">
            Millions of students choose academic majors and career pathways based on incomplete impressions or anecdotal advice. CareerPath bridges this information asymmetry by giving students a hands-on simulator to experience genuine workplace challenges before committing years of education.
          </p>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Full-Stack Architecture</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center gap-2 text-brand-600 font-bold">
                <Code2 className="w-4 h-4" />
                <span>Frontend Layer</span>
              </div>
              <p className="text-slate-600">
                React 18 with Vite, Tailwind CSS, React Router v6, Lucide Icons, and Recharts interactive charting.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 font-bold">
                <Database className="w-4 h-4" />
                <span>Backend & Storage</span>
              </div>
              <p className="text-slate-600">
                Node.js, Express.js REST APIs, JWT authentication, bcryptjs, Mongoose ODM, and zero-downtime memory fallback.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center gap-2 text-purple-600 font-bold">
                <BrainCircuit className="w-4 h-4" />
                <span>AI & Analytics</span>
              </div>
              <p className="text-slate-600">
                FastAPI microservice in Python using Scikit-Learn TF-IDF vectorization and cosine similarity matching.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
          <span className="font-bold text-slate-700 block">External Data Sources & Taxonomies:</span>
          <p>U.S. Department of Labor O*NET Web Services & European Commission ESCO (European Skills, Competences, Qualifications and Occupations) API standard taxonomy.</p>
        </div>
      </Card>
    </div>
  );
};
