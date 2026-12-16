import React, { useState } from 'react';
import { Layers, ArrowRight, CheckCircle2, AlertTriangle, Clock, User, ShieldAlert } from 'lucide-react';

export default function ProjectCoordinatorWorkspace({ question, onAction }) {
  const [tasks, setTasks] = useState([
    { id: 't1', title: '1-Click Checkout Wireframes', assignee: 'Maya (UI/UX)', column: 'done', points: 5, blocked: false },
    { id: 't2', title: 'Cart Subtotal API & State', assignee: 'Dev Team', column: 'review', points: 8, blocked: false },
    { id: 't3', title: 'Payment Gateway Integration', assignee: 'Lead Backend', column: 'inprogress', points: 8, blocked: true, blockerReason: 'Waiting for Bank API test credentials' },
    { id: 't4', title: 'Festive Flash Sale Landing Page', assignee: 'Growth Team', column: 'inprogress', points: 5, blocked: false },
    { id: 't5', title: 'Automated Cart Recovery Email Drip', assignee: 'Marketing Lead', column: 'todo', points: 3, blocked: false },
    { id: 't6', title: 'Performance Load Testing (3000 RPS)', assignee: 'DevOps Lead', column: 'todo', points: 5, blocked: false },
  ]);

  const columns = [
    { id: 'todo', title: 'To Do (Backlog)', color: 'border-slate-600' },
    { id: 'inprogress', title: 'In Progress (WIP: 2)', color: 'border-indigo-500' },
    { id: 'review', title: 'In Review / QA', color: 'border-amber-500' },
    { id: 'done', title: 'Done (Delivered)', color: 'border-emerald-500' },
  ];

  const moveTask = (taskId, direction) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const colOrder = ['todo', 'inprogress', 'review', 'done'];
        const currentIdx = colOrder.indexOf(t.column);
        let nextIdx = direction === 'forward' ? currentIdx + 1 : currentIdx - 1;
        if (nextIdx < 0 || nextIdx >= colOrder.length) return t;
        return { ...t, column: colOrder[nextIdx] };
      })
    );
  };

  const toggleBlocker = (taskId) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        return {
          ...t,
          blocked: !t.blocked,
          blockerReason: !t.blocked ? 'Marked blocked during Standup' : ''
        };
      })
    );
  };

  const inProgressCount = tasks.filter((t) => t.column === 'inprogress').length;
  const isWipExceeded = inProgressCount > 2;

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl my-4 text-slate-100 font-sans">
      {/* Workspace Header */}
      <div className="bg-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-700">
        <div className="flex items-center space-x-2">
          <Layers className="w-5 h-5 text-cyan-400" />
          <span className="font-semibold text-sm text-slate-200">CareerPath Agile Sprint Board</span>
          <span className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-500/30">
            Sprint 14 • Diwali Release
          </span>
        </div>

        {/* WIP Guard Status */}
        <div className="flex items-center space-x-2 text-xs">
          {isWipExceeded ? (
            <span className="bg-rose-950 border border-rose-800 text-rose-300 px-2.5 py-1 rounded flex items-center space-x-1 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
              <span>WIP Limit Exceeded! ({inProgressCount}/2 active)</span>
            </span>
          ) : (
            <span className="bg-emerald-950 border border-emerald-800 text-emerald-300 px-2.5 py-1 rounded flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>WIP Guard Active ({inProgressCount}/2 in progress)</span>
            </span>
          )}
        </div>
      </div>

      {/* Interactive Kanban Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 bg-slate-950/70">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.column === col.id);
          return (
            <div key={col.id} className="bg-slate-900/90 rounded-lg p-2.5 border border-slate-800 flex flex-col justify-between min-h-[220px]">
              <div>
                <div className={`flex items-center justify-between pb-2 mb-2 border-b-2 ${col.color}`}>
                  <span className="text-xs font-bold text-slate-200">{col.title}</span>
                  <span className="text-[11px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded-full font-mono">
                    {colTasks.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {colTasks.map((t) => (
                    <div
                      key={t.id}
                      className={`p-2.5 rounded-lg border text-xs transition shadow-sm ${t.blocked ? 'bg-rose-950/40 border-rose-800' : 'bg-slate-800/80 border-slate-700/80 hover:border-slate-600'}`}
                    >
                      <div className="flex items-start justify-between gap-1 mb-1">
                        <span className="font-semibold text-slate-200 leading-tight">{t.title}</span>
                        <span className="text-[10px] bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded font-mono shrink-0">
                          {t.points} pts
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                        <span className="flex items-center space-x-1">
                          <User className="w-3 h-3 text-cyan-400" />
                          <span>{t.assignee}</span>
                        </span>
                        <button
                          onClick={() => toggleBlocker(t.id)}
                          title="Click to toggle blocker status"
                          className={`text-[10px] px-1.5 py-0.5 rounded border transition ${t.blocked ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-700 text-slate-400 hover:text-slate-200 border-slate-600'}`}
                        >
                          {t.blocked ? 'Blocked 🚨' : 'Flag Blocker'}
                        </button>
                      </div>

                      {t.blocked && t.blockerReason && (
                        <div className="mt-2 text-[10px] bg-rose-950/90 text-rose-300 p-1.5 rounded border border-rose-800 flex items-center space-x-1">
                          <ShieldAlert className="w-3 h-3 text-rose-400 shrink-0" />
                          <span>{t.blockerReason}</span>
                        </div>
                      )}

                      {/* Card Move Actions */}
                      <div className="flex justify-end space-x-1 mt-2.5 pt-1.5 border-t border-slate-700/40">
                        {col.id !== 'todo' && (
                          <button
                            onClick={() => moveTask(t.id, 'back')}
                            className="text-[10px] text-slate-400 hover:text-slate-200 px-1.5 py-0.5 rounded bg-slate-700/60"
                          >
                            ← Back
                          </button>
                        )}
                        {col.id !== 'done' && (
                          <button
                            onClick={() => moveTask(t.id, 'forward')}
                            className="text-[10px] text-cyan-300 hover:text-cyan-100 px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-800"
                          >
                            Advance →
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  {colTasks.length === 0 && (
                    <div className="p-4 text-center text-slate-600 text-xs italic">
                      No tasks in this lane
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Coordinator Standup Footer */}
      <div className="p-3 bg-slate-950 text-xs text-slate-400 border-t border-slate-800 flex items-center justify-between">
        <span>📋 Coordinator Tip: Move cards across lanes to visualize delivery flow. Keep WIP under 2 to prevent multitasking delays.</span>
        <span className="text-cyan-400 font-medium">Sprint Goal: Checkout Go-Live</span>
      </div>
    </div>
  );
}
