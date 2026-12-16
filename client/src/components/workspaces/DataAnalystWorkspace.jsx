import React, { useState } from 'react';
import { BarChart3, Filter, ArrowUpDown, PieChart, TrendingUp, Search } from 'lucide-react';

export default function DataAnalystWorkspace({ question, onAction }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [sortField, setSortField] = useState('q3Revenue');
  const [sortAsc, setSortAsc] = useState(false);

  const initialData = [
    { id: 1, region: 'South Zone (Bengaluru)', category: 'Audio & Sound', q1Sales: 180, q2Sales: 195, q3Sales: 210, returnRate: 2.8, delays: 3.2 },
    { id: 2, region: 'West Zone (Mumbai)', category: 'Smartphones', q1Sales: 160, q2Sales: 170, q3Sales: 178, returnRate: 3.2, delays: 2.9 },
    { id: 3, region: 'East Zone (Kolkata)', category: 'Laptops', q1Sales: 95, q2Sales: 102, q3Sales: 108, returnRate: 3.9, delays: 4.1 },
    { id: 4, region: 'North Zone (Delhi Hub)', category: 'Smartphones', q1Sales: 135, q2Sales: 145, q3Sales: 92, returnRate: 12.4, delays: 15.2 },
    { id: 5, region: 'North Zone (Delhi Hub)', category: 'Laptops', q1Sales: 85, q2Sales: 90, q3Sales: 52, returnRate: 16.5, delays: 16.8 },
  ];

  const filteredData = initialData
    .filter((row) => selectedRegion === 'All' || row.region.includes(selectedRegion))
    .filter((row) => !searchTerm || row.category.toLowerCase().includes(searchTerm.toLowerCase()) || row.region.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      return sortAsc ? valA - valB : valB - valA;
    });

  const totalQ3 = filteredData.reduce((acc, row) => acc + row.q3Sales, 0);
  const avgReturns = (filteredData.reduce((acc, row) => acc + row.returnRate, 0) / (filteredData.length || 1)).toFixed(1);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl my-4 text-slate-100 font-sans">
      {/* Workspace Header */}
      <div className="bg-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-700">
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-emerald-400" />
          <span className="font-semibold text-sm text-slate-200">CareerPath Data Analytics Studio</span>
          <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
            Telemetry Database
          </span>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search data..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded pl-8 pr-3 py-1 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            <option value="All">All Regions</option>
            <option value="North">North Zone (Delhi)</option>
            <option value="South">South Zone (Bengaluru)</option>
            <option value="West">West Zone (Mumbai)</option>
            <option value="East">East Zone (Kolkata)</option>
          </select>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-3 gap-2 p-3 bg-slate-950/70 border-b border-slate-800 text-xs">
        <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Filtered Total Q3 Sales</span>
          <span className="text-emerald-400 font-bold text-sm">₹{totalQ3} Lakhs</span>
        </div>
        <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Avg Product Return Rate</span>
          <span className={`font-bold text-sm ${avgReturns > 5 ? 'text-rose-400' : 'text-emerald-400'}`}>
            {avgReturns}% {avgReturns > 5 ? '⚠️ High' : '✅ Normal'}
          </span>
        </div>
        <div className="p-2.5 rounded bg-slate-900 border border-slate-800">
          <span className="text-slate-400 block text-[11px]">Rows Loaded</span>
          <span className="text-indigo-300 font-bold text-sm">{filteredData.length} records</span>
        </div>
      </div>

      {/* Interactive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-slate-800/80 text-slate-300 border-b border-slate-700">
            <tr>
              <th className="p-3 font-semibold">Region / Hub</th>
              <th className="p-3 font-semibold">Category</th>
              <th
                onClick={() => handleSort('q3Sales')}
                className="p-3 font-semibold cursor-pointer hover:text-emerald-300 transition"
              >
                <div className="flex items-center space-x-1">
                  <span>Q3 Sales (Lakhs)</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort('returnRate')}
                className="p-3 font-semibold cursor-pointer hover:text-emerald-300 transition"
              >
                <div className="flex items-center space-x-1">
                  <span>Return Rate</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort('delays')}
                className="p-3 font-semibold cursor-pointer hover:text-emerald-300 transition"
              >
                <div className="flex items-center space-x-1">
                  <span>Avg Shipping Delay</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            {filteredData.map((row) => (
              <tr key={row.id} className="hover:bg-slate-800/40 transition">
                <td className="p-3 font-medium text-slate-200">{row.region}</td>
                <td className="p-3">{row.category}</td>
                <td className="p-3 font-mono text-emerald-400 font-semibold">₹{row.q3Sales} L</td>
                <td className={`p-3 font-mono font-semibold ${row.returnRate > 5 ? 'text-rose-400' : 'text-slate-300'}`}>
                  {row.returnRate}%
                </td>
                <td className={`p-3 font-mono ${row.delays > 5 ? 'text-rose-400 font-semibold' : 'text-slate-400'}`}>
                  {row.delays} days {row.delays > 10 ? '🚨' : ''}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Analyst Tip Footer */}
      <div className="p-2.5 bg-slate-950 text-[11px] text-slate-400 border-t border-slate-800 flex items-center justify-between">
        <span>💡 Tip: Click column headers to sort ascending / descending. Filter by region to isolate North Zone issues.</span>
        <span className="text-emerald-400 font-mono">Status: Connected (200 OK)</span>
      </div>
    </div>
  );
}
