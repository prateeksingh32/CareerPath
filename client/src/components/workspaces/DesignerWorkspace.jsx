import React, { useState } from 'react';
import { Palette, Eye, CheckCircle2, Smartphone, Layout, Sliders } from 'lucide-react';

export default function DesignerWorkspace({ question, onAction }) {
  const [activeVariant, setActiveVariant] = useState('B'); // Variant A = Cluttered; Variant B = Clean
  const [showTouchTargets, setShowTouchTargets] = useState(false);
  const [showContrastCheck, setShowContrastCheck] = useState(false);

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl my-4 text-slate-100 font-sans">
      {/* Workspace Header */}
      <div className="bg-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-700">
        <div className="flex items-center space-x-2">
          <Palette className="w-5 h-5 text-purple-400" />
          <span className="font-semibold text-sm text-slate-200">CareerPath UI/UX Design Studio</span>
          <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30">
            Figma Prototype Viewer
          </span>
        </div>

        {/* Variant & Inspector Controls */}
        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={() => setShowTouchTargets(!showTouchTargets)}
            className={`px-2.5 py-1 rounded transition flex items-center space-x-1 ${showTouchTargets ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{showTouchTargets ? 'Hide 48px Touch Overlay' : 'Inspect Touch Targets'}</span>
          </button>
          <button
            onClick={() => setShowContrastCheck(!showContrastCheck)}
            className={`px-2.5 py-1 rounded transition flex items-center space-x-1 ${showContrastCheck ? 'bg-purple-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showContrastCheck ? 'Hide Contrast' : 'WCAG Contrast'}</span>
          </button>
        </div>
      </div>

      {/* Variant Selector Tabs */}
      <div className="bg-slate-950 px-4 py-2 flex items-center space-x-4 border-b border-slate-800 text-xs">
        <span className="text-slate-400">Design Comparison:</span>
        <button
          onClick={() => setActiveVariant('A')}
          className={`pb-1 font-medium border-b-2 transition ${activeVariant === 'A' ? 'border-rose-500 text-rose-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          Variant A (Legacy Cluttered Checkout)
        </button>
        <button
          onClick={() => setActiveVariant('B')}
          className={`pb-1 font-medium border-b-2 transition ${activeVariant === 'B' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          Variant B (Optimized 1-Click Mobile Checkout) ✨
        </button>
      </div>

      {/* Wireframe Simulation Canvas */}
      <div className="p-6 bg-slate-950/60 flex justify-center items-center">
        {/* Mobile Phone Mockup Frame */}
        <div className="w-full max-w-sm bg-white text-slate-900 rounded-3xl p-4 shadow-2xl border-4 border-slate-700 relative overflow-hidden">
          {/* Phone Top Notch */}
          <div className="w-24 h-4 bg-slate-800 mx-auto rounded-full mb-3" />

          {activeVariant === 'A' ? (
            /* Cluttered Variant A */
            <div className="space-y-3 text-xs">
              <div className="bg-rose-100 text-rose-800 p-2 rounded text-[11px] font-bold">
                ⚠️ Legacy: 14 mandatory fields, tiny 14px buttons, low contrast
              </div>
              <div className="border border-slate-200 p-2 rounded">
                <span className="text-[10px] text-slate-400">ITEM</span>
                <p className="font-bold">SonicPro Wireless Headphones</p>
                <p className="text-slate-500">₹2,499</p>
              </div>
              <input disabled placeholder="Full Name" className="w-full p-1.5 border text-xs rounded bg-slate-50" />
              <input disabled placeholder="Fax Number (Mandatory)" className="w-full p-1.5 border text-xs rounded bg-slate-50" />
              <input disabled placeholder="Mother's Maiden Name" className="w-full p-1.5 border text-xs rounded bg-slate-50" />
              <div className="flex items-center space-x-1 text-[10px] text-slate-400">
                <input type="checkbox" defaultChecked />
                <span>Pre-checked ₹499 monthly insurance subscription</span>
              </div>
              <button className="w-full bg-slate-400 text-white text-[10px] py-1 rounded cursor-not-allowed">
                Small Submit (16px height)
              </button>
            </div>
          ) : (
            /* Clean Variant B */
            <div className="space-y-3 text-xs">
              <div className="bg-emerald-100 text-emerald-800 p-2 rounded text-[11px] font-semibold flex items-center justify-between">
                <span>✨ Step 1 of 2: Express Checkout</span>
                <span className="text-emerald-700 font-bold">Free Delivery</span>
              </div>
              <div className="flex items-center space-x-3 p-2 border border-slate-200 rounded-lg bg-slate-50">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center font-bold text-lg">
                  🎧
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">SonicPro Headphones</h4>
                  <p className="text-indigo-600 font-bold">₹1,999 <span className="text-slate-400 line-through text-[11px]">₹2,499</span></p>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-700 block">Deliver to PIN Code</label>
                <div className="flex space-x-2">
                  <input
                    disabled
                    value="560001 (Bengaluru Hub)"
                    className="flex-1 p-2 border border-slate-300 text-xs rounded-lg bg-slate-100 font-medium text-slate-800"
                  />
                  <span className="text-emerald-600 text-xs self-center font-semibold">✓ In Stock</span>
                </div>
              </div>

              {/* Thumb Zone CTA Button */}
              <div className="relative pt-2">
                {showTouchTargets && (
                  <div className="absolute inset-0 bg-rose-500/20 border-2 border-dashed border-rose-500 rounded-xl flex items-center justify-center pointer-events-none z-10">
                    <span className="text-[10px] font-bold text-rose-800 bg-white px-1 rounded shadow">
                      48px Minimum Ergonomic Touch Target
                    </span>
                  </div>
                )}
                <button className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition">
                  <span>Pay ₹1,999 with 1-Click UPI</span>
                </button>
              </div>

              {showContrastCheck && (
                <div className="p-2 bg-purple-50 border border-purple-200 rounded text-[11px] text-purple-900 space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>Contrast Ratio: 14.8:1</span>
                    <span className="text-emerald-700">WCAG AAA PASS</span>
                  </div>
                  <p className="text-[10px] text-purple-700">Dark text on white canvas complies with highest accessibility guidelines.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Designer Feedback Footer */}
      <div className="p-3 bg-slate-950 text-xs text-slate-400 border-t border-slate-800 flex items-center justify-between">
        <span>🎨 Prototype Mode: Toggle between Variant A and B to analyze mobile checkout friction reduction.</span>
        <span className="text-purple-400 font-medium">Figma Token: design.system.v2</span>
      </div>
    </div>
  );
}
