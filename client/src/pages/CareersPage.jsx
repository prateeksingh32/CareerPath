import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { careersApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Card, Badge, Skeleton, EmptyState } from '../components/UIElements';
import {
  Search,
  Filter,
  Bookmark,
  BookmarkCheck,
  ArrowRight,
  SlidersHorizontal,
  Scale,
  X,
  Play,
  CheckCircle2,
  HelpCircle,
  Briefcase
} from 'lucide-react';

export const CareersPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [careers, setCareers] = useState([]);
  const [industries, setIndustries] = useState(['All']);
  const [difficulties, setDifficulties] = useState(['All']);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [sortBy, setSortBy] = useState('title');

  // Bookmarking & Comparison
  const [savedCareers, setSavedCareers] = useState(user?.savedCareers || []);
  const [compareList, setCompareList] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  useEffect(() => {
    fetchCareers();
  }, [searchTerm, selectedIndustry, selectedDifficulty, sortBy]);

  const fetchCareers = async () => {
    setLoading(true);
    try {
      const data = await careersApi.getCareers({
        search: searchTerm,
        industry: selectedIndustry,
        difficulty: selectedDifficulty,
        sortBy,
      });
      if (data.success) {
        setCareers(data.careers);
        if (data.industries) setIndustries(data.industries);
        if (data.difficulties) setDifficulties(data.difficulties);
      }
    } catch (err) {
      console.error('Error fetching careers:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSave = async (careerId) => {
    if (!isAuthenticated) {
      alert('Please log in or try demo login to save careers to your profile.');
      return;
    }
    try {
      const res = await careersApi.toggleSaveCareer(careerId);
      if (res.success) {
        setSavedCareers(res.savedCareers);
      }
    } catch (err) {
      console.error('Failed to toggle save:', err);
    }
  };

  const handleToggleCompare = (career) => {
    if (compareList.some((c) => c.id === career.id)) {
      setCompareList(compareList.filter((c) => c.id !== career.id));
    } else {
      if (compareList.length >= 3) {
        alert('You can compare a maximum of 3 careers simultaneously.');
        return;
      }
      setCompareList([...compareList, career]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div>
        <Badge variant="brand">Directory</Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
          Explore Career Pathways
        </h1>
        <p className="text-slate-600 mt-2 text-base max-w-2xl">
          Discover vetted career profiles, explore the real competencies required on the job, and test your aptitude with hands-on simulations.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search Input */}
          <div className="md:col-span-2 relative">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by role, skill (e.g. SQL, Figma), or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
            />
          </div>

          {/* Industry Filter */}
          <div>
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition text-slate-700"
            >
              {industries.map((ind) => (
                <option key={ind} value={ind}>{ind === 'All' ? 'All Industries' : ind}</option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <div>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition text-slate-700"
            >
              {difficulties.map((diff) => (
                <option key={diff} value={diff}>{diff === 'All' ? 'All Difficulties' : diff}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick controls: Sort and Active compare count */}
        <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <span>Showing <strong className="text-slate-800">{careers.length}</strong> careers</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span>Sort by:</span>
              <button
                onClick={() => setSortBy('title')}
                className={`px-2.5 py-1 rounded-md font-medium transition ${
                  sortBy === 'title' ? 'bg-brand-50 text-brand-700 font-bold' : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                Alphabetical
              </button>
              <button
                onClick={() => setSortBy('difficulty')}
                className={`px-2.5 py-1 rounded-md font-medium transition ${
                  sortBy === 'difficulty' ? 'bg-brand-50 text-brand-700 font-bold' : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                Difficulty
              </button>
            </div>

            {compareList.length > 0 && (
              <button
                onClick={() => setShowCompareModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-600 text-white rounded-lg font-bold shadow-sm hover:bg-brand-700 transition"
              >
                <Scale className="w-3.5 h-3.5" />
                Compare ({compareList.length})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Careers Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-4">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          ))}
        </div>
      ) : careers.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No careers found"
          description="Try broadening your search term or selecting 'All' in the filters."
          action={
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedIndustry('All');
                setSelectedDifficulty('All');
              }}
              className="text-xs font-semibold text-brand-600 hover:underline"
            >
              Reset all filters
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {careers.map((career) => {
            const isSaved = savedCareers.includes(career.id);
            const isCompared = compareList.some((c) => c.id === career.id);

            return (
              <Card key={career.id} className="p-6 flex flex-col justify-between relative group">
                <div>
                  {/* Top Bar with Category, Difficulty & Actions */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <Badge variant={career.difficulty === 'Beginner' ? 'success' : 'brand'}>
                      {career.difficulty}
                    </Badge>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleToggleCompare(career)}
                        title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
                        className={`p-1.5 rounded-lg text-xs font-medium transition ${
                          isCompared ? 'bg-brand-100 text-brand-700' : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Scale className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleToggleSave(career.id)}
                        title={isSaved ? 'Remove from saved' : 'Save career'}
                        className={`p-1.5 rounded-lg text-xs font-medium transition ${
                          isSaved ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    {career.industry}
                  </span>

                  <h3 className="text-xl font-bold text-slate-900 mt-1 hover:text-brand-600 transition">
                    <Link to={`/careers/${career.id}`}>{career.title}</Link>
                  </h3>

                  <p className="text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {career.description}
                  </p>

                  {/* Required Skills Chips */}
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <span className="text-[11px] font-semibold text-slate-400 block mb-2">Required Competencies:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {career.requiredSkills.slice(0, 4).map((s, idx) => (
                        <span key={idx} className="text-xs bg-slate-50 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200/80 font-medium">
                          {s.name}
                        </span>
                      ))}
                      {career.requiredSkills.length > 4 && (
                        <span className="text-xs text-slate-400 px-1 py-0.5 self-center">
                          +{career.requiredSkills.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer CTAs */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <Link
                    to={`/careers/${career.id}`}
                    className="text-xs sm:text-sm font-semibold text-brand-600 hover:text-brand-800 inline-flex items-center gap-1"
                  >
                    Role Blueprint <ArrowRight className="w-4 h-4" />
                  </Link>

                  {career.simulationId ? (
                    <Link
                      to={`/simulations/${career.simulationId}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 px-3 py-1.5 rounded-lg transition"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Try Simulation
                    </Link>
                  ) : (
                    <span className="text-[11px] text-slate-400 font-medium">Simulation Coming Soon</span>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Comparison Drawer / Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Scale className="w-6 h-6 text-brand-600" />
                <h3 className="text-xl font-bold text-slate-900">Career Comparison Matrix</h3>
              </div>
              <button
                onClick={() => setShowCompareModal(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-200">
              {compareList.map((c) => (
                <div key={c.id} className="space-y-4 md:px-4 first:pl-0 last:pr-0 pt-4 md:pt-0">
                  <div>
                    <Badge variant="brand">{c.category}</Badge>
                    <h4 className="text-lg font-bold text-slate-900 mt-1">{c.title}</h4>
                    <span className="text-xs text-slate-500">{c.industry}</span>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">Difficulty</h5>
                    <p className="text-sm font-semibold text-slate-800 mt-0.5">{c.difficulty}</p>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">Overview</h5>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">{c.description}</p>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">Key Competencies</h5>
                    <ul className="mt-2 space-y-1">
                      {c.requiredSkills.map((s, idx) => (
                        <li key={idx} className="text-xs text-slate-700 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{s.name} ({s.level})</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <Link
                      to={`/careers/${c.id}`}
                      onClick={() => setShowCompareModal(false)}
                      className="w-full text-center block text-xs font-bold py-2 bg-brand-50 text-brand-700 hover:bg-brand-100 rounded-lg transition"
                    >
                      Inspect Full Blueprint
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
