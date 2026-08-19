'use client'

import React from 'react'
import { ArrowRight, Play, Sparkles, Activity, Shield, Cpu, Zap, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

interface HeroProps {
  onOpenDemo: () => void
  onOpenSignup: () => void
}

export default function Hero({ onOpenDemo, onOpenSignup }: HeroProps) {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden flex flex-col justify-center min-h-[92vh]">
      {/* Cinematic Ambient Glow Background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/15 to-cyan-500/10 blur-[130px] rounded-full pointer-events-none -z-10 animate-pulse-glow" />

      {/* Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none -z-10"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Top Product Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 backdrop-blur-md mb-8 group cursor-pointer hover:border-indigo-500/40 transition-all"
          onClick={onOpenSignup}
        >
          <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-xs font-semibold tracking-wide text-indigo-200">
            AI-POWERED REAL-TIME BUSINESS INTELLIGENCE
          </span>
          <span className="text-xs text-indigo-400 group-hover:translate-x-1 transition-transform">
            →
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-6 leading-[1.05]"
        >
          Turn Data Into Decisions. <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
            Instantly.
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto text-lg sm:text-xl text-gray-300 font-normal leading-relaxed mb-10"
        >
          Transform millions of raw business data points into actionable decisions through intelligent AI pipelines and real-time executive dashboards.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            onClick={onOpenSignup}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-cyan-500 text-white font-semibold text-base shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 group"
          >
            <span>Start Free</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold text-base backdrop-blur-md transition-all flex items-center justify-center gap-3 group"
          >
            <div className="w-7 h-7 rounded-full bg-indigo-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400" />
            </div>
            <span>Watch Demo</span>
          </button>
        </motion.div>

        {/* Key Feature Badges Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-white/10"
        >
          <div className="flex items-center justify-center gap-2.5 text-gray-300 text-xs sm:text-sm font-medium py-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Sub-Second Latency</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 text-gray-300 text-xs sm:text-sm font-medium py-2">
            <Zap className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <span>Autonomous AI Anomaly Detector</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 text-gray-300 text-xs sm:text-sm font-medium py-2">
            <Activity className="w-4 h-4 text-indigo-400 flex-shrink-0" />
            <span>100+ Data Integrations</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 text-gray-300 text-xs sm:text-sm font-medium py-2">
            <Cpu className="w-4 h-4 text-purple-400 flex-shrink-0" />
            <span>SOC2 Type II Certified</span>
          </div>
        </motion.div>

        {/* Scroll Prompt Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 flex flex-col items-center gap-2 text-gray-400"
        >
          <span className="text-xs uppercase tracking-widest font-mono text-gray-300">
            Scroll to enter 3D Data Universe
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-cyan-400"
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
