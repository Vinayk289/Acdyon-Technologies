/* eslint-disable react/no-unescaped-entities, react-hooks/exhaustive-deps */
'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Sparkles, Loader2, CheckCircle2, TrendingUp, BarChart2, PieChart, Database, Terminal, ArrowRight, Zap } from 'lucide-react'

const PRESET_QUERIES = [
  'What is our projected Q3 expansion revenue by region?',
  'Which customer cohort has the highest 90-day churn risk?',
  'Compare conversion rates between desktop vs mobile checkout.',
]

export default function QuerySimulator() {
  const [query, setQuery] = useState(PRESET_QUERIES[0])
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle')
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    'Parsing natural language intent via Pulse LLM v3...',
    'Querying 1.4B events across Postgres, Snowflake, and Stripe...',
    'Generating 3D trend forecast & executive summary...',
  ]

  const handleRunQuery = () => {
    if (status === 'processing') return
    setStatus('processing')
    setActiveStep(0)
  }

  useEffect(() => {
    if (status !== 'processing') return

    if (activeStep < steps.length) {
      const timer = setTimeout(() => {
        setActiveStep((prev) => prev + 1)
      }, 600)
      return () => clearTimeout(timer)
    } else {
      setStatus('success')
    }
  }, [status, activeStep])

  return (
    <section id="query-playground" className="py-24 bg-[#06070c] relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-r from-indigo-600/10 via-cyan-500/10 to-transparent blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            AI Query Engine
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Ask Any Question. Get Real-Time Answers.
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            No complex SQL required. Type natural questions in plain English and let Pulse Analytics process billions of data points in milliseconds.
          </p>
        </div>

        {/* Query Terminal Card */}
        <div className="max-w-4xl mx-auto glass-panel rounded-2xl border border-white/15 shadow-2xl overflow-hidden bg-[#0b0d16]/90">
          
          {/* Header Bar */}
          <div className="bg-[#06070c] px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs font-mono text-gray-400 flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-indigo-400" />
                pulse-ai-copilot.sh
              </span>
            </div>
            <div className="text-xs font-mono text-cyan-400">Natural Language Engine v3.0</div>
          </div>

          {/* Input Box & Preset Buttons */}
          <div className="p-6 bg-[#080a12] border-b border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  disabled={status === 'processing'}
                  placeholder="Ask a question about your business data..."
                  className="w-full bg-[#0b0d16] text-gray-100 text-sm rounded-xl pl-11 pr-4 py-3 border border-white/10 focus:outline-none focus:border-indigo-500 font-sans"
                />
              </div>
              <button
                onClick={handleRunQuery}
                disabled={status === 'processing'}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 active:scale-95 transition-all"
              >
                {status === 'processing' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-cyan-300" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Run AI Query</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-gray-400">Try presets:</span>
              {PRESET_QUERIES.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => setQuery(preset)}
                  className="text-xs font-sans px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 transition-all"
                >
                  "{preset.substring(0, 35)}..."
                </button>
              ))}
            </div>
          </div>

          {/* Results Output Window */}
          <div className="p-6 min-h-[300px] bg-[#040508] font-mono text-sm space-y-4">
            {status === 'idle' && (
              <div className="h-full flex flex-col items-center justify-center py-12 text-center text-gray-300">
                <Database className="w-10 h-10 text-indigo-400 mb-3 animate-bounce" />
                <p className="text-sm font-mono text-gray-400">
                  Ready. Click <span className="text-cyan-400 font-bold">"Run AI Query"</span> to process billions of data points in real time.
                </p>
              </div>
            )}

            {status === 'processing' && (
              <div className="space-y-3">
                {steps.slice(0, activeStep).map((step, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-xs text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>{step}</span>
                  </div>
                ))}
                {activeStep < steps.length && (
                  <div className="flex items-center space-x-3 text-xs text-cyan-300 animate-pulse">
                    <Loader2 className="w-4 h-4 animate-spin flex-shrink-0 text-cyan-400" />
                    <span>{steps[activeStep]}</span>
                  </div>
                )}
              </div>
            )}

            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* AI Executive Summary Badge */}
                <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-xs font-sans text-gray-200">
                  <div className="flex items-center space-x-2 text-indigo-400 font-bold mb-1 font-mono">
                    <Sparkles className="w-4 h-4" />
                    <span>AI EXECUTIVE INSIGHT SUMMARY</span>
                  </div>
                  <p className="text-sm text-gray-200 leading-relaxed">
                    North America accounts for <strong className="text-cyan-300">62% ($1.84M)</strong> of projected Q3 expansion revenue, driven by enterprise upsells. APAC shows the fastest growth acceleration (<strong className="text-emerald-400">+48% QoQ</strong>).
                  </p>
                </div>

                {/* Generated Visual Bar Chart */}
                <div className="p-4 rounded-xl bg-[#080a12] border border-white/10 space-y-3 font-sans">
                  <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                    <span>Q3 REGIONAL EXPANSION FORECAST</span>
                    <span className="text-emerald-400">100% Data Confidence</span>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-xs text-gray-300 mb-1">
                        <span>North America (Enterprise)</span>
                        <span className="font-bold text-white">$1,840,000</span>
                      </div>
                      <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 w-[78%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-gray-300 mb-1">
                        <span>Europe (Mid-Market)</span>
                        <span className="font-bold text-white">$720,000</span>
                      </div>
                      <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 w-[42%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-gray-300 mb-1">
                        <span>Asia-Pacific (Hyper-Growth)</span>
                        <span className="font-bold text-white">$410,000</span>
                      </div>
                      <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 w-[28%]" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

      </div>
    </section>
  )
}
