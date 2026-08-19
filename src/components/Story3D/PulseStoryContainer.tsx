'use client'

import React, { useRef, useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence } from 'framer-motion'
import { Database, Zap, Cpu, Network, LayoutDashboard, TrendingUp, ChevronRight, Activity } from 'lucide-react'

// Dynamically import 3D Canvas with ssr: false for Next.js hydration safety
const DataParticleScene = dynamic(() => import('./DataParticleScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-[#06070c] text-indigo-400 font-mono text-sm">
      <div className="flex items-center space-x-3">
        <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <span>Initializing 3D Data Particle Universe...</span>
      </div>
    </div>
  ),
})

const SCENES = [
  {
    id: 1,
    title: 'Data Chaos',
    heading: 'Every business generates data. Most of it goes unused.',
    description: 'Millions of unorganized data points float silently across siloed tools, legacy databases, and disconnected APIs.',
    emotion: 'Overwhelming complexity',
    icon: Database,
    color: 'from-purple-500 to-indigo-600',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    stat: '98% Unused Raw Data',
  },
  {
    id: 2,
    title: 'Data Collection',
    heading: 'Connect all your business data in one place.',
    description: 'Instant zero-code connectors unify Stripe, Salesforce, Postgres, Segment, and Google Analytics into a single real-time stream.',
    emotion: 'Control begins emerging',
    icon: Zap,
    color: 'from-cyan-500 to-blue-600',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    stat: '100+ Live Integrations',
  },
  {
    id: 3,
    title: 'AI Processing',
    heading: 'AI identifies patterns humans miss.',
    description: 'Deep neural processing models analyze high-velocity data streams in real time, detecting anomalies, correlations, and emerging shifts.',
    emotion: 'Transformation',
    icon: Cpu,
    color: 'from-indigo-500 to-purple-600',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    stat: '1.2M Inferences/sec',
  },
  {
    id: 4,
    title: 'Insights Generation',
    heading: 'Discover opportunities, risks, and trends instantly.',
    description: 'Automated predictive insights highlight revenue churn risks, product bottlenecks, and high-LTV customer cohorts.',
    emotion: 'Clarity',
    icon: Network,
    color: 'from-blue-500 to-cyan-500',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    stat: 'Sub-Second Anomaly Alerts',
  },
  {
    id: 5,
    title: 'Dashboard Creation',
    heading: 'Beautiful dashboards. Meaningful decisions.',
    description: 'Transform complex multi-dimensional datasets into intuitive executive dashboards and real-time visualization widgets.',
    emotion: 'Confidence',
    icon: LayoutDashboard,
    color: 'from-emerald-500 to-cyan-500',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    stat: 'Zero SQL Required',
  },
  {
    id: 6,
    title: 'Business Impact',
    heading: 'From raw data to measurable growth.',
    description: 'Empower executive teams to take decisive action, accelerate compound revenue growth, and outpace market competitors.',
    emotion: 'Empowerment',
    icon: TrendingUp,
    color: 'from-emerald-400 to-cyan-400',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    stat: '3.4x Average ROI',
  },
]

export default function PulseStoryContainer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSceneIndex, setActiveSceneIndex] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const totalScrollableDistance = rect.height - windowHeight
      
      if (totalScrollableDistance <= 0) return

      // Calculate progress between 0 and 1
      const currentScroll = -rect.top
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollableDistance))
      setScrollProgress(progress)

      const sceneIndex = Math.min(SCENES.length - 1, Math.floor(progress * SCENES.length))
      setActiveSceneIndex(sceneIndex)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const currentScene = SCENES[activeSceneIndex]

  return (
    <section
      id="story-universe"
      ref={containerRef}
      className="relative min-h-[350vh] bg-[#06070c]"
    >
      {/* Sticky 3D Viewport Frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* 3D WebGL Canvas Layer */}
        <div className="absolute inset-0 z-0">
          <DataParticleScene progress={scrollProgress} />
        </div>

        {/* HUD Top Bar Overlay */}
        <div className="absolute top-24 left-4 sm:left-8 right-4 sm:right-8 z-20 flex items-center justify-between pointer-events-none">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono text-gray-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>3D DATA UNIVERSE</span>
            <span className="text-gray-500">|</span>
            <span className="text-cyan-400 font-bold">SCENE {activeSceneIndex + 1}/6</span>
          </div>

          {/* Progress Bar Track */}
          <div className="hidden sm:flex items-center space-x-3 px-4 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono text-gray-400">
            <span>TRANSFORMATION</span>
            <div className="w-32 h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-150"
                style={{ width: `${Math.round(scrollProgress * 100)}%` }}
              />
            </div>
            <span className="text-white font-bold">{Math.round(scrollProgress * 100)}%</span>
          </div>
        </div>

        {/* Scene Timeline Navigation Pills */}
        <div className="absolute left-4 sm:left-8 bottom-8 z-20 hidden md:flex flex-col space-y-2 pointer-events-auto">
          {SCENES.map((s, idx) => {
            const Icon = s.icon
            const isActive = idx === activeSceneIndex
            return (
              <button
                key={s.id}
                onClick={() => {
                  if (!containerRef.current) return
                  const rect = containerRef.current.getBoundingClientRect()
                  const totalScrollableDistance = rect.height - window.innerHeight
                  const targetScroll = (idx / (SCENES.length - 1)) * totalScrollableDistance
                  const absoluteTop = window.scrollY + rect.top + targetScroll
                  window.scrollTo({ top: absoluteTop, behavior: 'smooth' })
                }}
                className={`flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600/90 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400/30 scale-105'
                    : 'bg-black/50 text-gray-400 hover:text-white hover:bg-black/80 border border-white/5'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                <span>{s.title}</span>
              </button>
            )
          })}
        </div>

        {/* Story Card Overlay */}
        <div className="absolute right-4 sm:right-8 bottom-8 z-20 max-w-lg w-full px-4 sm:px-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="glass-panel p-6 rounded-2xl border border-white/15 shadow-2xl relative overflow-hidden backdrop-blur-2xl bg-[#0b0d16]/85"
            >
              {/* Top Badge & Emotion Tag */}
              <div className="flex items-center justify-between mb-4">
                <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-semibold ${currentScene.badgeColor}`}>
                  <currentScene.icon className="w-3.5 h-3.5" />
                  <span>Scene {currentScene.id}: {currentScene.title}</span>
                </div>
                <div className="text-xs font-mono text-cyan-400 flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  <span>{currentScene.emotion}</span>
                </div>
              </div>

              {/* Heading */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight">
                {currentScene.heading}
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-300 mb-5 leading-relaxed">
                {currentScene.description}
              </p>

              {/* Stat Metric Pill */}
              <div className="bg-[#05060a] rounded-xl p-3.5 border border-white/10 font-mono text-xs text-indigo-300 flex items-center justify-between mb-4 shadow-inner">
                <span className="text-gray-400 uppercase tracking-wider text-[10px]">PULSE METRIC</span>
                <span className="font-bold text-white text-sm">{currentScene.stat}</span>
              </div>

              {/* Card Footer Hint */}
              <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-white/10 font-mono">
                <span>Scroll down to continue</span>
                <span className="flex items-center text-indigo-400">
                  3D Particle Canvas <ChevronRight className="w-3.5 h-3.5 ml-1" />
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
