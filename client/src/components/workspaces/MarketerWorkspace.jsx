import React, { useState } from 'react';
import { TrendingUp, DollarSign, Target, MousePointerClick, RefreshCw, Sparkles } from 'lucide-react';

export default function MarketerWorkspace({ question, onAction }) {
  const [budget, setBudget] = useState(100000); // 1 Lakh INR
  const [tofuSplit, setTofuSplit] = useState(60); // 60% Prospecting
  const [selectedAudience, setSelectedAudience] = useState('gamers');
  const [activeCreative, setActiveCreative] = useState('ugc');

  // Dynamic calculations based on sliders
  const calculatedImpressions = Math.round((budget / 100) * 1000);
  const calculatedClicks = Math.round(calculatedImpressions * 0.038); // 3.8% CTR
  const calculatedOrders = Math.round(calculatedClicks * 0.05); // 5% conversion
  const calculatedRevenue = calculatedOrders * 1800; // ₹1,800 AOV
  const calculatedROAS = (calculatedRevenue / (budget || 1)).toFixed(2);

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl my-4 text-slate-100 font-sans">
      {/* Workspace Header */}
      <div className="bg-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-700">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-amber-400" />
          <span className="font-semibold text-sm text-slate-200">CareerPath Ad Campaign Simulator</span>
          <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/30">
            Performance Engine
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400">Total Campaign Budget:</span>
          <span className="text-xs font-bold text-amber-400 font-mono">₹{budget.toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* KPI Dashboard Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-slate-950/80 border-b border-slate-800 text-xs">
        <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Ad Impressions</span>
          <span className="text-indigo-400 font-bold text-sm font-mono">{calculatedImpressions.toLocaleString('en-IN')}</span>
        </div>
        <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Clicks (3.8% CTR)</span>
          <span className="text-amber-400 font-bold text-sm font-mono">{calculatedClicks.toLocaleString('en-IN')}</span>
        </div>
        <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Completed Orders</span>
          <span className="text-emerald-400 font-bold text-sm font-mono">{calculatedOrders} purchases</span>
        </div>
        <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Calculated ROAS</span>
          <span className={`font-bold text-sm font-mono ${calculatedROAS >= 3.0 ? 'text-emerald-400' : 'text-amber-400'}`}>
            {calculatedROAS}x Return {calculatedROAS >= 4.0 ? '🔥' : '📈'}
          </span>
        </div>
      </div>

      {/* Interactive Controls & Creative A/B Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800 p-4 gap-4">
        {/* Left: Funnel & Budget Sliders */}
        <div className="space-y-4 text-xs">
          <div>
            <label className="text-slate-300 font-semibold mb-1 block">Adjust Budget: ₹{budget.toLocaleString('en-IN')}</label>
            <input
              type="range"
              min="20000"
              max="500000"
              step="10000"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
              <span>₹20,000 (Testing)</span>
              <span>₹5,00,000 (Mega Scale)</span>
            </div>
          </div>

          <div>
            <label className="text-slate-300 font-semibold mb-1 block">
              Funnel Split: {tofuSplit}% Prospecting (TOFU) / {100 - tofuSplit}% Retargeting (BOFU)
            </label>
            <input
              type="range"
              min="20"
              max="80"
              step="5"
              value={tofuSplit}
              onChange={(e) => setTofuSplit(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              {tofuSplit >= 60 ? '✅ Healthy 60/40 rule: continually replenishing top of funnel.' : '⚠️ Caution: Low prospecting will exhaust retargeting pools soon.'}
            </p>
          </div>

          <div>
            <label className="text-slate-300 font-semibold mb-1.5 block">Target Audience Segment</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'gamers', label: 'PC Gamers (18-35)' },
                { id: 'students', label: 'College Students' },
                { id: 'broad', label: 'General Broad' }
              ].map((aud) => (
                <button
                  key={aud.id}
                  onClick={() => setSelectedAudience(aud.id)}
                  className={`p-2 rounded text-center transition border ${selectedAudience === aud.id ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-semibold' : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:bg-slate-800'}`}
                >
                  {aud.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Ad Creative A/B Preview */}
        <div className="text-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-300">Live Ad Creative Preview</span>
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveCreative('ugc')}
                className={`px-2 py-0.5 rounded text-[11px] ${activeCreative === 'ugc' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                Creative A (UGC Video)
              </button>
              <button
                onClick={() => setActiveCreative('static')}
                className={`px-2 py-0.5 rounded text-[11px] ${activeCreative === 'static' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                Creative B (Static Flyer)
              </button>
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 bg-amber-500 text-slate-900 rounded-full font-bold flex items-center justify-center text-xs">
                SS
              </div>
              <div>
                <p className="font-bold text-slate-200">CareerPath Tech Store</p>
                <p className="text-[10px] text-slate-500">Sponsored • Instagram & TikTok</p>
              </div>
            </div>

            <p className="text-slate-300 text-xs">
              {activeCreative === 'ugc'
                ? '🎧 "I tested 10 headphones in noisy coffee shops so you don\'t have to. The SonicPro silenced everything. 40-hr battery + 25% off today!"'
                : 'BUY NOISE CANCELLING HEADPHONES. 25% DISCOUNT CODE DIWALI25.'}
            </p>

            <div className="h-32 bg-slate-900 rounded-lg border border-slate-800 flex flex-col items-center justify-center text-slate-500 space-y-1">
              <span className="text-2xl">{activeCreative === 'ugc' ? '📱' : '🖼️'}</span>
              <span className="text-[11px]">{activeCreative === 'ugc' ? 'Authentic 9:16 Vertical Reel (4.2% CTR)' : 'Flat Banner Graphic (1.2% CTR)'}</span>
            </div>

            <button className="w-full py-1.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded text-xs transition">
              Shop Now (25% Off)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
