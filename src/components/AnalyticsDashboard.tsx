'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, Users, DollarSign, Activity, ArrowUpRight, Filter, 
  BarChart3, PieChart, ShieldCheck, Zap, Layers, RefreshCw, Sparkles, Globe
} from 'lucide-react'

export default function AnalyticsDashboard() {
  const [activeTab, setActiveTab] = useState<'revenue' | 'conversion' | 'retention' | 'forecasting'>('revenue')
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d')

  return (
    <section id="analytics-dashboard" className="py-24 bg-[#06070c] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Activity className="w-3.5 h-3.5" />
            Executive Command Center
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            A Dashboard Built for Billion-Dollar Scale
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            Real-time MRR revenue tracking, cohort retention matrix, conversion funnels, and autonomous AI predictive forecasting.
          </p>
        </div>

        {/* Realistic Dashboard Container */}
        <div className="glass-panel rounded-2xl border border-white/15 shadow-2xl overflow-hidden bg-[#0b0d16]/90">
          
          {/* Dashboard Header Bar */}
          <div className="bg-[#080a12] px-6 py-4 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold shadow-md">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-white text-base">Acme Corp Global Intelligence</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    LIVE STREAM
                  </span>
                </div>
                <div className="text-xs text-gray-400">Connected: Snowflake • Stripe • Postgres • Salesforce</div>
              </div>
            </div>

            {/* Time Range & Filters */}
            <div className="flex items-center space-x-2 bg-[#06070c] p-1 rounded-xl border border-white/10 text-xs font-medium">
              {(['7d', '30d', '90d', '1y'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setTimeRange(r)}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    timeRange === r
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {r.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Metric Cards Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 border-b border-white/10 bg-[#06070c]/50">
            <div className="p-4 rounded-xl bg-[#080a12] border border-white/5">
              <div className="text-xs font-mono text-gray-400 mb-1 flex items-center justify-between">
                <span>MONTHLY RECURRING REVENUE</span>
                <DollarSign className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold text-white">$428,950</div>
              <div className="text-[11px] text-emerald-400 font-mono mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                <span>+24.8% vs last month</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#080a12] border border-white/5">
              <div className="text-xs font-mono text-gray-400 mb-1 flex items-center justify-between">
                <span>ACTIVE SUBSCRIBERS</span>
                <Users className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="text-2xl font-bold text-white">18,420</div>
              <div className="text-[11px] text-cyan-400 font-mono mt-1">+1,240 new this week</div>
            </div>

            <div className="p-4 rounded-xl bg-[#080a12] border border-white/5">
              <div className="text-xs font-mono text-gray-400 mb-1 flex items-center justify-between">
                <span>FREE-TO-PAID CONVERSION</span>
                <Zap className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <div className="text-2xl font-bold text-white">6.42%</div>
              <div className="text-[11px] text-purple-400 font-mono mt-1">+1.8% benchmark lead</div>
            </div>

            <div className="p-4 rounded-xl bg-[#080a12] border border-white/5">
              <div className="text-xs font-mono text-gray-400 mb-1 flex items-center justify-between">
                <span>NET RETENTION RATE (NDR)</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold text-white">138%</div>
              <div className="text-[11px] text-emerald-400 font-mono mt-1">Best-in-class tier</div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-white/10 bg-[#080a12] px-6">
            {[
              { id: 'revenue', label: 'Revenue Tracking & ARR' },
              { id: 'conversion', label: 'Conversion Funnels' },
              { id: 'retention', label: 'N-Day Cohort Retention' },
              { id: 'forecasting', label: 'AI Growth Forecast' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3.5 px-4 text-xs font-semibold font-mono border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-indigo-500 text-white bg-indigo-500/10'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Display */}
          <div className="p-6 bg-[#06070c]">
            {activeTab === 'revenue' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-indigo-400" />
                    REVENUE GROWTH TRAJECTORY ($ MRR)
                  </h3>
                  <span className="text-xs text-emerald-400 font-mono">+24.8% QoQ Growth</span>
                </div>

                {/* Simulated Chart Bars */}
                <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2 px-4 bg-[#080a12] rounded-xl border border-white/10">
                  {[
                    { month: 'Jan', val: 40 },
                    { month: 'Feb', val: 48 },
                    { month: 'Mar', val: 55 },
                    { month: 'Apr', val: 62 },
                    { month: 'May', val: 78 },
                    { month: 'Jun', val: 85 },
                    { month: 'Jul', val: 92 },
                    { month: 'Aug', val: 100 },
                  ].map((bar, bIdx) => (
                    <div key={bIdx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600 via-indigo-500 to-cyan-400 group-hover:brightness-125 transition-all shadow-md"
                        style={{ height: `${bar.val}%` }}
                      />
                      <span className="text-[11px] font-mono text-gray-400">{bar.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'conversion' && (
              <div className="space-y-4 font-mono text-xs">
                <div className="text-gray-400 mb-2">FULL FUNNEL USER CONVERSION STEPS</div>
                {[
                  { step: '1. Website Visitors', count: '142,000', pct: '100%', color: 'bg-indigo-500' },
                  { step: '2. Free Trial Signups', count: '18,420', pct: '13.0%', color: 'bg-indigo-600' },
                  { step: '3. Product Onboarding Complete', count: '12,100', pct: '8.5%', color: 'bg-purple-500' },
                  { step: '4. Paid Pro Conversion', count: '1,180', pct: '6.4%', color: 'bg-emerald-500' },
                ].map((f, fIdx) => (
                  <div key={fIdx} className="p-3 rounded-xl bg-[#080a12] border border-white/10 flex items-center justify-between">
                    <span className="text-white font-bold">{f.step}</span>
                    <div className="flex items-center space-x-4">
                      <span className="text-gray-300">{f.count}</span>
                      <span className="px-2 py-0.5 rounded bg-white/5 text-cyan-300 font-bold border border-white/10">
                        {f.pct}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'retention' && (
              <div className="space-y-4 font-mono text-xs">
                <div className="text-gray-400 mb-2">N-DAY USER RETENTION MATRIX (COHORT ANALYSIS)</div>
                <div className="grid grid-cols-5 gap-2 text-center text-[11px]">
                  <div className="p-2 bg-gray-900 rounded font-bold text-gray-400">Cohort</div>
                  <div className="p-2 bg-indigo-900/40 text-indigo-300 rounded font-bold">Day 1</div>
                  <div className="p-2 bg-indigo-900/40 text-indigo-300 rounded font-bold">Day 7</div>
                  <div className="p-2 bg-indigo-900/40 text-indigo-300 rounded font-bold">Day 30</div>
                  <div className="p-2 bg-indigo-900/40 text-indigo-300 rounded font-bold">Day 90</div>

                  {['May 2026', 'Jun 2026', 'Jul 2026', 'Aug 2026'].map((row, rIdx) => (
                    <React.Fragment key={rIdx}>
                      <div className="p-2 bg-[#080a12] text-gray-300 rounded border border-white/5">{row}</div>
                      <div className="p-2 bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">94.2%</div>
                      <div className="p-2 bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">82.1%</div>
                      <div className="p-2 bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/30">74.8%</div>
                      <div className="p-2 bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/30">68.5%</div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'forecasting' && (
              <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-xs font-mono text-gray-200 space-y-3">
                <div className="flex items-center space-x-2 text-cyan-400 font-bold text-sm">
                  <Sparkles className="w-4 h-4" />
                  <span>AI MONTE CARLO FORECAST MODEL</span>
                </div>
                <p className="text-gray-300 leading-relaxed font-sans text-sm">
                  Based on current acquisition velocity, customer expansion, and retention trends, Pulse AI predicts <strong className="text-emerald-400">$640,000 MRR (+49% ARR)</strong> by Q4 2026 with 95% statistical probability.
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
