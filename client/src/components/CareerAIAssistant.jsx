import React, { useState } from 'react';
import { Sparkles, MessageSquare, Send, X, Bot, ArrowRight, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';

const PRESET_FAQS = [
  {
    q: 'Which career is best if I don\'t like heavy math?',
    a: 'UI/UX Design and Digital Marketing are fantastic choices! They focus on visual aesthetics, human psychology, storytelling, and empathy rather than advanced calculus or algorithms. In UI/UX, you design screens in Figma; in Digital Marketing, you create campaigns and review simple conversion percentages.',
    suggestedCareer: 'ui-ux-designer',
    suggestedLabel: 'Try UI/UX Simulation'
  },
  {
    q: 'Can I get into tech without a Computer Science degree?',
    a: 'Absolutely, 100% yes! Over 45% of modern tech professionals studied non-CS fields (like Arts, Commerce, Mechanical, or Science). Tech recruiters care about your practical portfolio—for example, personal projects on GitHub for developers, live dashboards for Data Analysts, or Figma case studies for designers.',
    suggestedCareer: 'data-analyst',
    suggestedLabel: 'Explore Data Analyst'
  },
  {
    q: 'What is the main difference between Data Analyst and Software Developer?',
    a: 'Think of a Software Developer as an architect who builds the house (writing code to make the app work and respond when you click buttons). A Data Analyst is like an inspector who looks at how people use the house (analyzing numbers to see which rooms are popular and where improvements are needed).',
    suggestedCareer: 'software-developer',
    suggestedLabel: 'Test Drive Developer Role'
  },
  {
    q: 'How long does it realistically take to learn enough to land an internship?',
    a: 'With consistent practice of 1-2 hours a day, most students gain solid entry-level competence in 3 to 5 months. The secret is "learning by doing"—don\'t just watch videos; complete our interactive workday simulations and build 2 real portfolio projects!',
    suggestedCareer: null,
    suggestedLabel: null
  }
];

export const CareerAIAssistantModal = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hi there! 👋 I\'m your Career Guide. Ask me anything about tech jobs, college degrees, salaries, or which pathway matches your strengths!'
    }
  ]);
  const [inputQuestion, setInputQuestion] = useState('');

  if (!isOpen) return null;

  const handleAsk = (questionText, answerObj = null) => {
    const userMsg = { sender: 'user', text: questionText };
    let aiMsg = null;

    if (answerObj) {
      aiMsg = {
        sender: 'ai',
        text: answerObj.a,
        careerLink: answerObj.suggestedCareer,
        careerLabel: answerObj.suggestedLabel
      };
    } else {
      // Dynamic friendly answer generator
      const lower = questionText.toLowerCase();
      let responseText = 'That\'s a great question! ';
      let careerLink = null;
      let careerLabel = null;

      if (lower.includes('design') || lower.includes('draw') || lower.includes('creative')) {
        responseText += 'If you enjoy visual creativity and empathy, UI/UX Design is a wonderful match. You use tools like Figma to design app screens without needing hardcore coding.';
        careerLink = 'ui-ux-designer';
        careerLabel = 'Explore UI/UX Designer';
      } else if (lower.includes('code') || lower.includes('programming') || lower.includes('python') || lower.includes('app')) {
        responseText += 'Software Development is an incredible journey if you like building things and solving puzzles. Start with JavaScript or Python, and build simple projects to see quick results!';
        careerLink = 'software-developer';
        careerLabel = 'Try Developer Simulation';
      } else if (lower.includes('data') || lower.includes('number') || lower.includes('excel') || lower.includes('sql')) {
        responseText += 'Data Analytics is one of the fastest-growing fields. You don\'t need to be a math genius—learning basic SQL and Excel pivot tables will get you started in just a few weeks.';
        careerLink = 'data-analyst';
        careerLabel = 'Try Data Analyst Workday';
      } else if (lower.includes('salary') || lower.includes('money') || lower.includes('earn')) {
        responseText += 'Tech careers for fresh graduates typically range from ₹4.5 to ₹9 LPA in India ($65,000 to $95,000 in the US). Roles in Software Development and Cybersecurity usually start highest, while UI/UX and Data Analytics offer rapid raises as your portfolio grows.';
      } else {
        responseText += 'The best way to know if a career fits you is to try a 10-minute simulation! Take our Quick Career Quiz to find which field aligns with your natural personality.';
      }

      aiMsg = { sender: 'ai', text: responseText, careerLink, careerLabel };
    }

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInputQuestion('');
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!inputQuestion.trim()) return;
    handleAsk(inputQuestion);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white flex items-center justify-center shadow-md">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                Ask Career AI
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                  Student Friendly
                </span>
              </h3>
              <p className="text-xs text-slate-500">Honest answers to common career questions in plain English.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat History */}
        <div className="overflow-y-auto space-y-3.5 py-4 pr-1 flex-1">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-7 h-7 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold shrink-0 mt-0.5 text-xs">
                  AI
                </div>
              )}
              <div
                className={`p-3.5 rounded-2xl text-xs sm:text-sm max-w-[85%] leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-brand-600 text-white rounded-tr-none'
                    : 'bg-slate-50 border border-slate-200/80 text-slate-800 rounded-tl-none space-y-2'
                }`}
              >
                <p>{m.text}</p>
                {m.careerLink && (
                  <div className="pt-2">
                    <Link
                      to={`/careers/${m.careerLink}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline"
                    >
                      {m.careerLabel || 'Learn more'} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Question Chips */}
        <div className="pt-2 pb-3 border-t border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5 flex items-center gap-1">
            <Lightbulb className="w-3 h-3 text-amber-500" />
            Popular student questions (tap to ask):
          </span>
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {PRESET_FAQS.map((faq, idx) => (
              <button
                key={idx}
                onClick={() => handleAsk(faq.q, faq)}
                className="text-[11px] font-medium text-slate-700 bg-slate-100 hover:bg-brand-50 hover:text-brand-700 border border-slate-200 rounded-lg px-2.5 py-1 whitespace-nowrap transition shrink-0"
              >
                {faq.q}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <form onSubmit={handleCustomSubmit} className="relative flex items-center">
          <input
            type="text"
            placeholder="Type your question in plain words..."
            value={inputQuestion}
            onChange={(e) => setInputQuestion(e.target.value)}
            className="w-full pl-4 pr-12 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
          />
          <button
            type="submit"
            className="absolute right-2 p-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
