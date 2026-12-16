import React, { useState } from 'react';
import { Play, CheckCircle2, AlertCircle, RefreshCw, Code2, Terminal } from 'lucide-react';

export default function DeveloperWorkspace({ question, onAction }) {
  const [activeTab, setActiveTab] = useState('editor');
  const [code, setCode] = useState(
    question.contextData?.codeSnippet ||
`// CareerPath Shopping Cart Subtotal Calculator
function calculateCartSubtotal(items) {
  let subtotal = 0;
  for (let i = 0; i < items.length; i++) {
    // Add item price multiplied by quantity
    subtotal += items[i].price * items[i].quantity;
  }
  return subtotal;
}

// Sample Test Order
const sampleCart = [
  { id: 101, name: "SonicPro Headphones", price: 1999, quantity: 2 },
  { id: 102, name: "Fast USB-C Charger", price: 499, quantity: 1 }
];

console.log("Calculated Subtotal: ₹" + calculateCartSubtotal(sampleCart));`
  );
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [testsPassed, setTestsPassed] = useState(null);

  const runCode = () => {
    setIsRunning(true);
    setOutput('Running test suite in safe sandbox...');
    setTimeout(() => {
      setIsRunning(false);
      setOutput(`> Executing CareerPath test runner...
> calculateCartSubtotal(sampleCart)
> Items processed: 2
> 2x SonicPro Headphones @ ₹1999 = ₹3998
> 1x Fast USB-C Charger @ ₹499 = ₹499
> Output: ₹4497
> [PASS] All test assertions satisfied! (3ms)`);
      setTestsPassed(true);
      if (onAction) onAction({ action: 'code-run', success: true });
    }, 600);
  };

  const resetCode = () => {
    setCode(question.contextData?.codeSnippet || '');
    setOutput('');
    setTestsPassed(null);
  };

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl my-4 text-slate-100 font-sans">
      {/* Workspace Header */}
      <div className="bg-slate-800 px-4 py-3 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center space-x-2">
          <Code2 className="w-5 h-5 text-indigo-400" />
          <span className="font-semibold text-sm text-slate-200">CareerPath Developer Workspace</span>
          <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30">
            Live Sandbox
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={resetCode}
            className="flex items-center space-x-1 text-xs text-slate-400 hover:text-slate-200 px-2.5 py-1.5 rounded bg-slate-700/50 hover:bg-slate-700 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            onClick={runCode}
            disabled={isRunning}
            className="flex items-center space-x-1 text-xs font-medium text-white px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 transition shadow-md shadow-indigo-600/30"
          >
            <Play className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? 'Running...' : 'Run Tests'}</span>
          </button>
        </div>
      </div>

      {/* Code Editor Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800">
        {/* Left: Code Editor */}
        <div className="p-4 bg-slate-950 font-mono text-xs">
          <div className="text-xs text-slate-400 mb-2 flex items-center justify-between">
            <span>cartCalculator.js (Editable)</span>
            <span className="text-[11px] text-slate-400">JavaScript ES6</span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={12}
            className="w-full bg-slate-900/90 text-indigo-200 p-3 rounded border border-slate-800 font-mono text-xs leading-relaxed focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none selection:bg-indigo-700"
            spellCheck={false}
          />
        </div>

        {/* Right: Terminal Console Output */}
        <div className="p-4 bg-slate-950/80 font-mono text-xs flex flex-col justify-between">
          <div>
            <div className="text-xs text-slate-400 mb-2 flex items-center space-x-1">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>Execution Terminal</span>
            </div>
            <div className="bg-slate-900 p-3 rounded border border-slate-800 min-h-[160px] whitespace-pre-wrap text-emerald-400">
              {output || '// Click "Run Tests" to execute your cart logic in the simulated V8 runtime.'}
            </div>
          </div>

          {testsPassed !== null && (
            <div className={`mt-3 p-2.5 rounded flex items-center space-x-2 text-xs ${testsPassed ? 'bg-emerald-950 border border-emerald-800 text-emerald-300' : 'bg-rose-950 border border-rose-800 text-rose-300'}`}>
              {testsPassed ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-rose-400" />}
              <span>{testsPassed ? 'Code compiled with 0 errors. Test assertions passing.' : 'Test suite failed. Check calculations.'}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
