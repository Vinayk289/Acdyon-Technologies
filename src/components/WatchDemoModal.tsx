/* eslint-disable react/no-unescaped-entities */
'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Play, CheckCircle2, Terminal, Shield, Zap, ArrowRight, Github, Activity, Sparkles, Loader2 } from 'lucide-react'
import confetti from 'canvas-confetti'

interface ModalsProps {
  demoOpen: boolean
  signupOpen: boolean
  onCloseDemo: () => void
  onCloseSignup: () => void
}

export default function WatchDemoModal({ demoOpen, signupOpen, onCloseDemo, onCloseSignup }: ModalsProps) {
  const [activeTab, setActiveTab] = useState<'walkthrough' | 'architecture' | 'benchmark'>('walkthrough')
  const [email, setEmail] = useState('')
  const [signupStatus, setSignupStatus] = useState<'idle' | 'submitting' | 'success'>('idle')

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setSignupStatus('submitting')
    setTimeout(() => {
      setSignupStatus('success')
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        })
      } catch (err) {
        // Fallback if canvas confetti isn't initialized
      }

      setTimeout(() => {
        onCloseSignup()
        setSignupStatus('idle')
        setEmail('')
      }, 2500)
    }, 800)
  }

  return (
    <>
      {/* WATCH DEMO MODAL */}
      <AnimatePresence>
        {demoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseDemo}
              className="fixed inset-0 bg-black/80 backdrop-blur-xl"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl glass-panel rounded-2xl border border-white/20 shadow-2xl overflow-hidden bg-[#0b0d16] z-10"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Play className="w-5 h-5 text-indigo-400 fill-indigo-400" />
                    Pulse Analytics AI Platform Architecture Demo
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">Explore how real-time data ingestion and predictive AI pipelines work.</p>
                </div>
                <button
                  onClick={onCloseDemo}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tab Navigation */}
              <div className="flex border-b border-white/10 bg-[#06070c] px-6">
                {[
                  { id: 'walkthrough', label: '1. Product Demo Video' },
                  { id: 'architecture', label: '2. Real-Time Data Pipeline' },
                  { id: 'benchmark', label: '3. Processing Speed Benchmarks' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`py-3 px-4 text-xs font-semibold font-mono border-b-2 transition-all ${
                      activeTab === tab.id
                        ? 'border-indigo-500 text-white bg-indigo-500/10'
                        : 'border-transparent text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Modal Body */}
              <div className="p-6">
                {activeTab === 'walkthrough' && (
                  <div className="space-y-4">
                    <div className="aspect-video w-full rounded-xl bg-[#040508] border border-white/10 relative overflow-hidden flex flex-col items-center justify-center p-8 group">
                      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/30 via-purple-900/20 to-transparent pointer-events-none" />
                      <div className="w-16 h-16 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-xl shadow-indigo-600/40 group-hover:scale-110 transition-transform mb-4 cursor-pointer">
                        <Play className="w-7 h-7 fill-white ml-1" />
                      </div>
                      <div className="text-center relative z-10">
                        <div className="text-lg font-bold text-white mb-1">
                          Pulse Analytics 4K Executive Demo (Product Showcase)
                        </div>
                        <div className="text-xs font-mono text-cyan-400">
                          Data Chaos → Stream Ingestion → AI Neural Models → Real-Time Dashboard
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'architecture' && (
                  <div className="space-y-4 font-mono text-xs text-gray-300">
                    <div className="p-4 rounded-xl bg-[#040508] border border-white/10">
                      <div className="text-indigo-400 font-bold mb-2 text-sm">STREAM INGESTION ENGINE</div>
                      <p className="text-gray-400 text-xs mb-4">Processes up to 1.2M events/sec across distributed ClickHouse, Snowflake, and PostgreSQL clusters with zero loss.</p>
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <div className="text-white font-bold">Ingestion Throughput</div>
                          <div className="text-cyan-400 font-bold mt-1">1.2M Events/sec</div>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <div className="text-white font-bold">P99 Query Latency</div>
                          <div className="text-emerald-400 font-bold mt-1">14ms</div>
                        </div>
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                          <div className="text-white font-bold">Uptime SLA</div>
                          <div className="text-purple-400 font-bold mt-1">99.999%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'benchmark' && (
                  <div className="space-y-3 font-mono text-xs">
                    <div className="p-4 rounded-xl bg-[#040508] border border-white/10">
                      <div className="text-cyan-400 font-bold text-sm mb-3">QUERY RESPONSE SPEED VS LEGACY BI</div>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-gray-300 mb-1">
                            <span>Pulse Analytics Neural Engine</span>
                            <span className="text-emerald-400 font-bold">14 ms</span>
                          </div>
                          <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 w-[5%]" />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-gray-400 mb-1">
                            <span>Legacy SQL Warehouse Engine</span>
                            <span className="text-gray-400">12,400 ms (12.4s)</span>
                          </div>
                          <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                            <div className="h-full bg-gray-600 w-full" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SIGNUP MODAL */}
      <AnimatePresence>
        {signupOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (signupStatus !== 'submitting') {
                  onCloseSignup()
                  setSignupStatus('idle')
                }
              }}
              className="fixed inset-0 bg-black/80 backdrop-blur-xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md glass-panel rounded-2xl border border-white/20 shadow-2xl overflow-hidden bg-[#0b0d16] p-6 z-10"
            >
              <button
                onClick={() => {
                  onCloseSignup()
                  setSignupStatus('idle')
                }}
                className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold mx-auto mb-4 shadow-lg">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-extrabold text-white">Start Free with Pulse Analytics</h3>
                <p className="text-xs text-gray-400 mt-1">14-day full access. No credit card required.</p>
              </div>

              {signupStatus === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Workspace Ready!</h4>
                  <p className="text-xs text-emerald-300 font-mono">
                    Welcome aboard! Access link sent to <strong className="text-white">{email}</strong>.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSignupSubmit} className="space-y-4 font-sans">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Work Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={signupStatus === 'submitting'}
                      placeholder="alex@company.com"
                      className="w-full bg-[#06070c] text-gray-100 text-sm rounded-xl px-4 py-3 border border-white/10 focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={signupStatus === 'submitting'}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    {signupStatus === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-cyan-300" />
                        <span>Creating Workspace...</span>
                      </>
                    ) : (
                      <>
                        <span>Create Free Workspace</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
