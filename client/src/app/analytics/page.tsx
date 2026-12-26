"use client";

import { Calendar, DownloadCloud, ChevronLeft, ChevronRight, Circle } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, AreaChart, Area, PieChart, Pie, Cell } from "recharts";

const progressData = [
  { name: 'Sprint 1', actual: 20, projection: 25 },
  { name: 'Sprint 2', actual: 45, projection: 40 },
  { name: 'Sprint 3', actual: 65, projection: 60 },
  { name: 'Sprint 4', actual: 80, projection: 85 },
  { name: 'Sprint 5', actual: 110, projection: 100 },
  { name: 'Sprint 6', actual: 130, projection: 120 },
];

const workloadData = [
  { name: 'Backend', value: 45, color: '#6366f1' },
  { name: 'Frontend', value: 30, color: '#4f46e5' },
  { name: 'Design', value: 15, color: '#818cf8' },
  { name: 'QA', value: 10, color: '#a5b4fc' },
];

export default function AnalyticsPage() {
  return (
    <AppShell>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 py-5 md:py-8 h-full flex flex-col">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 mb-6 sm:mb-8 shrink-0">
          <div>
            <h1 className="text-2xl sm:text-[32px] md:text-[40px] font-extrabold tracking-tight text-white mb-1 sm:mb-2">
              System Performance
            </h1>
            <p className="text-[13px] sm:text-[14px] md:text-[15px] font-medium text-zinc-400">
              Real-time velocity and efficiency metrics across all engineering squads.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button onClick={() => console.log('Filter by last 30 days applied!')} className="h-10 sm:h-11 px-3.5 sm:px-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 text-xs sm:text-[13px] font-bold flex items-center gap-2 transition-all cursor-pointer">
              <Calendar className="w-4 h-4 text-zinc-400" /> Last 30 Days
            </button>
            <button onClick={() => console.log('Exporting report...')} className="h-10 sm:h-11 px-4 sm:px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-[13px] font-bold flex items-center gap-2 transition-all cursor-pointer">
              <DownloadCloud className="w-4 h-4" /> Export Report
            </button>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-y-auto custom-scrollbar pb-10">
          
          {/* Top Row */}
          <div className="lg:col-span-8 flex flex-col bg-zinc-900 border border-zinc-800 rounded-xl p-6 md:p-8 relative overflow-hidden group">
            <div className="flex items-start justify-between mb-8 z-10">
              <div>
                <h3 className="text-[18px] font-bold text-white mb-1">Project Progress</h3>
                <p className="text-[12px] font-medium text-zinc-400">Cumulative throughput vs. estimated roadmap</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-indigo-500"></div>
                  <span className="text-[11px] font-bold text-white">Actual</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-500"></div>
                  <span className="text-[11px] font-bold text-zinc-400">Projection</span>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full relative min-h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                    itemStyle={{ color: '#e4e4e7' }}
                  />
                  <Area type="monotone" dataKey="actual" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" />
                  <Line type="monotone" dataKey="projection" stroke="#71717a" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-xl p-6 md:p-8 flex flex-col">
            <h3 className="text-[18px] font-bold text-white mb-1">Team Workload</h3>
            <p className="text-[12px] font-medium text-zinc-400 mb-8">Resource allocation distribution</p>
            
            <div className="flex-1 flex flex-col items-center justify-center relative min-h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={workloadData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {workloadData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                    itemStyle={{ color: '#e4e4e7', fontWeight: 'bold' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[28px] font-black text-white leading-none">124</span>
                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest mt-1">Tickets</span>
              </div>
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 gap-y-4 mt-6">
              {workloadData.map((item, i) => (
                 <div key={i} className="flex items-center gap-2">
                    <Circle className="w-2.5 h-2.5 fill-current" style={{ color: item.color }} />
                    <span className="text-[11px] font-bold text-zinc-300">{item.name} ({item.value}%)</span>
                 </div>
              ))}
            </div>
          </div>

          {/* Bottom Row */}
          <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-xl p-6 md:p-8 flex flex-col relative">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[18px] font-bold text-white">Velocity</h3>
              <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-black tracking-widest">+8.4%</span>
            </div>
            <div className="flex-1 flex items-end justify-between gap-2 h-[150px] mb-6">
              <div className="w-full bg-zinc-800 rounded-sm hover:bg-zinc-700 transition-colors h-[40%]"></div>
              <div className="w-full bg-zinc-800 rounded-sm hover:bg-zinc-700 transition-colors h-[55%]"></div>
              <div className="w-full bg-zinc-800 rounded-sm hover:bg-zinc-700 transition-colors h-[45%]"></div>
              <div className="w-full bg-zinc-800 rounded-sm hover:bg-zinc-700 transition-colors h-[70%]"></div>
              <div className="w-full bg-zinc-800 rounded-sm hover:bg-zinc-700 transition-colors h-[60%]"></div>
              <div className="w-full bg-zinc-800 rounded-sm hover:bg-zinc-700 transition-colors h-[85%]"></div>
              <div className="w-full bg-indigo-600 rounded-sm h-[100%] shadow-[0_0_15px_rgba(99,102,241,0.2)]"></div>
            </div>
            <div className="flex items-center justify-between border-t border-zinc-800 pt-4">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Sprints 10-15</span>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Avg 42 Pts</span>
            </div>
          </div>

          <div className="lg:col-span-8 bg-zinc-900 border border-zinc-800 rounded-xl p-6 md:p-8 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[18px] font-bold text-white">Weekly Productivity</h3>
              <div className="flex items-center gap-2">
                <button onClick={() => console.log('Navigated to previous week')} className="w-7 h-7 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors"><ChevronLeft className="w-4 h-4 text-zinc-400" /></button>
                <button onClick={() => console.log('Navigated to next week')} className="w-7 h-7 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors"><ChevronRight className="w-4 h-4 text-zinc-400" /></button>
              </div>
            </div>
            
            <div className="flex-1 relative flex flex-col h-[150px]">
              {/* Grid Lines */}
              <div className="absolute inset-0 flex flex-col justify-between opacity-10 pointer-events-none">
                <div className="border-b border-white w-full"></div>
                <div className="border-b border-white w-full"></div>
                <div className="border-b border-white w-full"></div>
                <div className="border-b border-white w-full"></div>
              </div>
              
              <div className="flex-1 flex items-end justify-between px-2 sm:px-6 relative z-10 gap-2 sm:gap-6 mt-4">
                {[
                  { d: "Mon", h1: "40%", h2: "30%" },
                  { d: "Tue", h1: "60%", h2: "45%" },
                  { d: "Wed", h1: "85%", h2: "55%" },
                  { d: "Thu", h1: "70%", h2: "65%" },
                  { d: "Fri", h1: "95%", h2: "80%" },
                  { d: "Sat", h1: "20%", h2: "10%" },
                  { d: "Sun", h1: "15%", h2: "15%" },
                ].map((day, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                    <div className="flex-1 w-full flex items-end justify-center gap-1 sm:gap-2 h-full">
                      <div className="w-1/2 max-w-[12px] bg-zinc-700 group-hover:bg-zinc-600 transition-colors rounded-sm rounded-b-none" style={{ height: day.h2 }}></div>
                      <div className="w-1/2 max-w-[12px] bg-indigo-500/80 group-hover:bg-indigo-500 transition-colors rounded-sm rounded-b-none" style={{ height: day.h1 }}></div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between px-2 sm:px-6 mt-4">
                 {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                    <div key={d} className="flex-1 text-center text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{d}</div>
                 ))}
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </AppShell>
  );
}
