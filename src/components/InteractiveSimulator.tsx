/* eslint-disable react/no-unescaped-entities, react-hooks/exhaustive-deps */
'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, CheckCircle2, Loader2, GitCommit, Terminal, Copy, ExternalLink, RefreshCw, Sparkles, Shield, Cpu, Box } from 'lucide-react'

export default function InteractiveSimulator() {
  const [commitMessage, setCommitMessage] = useState('feat: deploy AI image processing worker')
  const [branch, setBranch] = useState('main')
  const [status, setStatus] = useState<'idle' | 'building' | 'success'>('idle')
  const [currentStep, setCurrentStep] = useState(0)
  const [copied, setCopied] = useState(false)

  const steps = [
    { label: 'Webhook received from github.com/acme/platform', duration: 400, icon: GitCommit },
    { label: 'Cloning commit ref a8f92b4 in isolated runner (114ms)', duration: 600, icon: Terminal },
    { label: 'Compiling Next.js App Router & TypeScript bundles...', duration: 900, icon: Cpu },
    { label: 'Assembling OCI Docker container image autodeploy/acme:v2.4', duration: 800, icon: Box },
    { label: 'Distributing image to 3 edge regions (us-east, eu-central, ap-south)', duration: 700, icon: RefreshCw },
    { label: 'Health checks passed (HTTP 200 OK) -> SSL Certificate Active', duration: 400, icon: CheckCircle2 },
  ]

  const handleSimulate = () => {
    if (status === 'building') return
    setStatus('building')
    setCurrentStep(0)
  }

  useEffect(() => {
    if (status !== 'building') return

    if (currentStep < steps.length) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1)
      }, steps[currentStep].duration)
      return () => clearTimeout(timer)
    } else {
      setStatus('success')
    }
  }, [status, currentStep])

  return (
    <section id="interactive-demo" className="py-24 bg-[#07080d] relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-r from-indigo-600/10 via-cyan-500/10 to-transparent blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Playground
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Try a Live Git Push Right Now
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            Simulate how AutoDeploy handles your commit in real-time. Experience automated building, containerization, and cloud deployment in seconds.
          </p>
        </div>

        {/* Simulator Terminal Card */}
        <div className="max-w-4xl mx-auto glass-panel rounded-2xl border border-white/15 shadow-2xl overflow-hidden bg-[#0d0f19]/90">
          
          {/* Terminal Window Header Bar */}
          <div className="bg-[#07080d] px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs font-mono text-gray-400 flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                autodeploy-push-simulator.sh
              </span>
            </div>

            <div className="flex items-center space-x-3 text-xs font-mono text-gray-400">
              <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                v2.4.0-edge
              </span>
            </div>
          </div>

          {/* Form Control Inputs */}
          <div className="p-6 bg-[#090b12] border-b border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Branch Selector */}
            <div>
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                Target Branch
              </label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                disabled={status === 'building'}
                className="w-full bg-[#0d0f18] text-gray-200 text-sm font-mono rounded-xl px-4 py-2.5 border border-white/10 focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="main">git branch: main (Production)</option>
                <option value="staging">git branch: staging</option>
                <option value="feat/stripe-v2">git branch: feat/stripe-v2</option>
              </select>
            </div>

            {/* Commit Message */}
            <div className="md:col-span-2">
              <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                Commit Message
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  disabled={status === 'building'}
                  className="flex-1 bg-[#0d0f18] text-gray-200 text-sm font-mono rounded-xl px-4 py-2.5 border border-white/10 focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="e.g. fix: resolve memory leak in worker"
                />
                <button
                  onClick={handleSimulate}
                  disabled={status === 'building'}
                  className={`px-6 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                    status === 'building'
                      ? 'bg-gray-800 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-indigo-500/25 active:scale-95'
                  }`}
                >
                  {status === 'building' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-cyan-300" />
                      <span>Building...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white" />
                      <span>Simulate Git Push</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Real-time Log Stream Display */}
          <div className="p-6 min-h-[280px] bg-[#05060a] font-mono text-sm space-y-3">
            {status === 'idle' && (
              <div className="h-full flex flex-col items-center justify-center py-12 text-center text-gray-300">
                <GitCommit className="w-10 h-10 text-indigo-400 mb-3 animate-bounce" />
                <p className="text-sm font-mono text-gray-400">
                  Ready. Click <span className="text-cyan-400 font-bold">"Simulate Git Push"</span> above to launch automated build pipeline.
                </p>
              </div>
            )}

            {(status === 'building' || status === 'success') && (
              <div className="space-y-3">
                {steps.slice(0, currentStep).map((step, idx) => {
                  const StepIcon = step.icon
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center space-x-3 text-xs sm:text-sm"
                    >
                      <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-gray-400 font-mono text-[11px]">
                        [{new Date().toISOString().substring(11, 19)}]
                      </span>
                      <span className="text-gray-200 font-mono flex-1">{step.label}</span>
                      <span className="text-emerald-400 text-xs font-mono font-bold">OK</span>
                    </motion.div>
                  )
                })}

                {status === 'building' && currentStep < steps.length && (
                  <div className="flex items-center space-x-3 text-xs sm:text-sm text-cyan-300 animate-pulse">
                    <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                    <span className="font-mono">{steps[currentStep].label}</span>
                  </div>
                )}

                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white flex items-center gap-2">
                          <span>Deployment Live in 1.4 seconds</span>
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-mono">
                            HTTP 200
                          </span>
                        </div>
                        <div className="text-xs text-emerald-400/80 font-mono mt-0.5">
                          https://acme-app.autodeploy.app
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText('https://acme-app.autodeploy.app')
                          setCopied(true)
                          setTimeout(() => setCopied(false), 2000)
                        }}
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-gray-300 flex items-center gap-1.5"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copied ? 'Copied URL!' : 'Copy URL'}</span>
                      </button>
                      <button
                        onClick={() => setStatus('idle')}
                        className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-medium text-white flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
