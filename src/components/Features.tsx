/* eslint-disable @next/next/no-img-element */
'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Database, Sparkles, Activity, TrendingUp, Users, ShieldCheck, 
  Check, ArrowUpRight, Cpu, Layers, Lock, Zap 
} from 'lucide-react'

export default function Features() {
  const [sourceConnected, setSourceConnected] = useState(true)

  const features = [
    {
      id: 1,
      title: 'Unified Data Platform',
      subtitle: 'Connect all sources.',
      description: 'Stream raw data seamlessly from Postgres, Snowflake, Stripe, Salesforce, Google Analytics, and 100+ business connectors into one unified real-time pipeline.',
      icon: Database,
      badge: '100+ Connectors',
      gradient: 'from-indigo-500/20 via-indigo-600/10 to-transparent',
      borderColor: 'group-hover:border-indigo-500/50',
      widget: (
        <div className="bg-[#040508] rounded-xl p-3 border border-white/10 font-mono text-xs text-indigo-300 space-y-2">
          <div className="flex items-center justify-between text-gray-400 text-[11px]">
            <span>DATA SOURCE STREAM</span>
            <span className="text-emerald-400 font-bold">CONNECTED</span>
          </div>
          <div className="flex items-center justify-between text-white">
            <span className="flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-cyan-400" />
              Snowflake + Stripe DW
            </span>
            <span className="text-cyan-400 text-[11px] font-bold">14ms latency</span>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: 'AI Insights',
      subtitle: 'Automatically discover trends.',
      description: 'Autonomous neural models surface hidden revenue opportunities, churn risks, and customer behavioral anomalies before humans notice.',
      icon: Sparkles,
      badge: 'Autonomous AI',
      gradient: 'from-purple-500/20 via-indigo-600/10 to-transparent',
      borderColor: 'group-hover:border-purple-500/50',
      widget: (
        <div className="bg-[#040508] rounded-xl p-3 border border-white/10 font-mono text-xs space-y-1.5 text-purple-300">
          <div className="text-gray-400 text-[10px] uppercase font-bold">AI ANOMALY ALERT</div>
          <div className="text-emerald-400 font-bold">+18.4% expansion spike detected</div>
        </div>
      ),
    },
    {
      id: 3,
      title: 'Real-Time Monitoring',
      subtitle: 'Watch your business live.',
      description: 'Sub-second streaming metrics give executive leadership instant visibility into ongoing product usage, transaction volume, and system health.',
      icon: Activity,
      badge: 'Sub-Second Stream',
      gradient: 'from-cyan-500/20 via-blue-600/10 to-transparent',
      borderColor: 'group-hover:border-cyan-500/50',
      widget: (
        <div className="bg-[#040508] rounded-xl p-3 border border-white/10 font-mono text-xs space-y-2">
          <div className="flex justify-between text-gray-400 text-[11px]">
            <span>INGESTION VELOCITY</span>
            <span className="text-cyan-400 font-bold">1.2M events/sec</span>
          </div>
          <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-400 to-indigo-400 w-4/5 animate-pulse" />
          </div>
        </div>
      ),
    },
    {
      id: 4,
      title: 'Forecasting',
      subtitle: 'Predict future outcomes.',
      description: 'Run Monte Carlo predictive simulations to accurately project MRR trajectories, cash runway, and team headcount needs up to 36 months ahead.',
      icon: TrendingUp,
      badge: 'Predictive Engine',
      gradient: 'from-emerald-500/20 via-cyan-600/10 to-transparent',
      borderColor: 'group-hover:border-emerald-500/50',
      widget: (
        <div className="bg-[#040508] rounded-xl p-3 border border-white/10 font-mono text-xs flex items-center justify-between">
          <div className="text-gray-300">
            <div className="text-[10px] text-gray-400">Q4 FORECAST MODEL</div>
            <div className="text-emerald-400 font-bold">$640,000 MRR (+49%)</div>
          </div>
          <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-300 text-[10px] font-bold">95% Conf</span>
        </div>
      ),
    },
    {
      id: 5,
      title: 'Team Collaboration',
      subtitle: 'Share insights instantly.',
      description: 'Share live interactive reports, schedule automated Slack/Email metric summaries, and collaborate with granular workspace permissions.',
      icon: Users,
      badge: 'Workspaces & Slack',
      gradient: 'from-blue-500/20 via-indigo-600/10 to-transparent',
      borderColor: 'group-hover:border-blue-500/50',
      widget: (
        <div className="bg-[#040508] rounded-xl p-3 border border-white/10 font-mono text-xs flex items-center justify-between">
          <div className="flex -space-x-2">
            <img className="w-6 h-6 rounded-full border border-white/20" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&auto=format&fit=crop&q=80" alt="User" />
            <img className="w-6 h-6 rounded-full border border-white/20" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&auto=format&fit=crop&q=80" alt="User" />
            <img className="w-6 h-6 rounded-full border border-white/20" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&auto=format&fit=crop&q=80" alt="User" />
          </div>
          <span className="text-gray-400 text-[11px]">Shared to #executive-bi</span>
        </div>
      ),
    },
    {
      id: 6,
      title: 'Enterprise Security',
      subtitle: 'Built for modern organizations.',
      description: 'End-to-end AES-256 encryption, SOC2 Type II compliance, SAML SSO, granular RBAC, and zero data retention options for strict compliance.',
      icon: ShieldCheck,
      badge: 'SOC2 & HIPAA',
      gradient: 'from-emerald-500/20 via-indigo-600/10 to-transparent',
      borderColor: 'group-hover:border-emerald-500/50',
      widget: (
        <div className="bg-[#040508] rounded-xl p-3 border border-white/10 font-mono text-xs flex items-center space-x-2 text-emerald-400">
          <Lock className="w-4 h-4" />
          <span>AES-256 Encrypted & SOC2 Certified</span>
        </div>
      ),
    },
  ]

  return (
    <section id="features" className="py-24 bg-[#06070c] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Enterprise BI Capabilities
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Designed for Modern Data Organizations
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            Engineered to process petabytes of business intelligence with zero latency, complete accuracy, and absolute security.
          </p>
        </div>

        {/* 6 Grid Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.id}
                whileHover={{ y: -5 }}
                className={`group glass-panel-interactive rounded-2xl p-6 border border-white/10 transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${f.borderColor}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-300 shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/5 text-gray-300 border border-white/10 font-mono">
                      {f.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-sm font-semibold text-indigo-400 mb-3 font-mono">
                    {f.subtitle}
                  </p>
                  <p className="text-sm text-gray-300 leading-relaxed mb-6">
                    {f.description}
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/10">
                  {f.widget}
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
