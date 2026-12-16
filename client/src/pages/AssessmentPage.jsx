import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assessmentApi } from '../services/api';
import { Card, Badge } from '../components/UIElements';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  BookOpen,
  BrainCircuit,
  Target,
  Sliders
} from 'lucide-react';

export const AssessmentPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [academicBackground, setAcademicBackground] = useState('Undergraduate Degree');
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [selectedWorkStyles, setSelectedWorkStyles] = useState([]);
  const [skillsList, setSkillsList] = useState([]);
  const [selectedIndustries, setSelectedIndustries] = useState([]);
  const [learningGoals, setLearningGoals] = useState([]);

  const totalSteps = 4;
  const progressPercent = Math.round((currentStep / totalSteps) * 100);

  // Available options
  const interestOptions = [
    'Building Websites, Apps & Coding',
    'Exploring Numbers, Charts & Trends',
    'Creative App Design & Visuals (UI/UX)',
    'Cybersecurity & Stopping Online Hackers',
    'Social Media, Copywriting & Marketing',
    'Leading Teams, Organizing & Planning'
  ];

  const workStyleOptions = [
    'Quiet focused deep work (me, my headphones, and solving a puzzle)',
    'Brainstorming and talking ideas through with friendly teammates',
    'Tinkering visually and seeing immediate changes on screen',
    'Organizing chaotic tasks and plans into clean, clear checklists'
  ];

  const skillCatalog = [
    'JavaScript', 'Python', 'SQL', 'Figma', 'Data Analysis',
    'Algorithms', 'Debugging', 'React', 'HTML/CSS', 'Tableau',
    'Git', 'Cybersecurity', 'Agile/Scrum', 'SEO'
  ];

  const industryOptions = [
    'Technology & Software',
    'Business Intelligence & Tech',
    'Design & Product',
    'Information Security',
    'Marketing & Growth',
    'Operations & Management'
  ];

  const toggleInterest = (item) => {
    setSelectedInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const toggleWorkStyle = (item) => {
    setSelectedWorkStyles((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const toggleSkill = (skillName) => {
    setSkillsList((prev) => {
      const exists = prev.find((s) => s.name === skillName);
      if (exists) {
        return prev.filter((s) => s.name !== skillName);
      } else {
        return [...prev, { name: skillName, level: 'Intermediate' }];
      }
    });
  };

  const updateSkillLevel = (skillName, level) => {
    setSkillsList((prev) =>
      prev.map((s) => (s.name === skillName ? { ...s, level } : s))
    );
  };

  const toggleIndustry = (ind) => {
    setSelectedIndustries((prev) =>
      prev.includes(ind) ? prev.filter((i) => i !== ind) : [...prev, ind]
    );
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const payload = {
        academicBackground,
        interests: selectedInterests,
        workStyle: selectedWorkStyles,
        currentSkills: skillsList,
        targetIndustries: selectedIndustries,
        learningGoals: ['Gain hands-on workplace competency', 'Identify skill gaps'],
      };

      const res = await assessmentApi.submit(payload);
      if (res.success) {
        // Navigate to results page with recommendation data
        navigate('/results', { state: { recommendations: res.recommendations, engineUsed: res.engineUsed } });
      }
    } catch (err) {
      console.error('Failed to submit assessment:', err);
      alert('Could not submit assessment. Please ensure you have selected at least one interest or skill.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header and Progress Bar */}
      <div>
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2">
          <Badge variant="brand">Step {currentStep} of {totalSteps}</Badge>
          <span>{progressPercent}% Complete</span>
        </div>
        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-brand-600 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <Card className="p-6 sm:p-10 space-y-8">
        {/* Step 1: Academic Background & Interests */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                What fields spark your curiosity?
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Select the domains and activities you enjoy exploring the most.
              </p>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                Current Academic Pathway
              </label>
              <select
                value={academicBackground}
                onChange={(e) => setAcademicBackground(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              >
                <option value="Undergraduate (Computer Science / IT)">Undergraduate (Computer Science / IT)</option>
                <option value="Undergraduate (Engineering / Math / Stats)">Undergraduate (Engineering / Math / Stats)</option>
                <option value="Undergraduate (Business / Economics)">Undergraduate (Business / Economics)</option>
                <option value="Design / Arts / Media">Design / Arts / Media</option>
                <option value="Self-Taught / Career Switcher">Self-Taught / Career Switcher</option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                Select Your Core Interests (Pick 1 to 4)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {interestOptions.map((item, i) => {
                  const selected = selectedInterests.includes(item);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggleInterest(item)}
                      className={`text-left p-3.5 rounded-xl border text-xs sm:text-sm font-medium transition ${
                        selected
                          ? 'border-brand-600 bg-brand-50/70 text-brand-900 font-bold'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{item}</span>
                        {selected && <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Preferred Work Activities & Style */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                How do you prefer to work?
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Your natural problem-solving habits inform optimal role placement.
              </p>
            </div>

            <div className="space-y-2.5">
              {workStyleOptions.map((style, i) => {
                const selected = selectedWorkStyles.includes(style);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => toggleWorkStyle(style)}
                    className={`w-full text-left p-4 rounded-xl border text-sm transition ${
                      selected
                        ? 'border-brand-600 bg-brand-50/70 text-brand-900 font-semibold'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{style}</span>
                      {selected && <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Existing Skills & Proficiencies */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Select your current skills
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Tap skills you have encountered and set your comfort level.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {skillCatalog.map((skillName) => {
                const isSelected = skillsList.some((s) => s.name === skillName);
                return (
                  <button
                    key={skillName}
                    type="button"
                    onClick={() => toggleSkill(skillName)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      isSelected
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {skillName} {isSelected && '✓'}
                  </button>
                );
              })}
            </div>

            {skillsList.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                  Self-Assessed Proficiency
                </span>
                <div className="space-y-2">
                  {skillsList.map((skill) => (
                    <div key={skill.name} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200/60 text-xs">
                      <span className="font-bold text-slate-800">{skill.name}</span>
                      <div className="flex gap-1.5">
                        {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => updateSkillLevel(skill.name, lvl)}
                            className={`px-2.5 py-0.5 rounded text-[11px] font-medium transition ${
                              skill.level === lvl
                                ? 'bg-brand-600 text-white font-bold'
                                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Target Industries */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Target Industries & Final Review
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Choose the economic sectors you would like to work in.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {industryOptions.map((ind) => {
                const selected = selectedIndustries.includes(ind);
                return (
                  <button
                    key={ind}
                    type="button"
                    onClick={() => toggleIndustry(ind)}
                    className={`text-left p-4 rounded-xl border text-xs sm:text-sm transition ${
                      selected
                        ? 'border-brand-600 bg-brand-50/70 text-brand-900 font-bold'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{ind}</span>
                      {selected && <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
              <strong>Transparent Recommendation Notice:</strong> Recommendations are calculated using rule-based competency matching (or our Scikit-Learn TF-IDF vector similarity service). They provide directional guidance and are not immutable career guarantees.
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
            disabled={currentStep === 1}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:pointer-events-none"
          >
            Back
          </button>

          {currentStep < totalSteps ? (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => Math.min(totalSteps, prev + 1))}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md transition"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition"
            >
              {submitting ? 'Analyzing Responses...' : 'Generate Career Recommendations'}
            </button>
          )}
        </div>
      </Card>
    </div>
  );
};
