'use client'

import React, { useRef, useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence } from 'framer-motion'
import { GitCommit, Zap, Cpu, Box, Cloud, CheckCircle2, ChevronRight, Terminal } from 'lucide-react'

// Dynamically import 3D Canvas with ssr: false for Next.js hydration safety
const Pipeline3DScene = dynamic(() => import('./Pipeline3DScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-[#07080d] text-indigo-400 font-mono text-sm">
      <div className="flex items-center space-x-3">
        <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <span>Initializing WebGL 3D Engine...</span>
      </div>
    </div>
  ),
})

const STAGES = [
  {
    id: 1,
    title: 'GitHub Push',
    heading: 'Write code. Push once.',
    description: 'Developer pushes code to GitHub repository. AutoDeploy immediately registers the commit hash and payload signature.',
    icon: GitCommit,
    color: 'from-emerald-500 to-green-600',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    codeSnippet: 'git push origin main\n-> Everything else is automated.',
  },
  {
    id: 2,
    title: 'Webhook Trigger',
    heading: 'AutoDeploy instantly detects changes.',
    description: 'A high-speed secure webhook payload activates automatically in less than 20 milliseconds across global edge endpoints.',
    icon: Zap,
    color: 'from-cyan-500 to-blue-600',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    codeSnippet: 'POST /api/webhooks/github\nStatus: 200 OK (14ms)',
  },
  {
    id: 3,
    title: 'Build Process',
    heading: 'Every commit is prepared for production.',
    description: 'Isolated isolated runner matrix clones, compiles typescript, runs unit tests, and optimizes assets in parallel.',
    icon: Cpu,
    color: 'from-indigo-500 to-purple-600',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    codeSnippet: 'npm run build --prod\n✓ Next.js compiled in 1.4s',
  },
  {
    id: 4,
    title: 'Docker Container',
    heading: 'Consistent deployments across environments.',
    description: '3D Docker-inspired OCI container forms dynamically, sealing code and dependencies for zero environment drift.',
    icon: Box,
    color: 'from-blue-500 to-cyan-500',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    codeSnippet: 'docker build -t autodeploy/app:v2.4\n✓ OCI Image layered & optimized (42MB)',
  },
  {
    id: 5,
    title: 'Cloud Deployment',
    heading: 'Deploy anywhere without touching servers.',
    description: 'Container streams automatically to multi-region cloud cluster nodes with zero-downtime rolling updates.',
    icon: Cloud,
    color: 'from-purple-500 to-pink-500',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    codeSnippet: 'kubectl rollout status deployment/acme-app\n✓ Replicas active (us-east, eu-central, ap-south)',
  },
  {
    id: 6,
    title: 'Live Application',
    heading: 'From commit to production in minutes.',
    description: 'Application is publicly available on edge CDN with SSL encryption, custom DNS, and automated health checks.',
    icon: CheckCircle2,
    color: 'from-emerald-400 to-cyan-400',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    codeSnippet: 'https://app.autodeploy.dev\n✓ Health Status: 100% Operational',
  },
]

export default function StoryContainer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeStageIndex, setActiveStageIndex] = useState(0)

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

      const stageIndex = Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length))
      setActiveStageIndex(stageIndex)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const currentStage = STAGES[activeStageIndex]

  return (
    <section
      id="pipeline-story"
      ref={containerRef}
      className="relative min-h-[350vh] bg-[#07080d]"
    >
      {/* Sticky 3D Viewport Frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* 3D WebGL Canvas Layer */}
        <div className="absolute inset-0 z-0">
          <Pipeline3DScene progress={scrollProgress} />
        </div>

        {/* HUD Top Bar Overlay */}
        <div className="absolute top-24 left-4 sm:left-8 right-4 sm:right-8 z-20 flex items-center justify-between pointer-events-none">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono text-gray-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>3D PIPELINE STORYTELLER</span>
            <span className="text-gray-500">|</span>
            <span className="text-cyan-400 font-bold">STAGE {activeStageIndex + 1}/6</span>
          </div>

          {/* Progress Bar Track */}
          <div className="hidden sm:flex items-center space-x-3 px-4 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono text-gray-400">
            <span>PIPELINE PROGRESS</span>
            <div className="w-32 h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-150"
                style={{ width: `${Math.round(scrollProgress * 100)}%` }}
              />
            </div>
            <span className="text-white font-bold">{Math.round(scrollProgress * 100)}%</span>
          </div>
        </div>

        {/* Stage Timeline Navigation Pills */}
        <div className="absolute left-4 sm:left-8 bottom-8 z-20 hidden md:flex flex-col space-y-2 pointer-events-auto">
          {STAGES.map((s, idx) => {
            const Icon = s.icon
            const isActive = idx === activeStageIndex
            return (
              <button
                key={s.id}
                onClick={() => {
                  if (!containerRef.current) return
                  const rect = containerRef.current.getBoundingClientRect()
                  const totalScrollableDistance = rect.height - window.innerHeight
                  const targetScroll = (idx / (STAGES.length - 1)) * totalScrollableDistance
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

        {/* Interactive Story Overlay Card (Bottom Right / Floating Center) */}
        <div className="absolute right-4 sm:right-8 bottom-8 z-20 max-w-lg w-full px-4 sm:px-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.id}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="glass-panel p-6 rounded-2xl border border-white/15 shadow-2xl relative overflow-hidden backdrop-blur-2xl bg-[#0d0f19]/85"
            >
              {/* Top Card Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full border text-xs font-semibold ${currentStage.badgeColor}`}>
                  <currentStage.icon className="w-3.5 h-3.5" />
                  <span>Scene {currentStage.id}: {currentStage.title}</span>
                </div>
                <div className="text-xs font-mono text-gray-500">AutoDeploy v2.4</div>
              </div>

              {/* Heading */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight">
                {currentStage.heading}
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-300 mb-5 leading-relaxed">
                {currentStage.description}
              </p>

              {/* Mini Terminal Code Snippet Box */}
              <div className="bg-[#05060a] rounded-xl p-3.5 border border-white/10 font-mono text-xs text-cyan-300 flex items-start space-x-3 mb-4 shadow-inner">
                <Terminal className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                <pre className="whitespace-pre-wrap font-mono text-gray-200">{currentStage.codeSnippet}</pre>
              </div>

              {/* Card Footer Hint */}
              <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-white/10 font-mono">
                <span>Scroll down for next stage</span>
                <span className="flex items-center text-indigo-400">
                  Interactive WebGL Scene <ChevronRight className="w-3.5 h-3.5 ml-1" />
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
