'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Sparkles, Trophy, X, Activity } from 'lucide-react'

const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

export default function EasterEgg() {
  const [keySequence, setKeySequence] = useState<string[]>([])
  const [unlocked, setUnlocked] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check for Ctrl + Shift + P / Cmd + Shift + P
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'P' || e.key === 'p')) {
        e.preventDefault()
        triggerSecret()
        return
      }

      setKeySequence((prev) => {
        const updated = [...prev, e.key].slice(-10)
        if (JSON.stringify(updated.map((k) => k.toLowerCase())) === JSON.stringify(KONAMI_CODE.map((k) => k.toLowerCase()))) {
          triggerSecret()
          return []
        }
        return updated
      })
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const triggerSecret = () => {
    setUnlocked(true)
    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#6366f1', '#06b6d4', '#10b981', '#3b82f6', '#ec4899'],
    })
  }

  return (
    <AnimatePresence>
      {unlocked && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden pointer-events-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setUnlocked(false)}
            className="fixed inset-0 bg-black/90 backdrop-blur-2xl"
          />

          {/* Secret Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 30 }}
            className="relative max-w-lg w-full glass-panel rounded-3xl border border-indigo-500/50 shadow-2xl p-8 bg-[#080a12] text-center z-10 overflow-hidden"
          >
            {/* Glowing Neon Aura */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-indigo-500/20 blur-[80px] rounded-full pointer-events-none" />

            <button
              onClick={() => setUnlocked(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Icon */}
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-indigo-500/50 animate-bounce">
              <Trophy className="w-10 h-10 text-white" />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-mono text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Easter Egg Unlocked!
            </div>

            <h3 className="text-3xl font-extrabold text-white mb-2">
              Quantum Intelligence Mode! 🧠
            </h3>

            <p className="text-sm text-gray-300 mb-6 font-sans leading-relaxed">
              You discovered the hidden cheat code! Pulse Analytics neural core has unlocked sub-millisecond quantum data synthesis with 100% predictive accuracy.
            </p>

            <div className="p-4 rounded-2xl bg-[#040508] border border-white/10 font-mono text-xs text-left text-cyan-300 space-y-2 mb-6">
              <div className="text-gray-500 text-[10px] font-bold">SECRET INPUT RECOGNIZED</div>
              <div className="text-emerald-400">✓ Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A</div>
              <div className="text-indigo-400">✓ Shortcut: Ctrl + Shift + P</div>
              <div className="text-white">✓ Status: Neural Super-Computer Active</div>
            </div>

            <button
              onClick={() => setUnlocked(false)}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-600 to-cyan-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 hover:scale-[1.02] transition-all"
            >
              Return to Executive Dashboard
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
