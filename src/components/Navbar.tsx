'use client'

import React, { useState, useEffect } from 'react'
import { Activity, Zap, ArrowRight, Menu, X, Sparkles, Layers } from 'lucide-react'

interface NavbarProps {
  onOpenDemo: () => void
  onOpenSignup: () => void
}

export default function Navbar({ onOpenDemo, onOpenSignup }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06070C]/85 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl shadow-indigo-950/30'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2.5 sm:space-x-3 group flex-shrink-0">
            <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-cyan-400 p-[1px] shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#06070C] rounded-[11px] flex items-center justify-center">
                <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 group-hover:text-indigo-400 transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg sm:text-xl tracking-tight text-white flex items-center gap-1.5 sm:gap-2">
                Pulse Analytics
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  AI v3.0
                </span>
              </span>
            </div>
          </a>

          {/* Center Links (Shown on Desktop XL screens) */}
          <nav className="hidden xl:flex items-center space-x-5 2xl:space-x-7">
            <a
              href="#story-universe"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Zap className="w-4 h-4 text-cyan-400" />
              Data Universe
            </a>
            <a
              href="#query-playground"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              AI Playground
            </a>
            <a
              href="#analytics-dashboard"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Dashboard
            </a>
            <a
              href="#features"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Pricing
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              FAQ
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
            {/* Live Data Ingestion Pill (Shown on 2XL screens) */}
            <div className="hidden 2xl:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-300 font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>1.2M Events/sec</span>
              <span className="text-cyan-500/60">• Live</span>
            </div>

            <button
              onClick={onOpenDemo}
              className="hidden sm:block text-xs sm:text-sm font-medium text-gray-300 hover:text-white px-2.5 sm:px-3 py-2 rounded-lg hover:bg-white/5 transition-all"
            >
              Watch Demo
            </button>

            <button
              onClick={onOpenSignup}
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs sm:text-sm font-medium text-white rounded-xl group bg-gradient-to-br from-indigo-500 via-indigo-600 to-cyan-500 hover:text-white shadow-lg shadow-indigo-500/25 transition-all duration-300"
            >
              <span className="relative px-3 sm:px-4 py-1.5 sm:py-2 transition-all ease-in duration-75 bg-[#06070C] rounded-[10px] group-hover:bg-opacity-0 flex items-center gap-1.5 sm:gap-2">
                <span>Start Free</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>

            {/* Mobile / Tablet Menu Button (Shown on screens < XL) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg bg-white/5 text-gray-300 hover:text-white border border-white/10"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0B0D16]/95 backdrop-blur-2xl border-b border-white/10 px-4 pt-4 pb-6 space-y-3">
          <a
            href="#story-universe"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-gray-300 hover:text-white py-2"
          >
            3D Data Universe
          </a>
          <a
            href="#query-playground"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-gray-300 hover:text-white py-2"
          >
            AI Query Playground
          </a>
          <a
            href="#analytics-dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-gray-300 hover:text-white py-2"
          >
            SaaS BI Dashboard
          </a>
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-gray-300 hover:text-white py-2"
          >
            Features
          </a>
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-gray-300 hover:text-white py-2"
          >
            Pricing
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-gray-300 hover:text-white py-2"
          >
            FAQ
          </a>
          <div className="pt-4 border-t border-white/10 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenDemo()
              }}
              className="w-full text-center py-2.5 rounded-lg bg-white/5 text-gray-200 text-sm font-medium"
            >
              Watch Demo Video
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenSignup()
              }}
              className="w-full text-center py-2.5 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-medium text-sm shadow-lg"
            >
              Start Free
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
