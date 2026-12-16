import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Compass,
  Menu,
  X,
  User as UserIcon,
  LogOut,
  LayoutDashboard,
  ChevronRight,
  ChevronDown,
  Bot,
  BookOpen,
  ShieldCheck,
  Home,
  Briefcase,
  Flame,
  Target,
  BarChart3,
  Code2,
  HeartPulse,
  Cpu,
  TrendingUp,
  Palette,
  Leaf,
  Search,
  Bell,
  Bookmark,
  Settings,
  BarChart2,
  Layers
} from 'lucide-react';
import { JargonBusterModal } from './JargonBuster';
import { CareerAIAssistantModal } from './CareerAIAssistant';

const POPULAR_FIELDS = [
  { label: 'IT & Software', icon: Code2, bg: 'bg-blue-50 hover:bg-blue-100 text-blue-700', query: 'Technology' },
  { label: 'Healthcare', icon: HeartPulse, bg: 'bg-rose-50 hover:bg-rose-100 text-rose-700', query: 'Healthcare' },
  { label: 'Engineering', icon: Cpu, bg: 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700', query: 'Engineering' },
  { label: 'Business', icon: TrendingUp, bg: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700', query: 'Business' },
  { label: 'Design & Media', icon: Palette, bg: 'bg-purple-50 hover:bg-purple-100 text-purple-700', query: 'Design' },
  { label: 'Environment', icon: Leaf, bg: 'bg-green-50 hover:bg-green-100 text-green-700', query: 'Environment' },
];

const WORKDAY_TRACKS = [
  { id: 'software-developer', title: 'Software Developer', desc: 'Code & debug e-commerce features', icon: Code2, color: 'text-blue-600 bg-blue-50' },
  { id: 'data-analyst', title: 'Data Analyst', desc: 'Clean datasets & query SQL', icon: BarChart3, color: 'text-emerald-600 bg-emerald-50' },
  { id: 'ui-ux-designer', title: 'UI/UX Designer', desc: 'Wireframes & checkout UX', icon: Palette, color: 'text-purple-600 bg-purple-50' },
  { id: 'digital-marketer', title: 'Digital Marketer', desc: 'SEO, ROAS & ad campaigns', icon: TrendingUp, color: 'text-amber-600 bg-amber-50' },
  { id: 'project-coordinator', title: 'Project Coordinator', desc: 'Kanban, sprints & risks', icon: Layers, color: 'text-cyan-600 bg-cyan-50' },
];

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isJargonOpen, setIsJargonOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // 'careers' | 'workday' | 'resources' | 'profile' | 'notifications' | 'search' | null
  const [searchInput, setSearchInput] = useState('');
  const navRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdowns on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleMenu = (name) => {
    setOpenMenu((prev) => (prev === name ? null : name));
  };

  const handleLogout = () => {
    logout();
    setOpenMenu(null);
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchInput.trim();
    setOpenMenu(null);
    navigate(q ? `/careers?search=${encodeURIComponent(q)}` : '/careers');
  };

  return (
    <>
      <header ref={navRef} className="sticky top-0 z-40 px-3 sm:px-6 pt-3 pb-1">
        <div className="max-w-7xl mx-auto bg-white border border-slate-200/90 rounded-2xl shadow-sm px-4 sm:px-5">
          <div className="flex items-center justify-between h-16 gap-3">
            {/* Left: Brand Logo */}
            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <Compass className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                  CareerPath
                </span>
                <span className="mt-1 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 w-fit">
                  Try Before You Choose
                </span>
              </div>
            </Link>

            {/* Center: Desktop Pill Navigation */}
            <nav className="hidden lg:flex items-center gap-2">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 border-blue-200'
                      : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </NavLink>

              {/* Find Careers Mega-Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu('careers')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                    openMenu === 'careers' || location.pathname.startsWith('/careers')
                      ? 'bg-blue-50 text-blue-600 border-blue-300'
                      : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-50'
                  }`}
                >
                  <span>Find Careers</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'careers' ? 'rotate-180' : ''}`} />
                </button>

                {openMenu === 'careers' && (
                  <div className="absolute left-0 mt-3 w-[540px] bg-white rounded-2xl border border-slate-200/90 shadow-xl p-4 grid grid-cols-12 gap-4 z-50">
                    {/* Left Column */}
                    <div className="col-span-5 space-y-1 border-r border-slate-100 pr-3">
                      <Link
                        to="/careers"
                        className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold"
                      >
                        <span className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-blue-600" />
                          Browse by Field
                        </span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to="/careers?sortBy=demand"
                        className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 text-xs font-semibold transition"
                      >
                        <Flame className="w-4 h-4 text-orange-500" />
                        <span>Trending Careers</span>
                      </Link>
                      <Link
                        to="/careers"
                        className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 text-xs font-semibold transition"
                      >
                        <Target className="w-4 h-4 text-rose-500" />
                        <span>Career Explorer</span>
                      </Link>
                      <Link
                        to="/skill-gap"
                        className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 text-xs font-semibold transition"
                      >
                        <BarChart3 className="w-4 h-4 text-indigo-500" />
                        <span>Industry Insights</span>
                      </Link>
                    </div>

                    {/* Right Column: Popular Fields */}
                    <div className="col-span-7 space-y-2.5">
                      <span className="text-xs font-bold text-slate-800 block px-1">Popular Fields</span>
                      <div className="grid grid-cols-2 gap-2">
                        {POPULAR_FIELDS.map((field) => {
                          const Icon = field.icon;
                          return (
                            <Link
                              key={field.label}
                              to={`/careers?search=${encodeURIComponent(field.query)}`}
                              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${field.bg}`}
                            >
                              <Icon className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{field.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Try a Workday Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu('workday')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                    openMenu === 'workday' || location.pathname.startsWith('/simulations')
                      ? 'bg-blue-50 text-blue-600 border-blue-300'
                      : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-50'
                  }`}
                >
                  <span>Try a Workday</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'workday' ? 'rotate-180' : ''}`} />
                </button>

                {openMenu === 'workday' && (
                  <div className="absolute left-0 mt-3 w-80 bg-white rounded-2xl border border-slate-200/90 shadow-xl p-3 space-y-1.5 z-50">
                    <div className="px-2 py-1 flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">5 CareerPath Tracks</span>
                      <Link to="/simulations" className="text-[11px] font-bold text-blue-600 hover:underline">
                        View All →
                      </Link>
                    </div>
                    {WORKDAY_TRACKS.map((track) => {
                      const Icon = track.icon;
                      return (
                        <Link
                          key={track.id}
                          to={`/simulations/${track.id}/easy`}
                          className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition"
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${track.color}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-800">{track.title}</div>
                            <div className="text-[11px] text-slate-500">{track.desc}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Career Quiz with New Badge */}
              <NavLink
                to="/assessment"
                className={({ isActive }) =>
                  `relative flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 border-blue-200'
                      : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-50'
                  }`
                }
              >
                <span>Career Quiz</span>
                <span className="absolute -top-2.5 right-1.5 px-1.5 py-0.5 rounded-full bg-purple-600 text-white text-[9px] font-bold leading-none shadow-sm">
                  New
                </span>
              </NavLink>

              {/* How It Works */}
              <NavLink
                to="/how-it-works"
                className={({ isActive }) =>
                  `flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 border-blue-200'
                      : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-50'
                  }`
                }
              >
                <span>How It Works</span>
              </NavLink>

              {/* Resources Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu('resources')}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                    openMenu === 'resources'
                      ? 'bg-blue-50 text-blue-600 border-blue-300'
                      : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-50'
                  }`}
                >
                  <span>Resources</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openMenu === 'resources' ? 'rotate-180' : ''}`} />
                </button>

                {openMenu === 'resources' && (
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl border border-slate-200/90 shadow-xl p-2 space-y-1 z-50">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        setIsJargonOpen(true);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                    >
                      <BookOpen className="w-4 h-4 text-blue-600" />
                      <div>
                        <div>Tech Words Glossary</div>
                        <div className="text-[10px] text-slate-400 font-normal">Simple jargon explanations</div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        setIsAIOpen(true);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                    >
                      <Bot className="w-4 h-4 text-purple-600" />
                      <div>
                        <div>Ask Career AI</div>
                        <div className="text-[10px] text-slate-400 font-normal">Instant career guidance</div>
                      </div>
                    </button>
                    <Link
                      to="/skill-gap"
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                    >
                      <BarChart2 className="w-4 h-4 text-emerald-600" />
                      <div>Skill Gap Analysis</div>
                    </Link>
                    <Link
                      to="/roadmap"
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                    >
                      <Target className="w-4 h-4 text-amber-600" />
                      <div>Learning Roadmap</div>
                    </Link>
                  </div>
                )}
              </div>
            </nav>

            {/* Right: Search, Bell, User Menu & CTA */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              {/* Search Button & Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu('search')}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
                  title="Search careers"
                >
                  <Search className="w-4 h-4" />
                </button>
                {openMenu === 'search' && (
                  <form
                    onSubmit={handleSearchSubmit}
                    className="absolute right-0 mt-3 w-72 bg-white rounded-2xl border border-slate-200 shadow-xl p-3 flex items-center gap-2 z-50"
                  >
                    <input
                      type="text"
                      autoFocus
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      placeholder="Search careers or skills..."
                      className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-700"
                    >
                      Go
                    </button>
                  </form>
                )}
              </div>

              {/* Notifications Bell */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu('notifications')}
                  className="relative w-9 h-9 rounded-full flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
                </button>
                {openMenu === 'notifications' && (
                  <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl border border-slate-200 shadow-xl p-3 space-y-2 z-50">
                    <span className="text-xs font-bold text-slate-800 block px-1">Updates</span>
                    <Link
                      to="/simulations"
                      className="block p-2.5 rounded-xl bg-blue-50/70 hover:bg-blue-50 text-xs text-slate-700"
                    >
                      <span className="font-bold text-blue-700 block">150 New Simulation Tasks</span>
                      <span className="text-[11px] text-slate-500">Try Easy, Medium & Hard across 5 careers.</span>
                    </Link>
                    <Link
                      to="/assessment"
                      className="block p-2.5 rounded-xl hover:bg-slate-50 text-xs text-slate-700"
                    >
                      <span className="font-bold text-slate-800 block">Career Quiz Updated</span>
                      <span className="text-[11px] text-slate-500">Discover your best-fit track in 2 mins.</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* User Profile Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleMenu('profile')}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center transition ${
                    openMenu === 'profile'
                      ? 'bg-blue-50 border-blue-300 text-blue-600'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                  title="Account Menu"
                >
                  {isAuthenticated && user?.name ? (
                    <span className="text-xs font-bold text-blue-700">{user.name.charAt(0).toUpperCase()}</span>
                  ) : (
                    <UserIcon className="w-4 h-4" />
                  )}
                </button>

                {openMenu === 'profile' && (
                  <div className="absolute right-0 mt-3 w-52 bg-white rounded-2xl border border-slate-200/90 shadow-xl p-2 space-y-0.5 z-50">
                    {isAuthenticated ? (
                      <>
                        <div className="px-3 py-2 border-b border-slate-100 mb-1">
                          <div className="text-xs font-bold text-slate-900 truncate">{user?.name}</div>
                          <div className="text-[10px] text-slate-400 truncate">{user?.email}</div>
                        </div>
                        <Link
                          to="/dashboard"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <LayoutDashboard className="w-4 h-4 text-slate-500" />
                          <span>My Dashboard</span>
                        </Link>
                        <Link
                          to="/profile"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <UserIcon className="w-4 h-4 text-slate-500" />
                          <span>My Profile</span>
                        </Link>
                        <Link
                          to="/roadmap"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <BarChart2 className="w-4 h-4 text-slate-500" />
                          <span>My Progress</span>
                        </Link>
                        <Link
                          to="/careers"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <Bookmark className="w-4 h-4 text-slate-500" />
                          <span>Saved Careers</span>
                        </Link>
                        <Link
                          to="/profile"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <Settings className="w-4 h-4 text-slate-500" />
                          <span>Settings</span>
                        </Link>
                        {user?.role === 'admin' && (
                          <Link
                            to="/admin"
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100"
                          >
                            <ShieldCheck className="w-4 h-4" />
                            <span>Admin Console</span>
                          </Link>
                        )}
                        <div className="border-t border-slate-100 my-1" />
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Log Out</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <UserIcon className="w-4 h-4 text-slate-500" />
                          <span>Log In</span>
                        </Link>
                        <Link
                          to="/register"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-blue-600 hover:bg-blue-50"
                        >
                          <ChevronRight className="w-4 h-4" />
                          <span>Create Free Account</span>
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Primary CTA Button */}
              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm shadow-blue-600/20 transition"
              >
                <span>{isAuthenticated ? 'My Dashboard' : 'Get Started Free'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile menu trigger */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAIOpen(true)}
                className="p-1.5 rounded-lg text-blue-600 bg-blue-50 border border-blue-200 text-xs font-bold"
              >
                Ask AI
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 bg-white rounded-2xl border border-slate-200 shadow-lg px-4 pt-3 pb-5 space-y-2">
            <Link to="/" className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-blue-50">
              Home
            </Link>
            <Link to="/careers" className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-blue-50">
              Find Careers
            </Link>
            <Link to="/simulations" className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-blue-50">
              Try a Workday
            </Link>
            <Link to="/assessment" className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-blue-50">
              <span>Career Quiz</span>
              <span className="px-2 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-bold">New</span>
            </Link>
            <Link to="/how-it-works" className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-blue-50">
              How It Works
            </Link>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsJargonOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="flex-1 py-2 text-center text-xs font-bold rounded-xl bg-slate-100 text-slate-700"
              >
                Tech Words
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAIOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="flex-1 py-2 text-center text-xs font-bold rounded-xl bg-blue-50 text-blue-700 border border-blue-200"
              >
                Ask Career AI
              </button>
            </div>

            <div className="pt-3 border-t border-slate-200">
              {isAuthenticated ? (
                <div className="space-y-2">
                  {user?.role === 'admin' && (
                    <Link
                      to="/admin"
                      className="block px-3 py-2 rounded-xl text-sm font-bold text-amber-800 bg-amber-50 text-center"
                    >
                      Admin Console
                    </Link>
                  )}
                  <Link
                    to="/dashboard"
                    className="block px-3 py-2 rounded-xl text-sm font-bold text-white bg-blue-600 text-center"
                  >
                    My Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-center py-2 text-xs font-semibold text-rose-600"
                  >
                    Log Out
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 pt-1">
                  <Link
                    to="/login"
                    className="w-full text-center py-2 text-xs font-bold text-slate-700 border border-slate-300 rounded-xl"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="w-full text-center py-2 text-xs font-bold text-white bg-blue-600 rounded-xl"
                  >
                    Get Started Free
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Modals */}
      <JargonBusterModal isOpen={isJargonOpen} onClose={() => setIsJargonOpen(false)} />
      <CareerAIAssistantModal isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
    </>
  );
};
