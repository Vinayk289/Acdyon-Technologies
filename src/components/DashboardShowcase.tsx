/* eslint-disable @next/next/no-img-element */
'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  GitBranch, GitCommit, CheckCircle2, Clock, RotateCcw, Search, Filter, 
  Terminal, ShieldCheck, Activity, BarChart3, ChevronDown, ExternalLink, 
  Layers, ArrowUpRight, Zap, RefreshCw, Cpu, Globe
} from 'lucide-react'

const MOCK_DEPLOYMENTS = [
  {
    id: 'dep_89f2a',
    commit: 'a8f92b4',
    message: 'feat: add AI optimization pipeline & edge streaming',
    author: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    branch: 'main',
    env: 'Production',
    status: 'READY',
    duration: '1.4s',
    time: '2 minutes ago',
    logs: [
      '00:00:01 [info] Triggered by GitHub push to refs/heads/main',
      '00:00:01 [info] Preparing isolated runner container node-v20-alpine',
      '00:00:02 [build] Running pnpm build --filter=@acme/web',
      '00:00:03 [build] Compiled 142 pages in 1,280ms',
      '00:00:03 [deploy] Uploading OCI layers to AWS East & EU Central',
      '00:00:04 [success] Health check OK (200 OK). Promoted to Production.',
    ],
  },
  {
    id: 'dep_77c1b',
    commit: 'f32c901',
    message: 'fix: resolve race condition in token refresh worker',
    author: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    branch: 'main',
    env: 'Production',
    status: 'READY',
    duration: '1.2s',
    time: '1 hour ago',
    logs: [
      '00:00:01 [info] Triggered by GitHub PR merge #128',
      '00:00:02 [build] Building TypeScript bundle',
      '00:00:03 [success] Deployment live at https://acme-app.autodeploy.app',
    ],
  },
  {
    id: 'dep_66e04',
    commit: 'e912ab0',
    message: 'refactor: migrate database pool to Prisma accelerate',
    author: 'David Kim',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    branch: 'staging',
    env: 'Staging',
    status: 'READY',
    duration: '1.6s',
    time: '4 hours ago',
    logs: [
      '00:00:01 [info] Staging deployment initiated',
      '00:00:02 [build] Database migration verified',
      '00:00:03 [success] Promoted to staging environment',
    ],
  },
  {
    id: 'dep_54d99',
    commit: 'c45b781',
    message: 'chore: update Tailwind CSS dependencies to v3.4',
    author: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    branch: 'preview-pr-42',
    env: 'Preview',
    status: 'READY',
    duration: '1.1s',
    time: '1 day ago',
    logs: [
      '00:00:01 [info] Preview PR #42 deployment',
      '00:00:02 [success] Unique PR URL generated: https://pr-42.autodeploy.app',
    ],
  },
]

export default function DashboardShowcase() {
  const [selectedEnv, setSelectedEnv] = useState<'All' | 'Production' | 'Staging' | 'Preview'>('All')
  const [expandedLogId, setExpandedLogId] = useState<string | null>('dep_89f2a')
  const [rollbackToast, setRollbackToast] = useState<string | null>(null)

  const filteredDeployments = selectedEnv === 'All' 
    ? MOCK_DEPLOYMENTS 
    : MOCK_DEPLOYMENTS.filter(d => d.env === selectedEnv)

  const handleRollback = (commit: string) => {
    setRollbackToast(`Successfully rolled back to commit ${commit} in 0.8s (Zero Downtime)`)
    setTimeout(() => setRollbackToast(null), 4000)
  }

  return (
    <section id="dashboard-showcase" className="py-24 bg-[#07080d] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Activity className="w-3.5 h-3.5" />
            Production Control Center
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            A Dashboard Built for Engineers
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            Monitor real-time build telemetry, inspect step-by-step logs, switch environments, and execute 1-click zero-downtime rollbacks.
          </p>
        </div>

        {/* SaaS Dashboard Frame */}
        <div className="glass-panel rounded-2xl border border-white/15 shadow-2xl overflow-hidden bg-[#0d0f19]/90">
          
          {/* Top Bar Navigation */}
          <div className="bg-[#090b12] px-6 py-4 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Left Project Info */}
            <div className="flex items-center space-x-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold shadow-md">
                AD
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-white text-base">acme-store-frontend</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    ACTIVE
                  </span>
                </div>
                <div className="text-xs text-gray-400 flex items-center gap-2">
                  <GitBranch className="w-3.5 h-3.5 text-indigo-400" />
                  <span>github.com/acme/store-frontend</span>
                </div>
              </div>
            </div>

            {/* Environment Selector Tabs */}
            <div className="flex items-center bg-[#07080d] p-1 rounded-xl border border-white/10 text-xs font-medium">
              {(['All', 'Production', 'Staging', 'Preview'] as const).map((env) => (
                <button
                  key={env}
                  onClick={() => setSelectedEnv(env)}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    selectedEnv === env
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {env}
                </button>
              ))}
            </div>
          </div>

          {/* Key Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 border-b border-white/10 bg-[#07080d]/50">
            <div className="p-4 rounded-xl bg-[#090b12] border border-white/5">
              <div className="text-xs font-mono text-gray-400 mb-1 flex items-center justify-between">
                <span>TOTAL DEPLOYMENTS</span>
                <BarChart3 className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold text-white">1,482</div>
              <div className="text-[11px] text-emerald-400 font-mono mt-1">+14% this month</div>
            </div>

            <div className="p-4 rounded-xl bg-[#090b12] border border-white/5">
              <div className="text-xs font-mono text-gray-400 mb-1 flex items-center justify-between">
                <span>AVG BUILD DURATION</span>
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="text-2xl font-bold text-white">1.4s</div>
              <div className="text-[11px] text-cyan-400 font-mono mt-1">99.8% cache hit rate</div>
            </div>

            <div className="p-4 rounded-xl bg-[#090b12] border border-white/5">
              <div className="text-xs font-mono text-gray-400 mb-1 flex items-center justify-between">
                <span>SUCCESS RATE</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold text-white">99.94%</div>
              <div className="text-[11px] text-emerald-400 font-mono mt-1">0 failed in last 30d</div>
            </div>

            <div className="p-4 rounded-xl bg-[#090b12] border border-white/5">
              <div className="text-xs font-mono text-gray-400 mb-1 flex items-center justify-between">
                <span>P99 EDGE LATENCY</span>
                <Globe className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <div className="text-2xl font-bold text-white">14ms</div>
              <div className="text-[11px] text-purple-400 font-mono mt-1">24 regional nodes</div>
            </div>
          </div>

          {/* Rollback Toast Notification */}
          <AnimatePresence>
            {rollbackToast && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mx-6 mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-mono flex items-center justify-between shadow-lg"
              >
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{rollbackToast}</span>
                </div>
                <span className="text-xs text-emerald-400/60 font-bold">1-CLICK ROLLBACK COMPLETE</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Deployment History Table */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-400" />
                Deployment History & Build Telemetry
              </h3>
              <span className="text-xs text-gray-400 font-mono">Showing {filteredDeployments.length} releases</span>
            </div>

            <div className="space-y-3">
              {filteredDeployments.map((dep) => {
                const isExpanded = expandedLogId === dep.id

                return (
                  <div
                    key={dep.id}
                    className="rounded-xl border border-white/10 bg-[#090b12] overflow-hidden hover:border-white/20 transition-all"
                  >
                    {/* Main Row */}
                    <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      
                      {/* Left Commit Info */}
                      <div className="flex items-center space-x-3">
                        <img
                          src={dep.avatar}
                          alt={dep.author}
                          className="w-8 h-8 rounded-full border border-white/10"
                        />
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-semibold text-white text-sm">{dep.message}</span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-gray-300 border border-white/10">
                              {dep.commit}
                            </span>
                          </div>
                          <div className="text-xs text-gray-400 flex items-center space-x-3 mt-1">
                            <span>{dep.author}</span>
                            <span>•</span>
                            <span className="text-indigo-400 font-mono">branch: {dep.branch}</span>
                            <span>•</span>
                            <span>{dep.time}</span>
                          </div>
                        </div>
                      </div>

                      {/* Right Actions & Status */}
                      <div className="flex items-center space-x-3">
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          {dep.env} ({dep.duration})
                        </span>

                        <button
                          onClick={() => handleRollback(dep.commit)}
                          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-indigo-600/20 text-gray-300 hover:text-indigo-300 border border-white/10 text-xs font-medium flex items-center gap-1.5 transition-all"
                          title="Instant Rollback to this release"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Rollback</span>
                        </button>

                        <button
                          onClick={() => setExpandedLogId(isExpanded ? null : dep.id)}
                          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 text-xs font-medium flex items-center gap-1.5"
                        >
                          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{isExpanded ? 'Hide Logs' : 'View Logs'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Expandable Build Logs Drawer */}
                    {isExpanded && (
                      <div className="bg-[#05060a] p-4 border-t border-white/10 font-mono text-xs text-cyan-300 space-y-1.5">
                        <div className="text-gray-500 text-[11px] uppercase tracking-wider mb-2 font-bold">
                          BUILD LOG STREAM — {dep.id}
                        </div>
                        {dep.logs.map((logLine, lIdx) => (
                          <div key={lIdx} className="text-gray-300 flex items-start space-x-2">
                            <span className="text-gray-600 select-none">&gt;</span>
                            <span>{logLine}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
