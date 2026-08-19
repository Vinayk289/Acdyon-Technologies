'use client'

import React from 'react'
import { Activity, Shield } from 'lucide-react'

interface FooterProps {
  onOpenSignup: () => void
}

export default function Footer({ onOpenSignup }: FooterProps) {
  return (
    <footer className="bg-[#040508] border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold shadow-md">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">Pulse Analytics</span>
            </div>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              AI-powered business intelligence platform that transforms millions of raw data points into actionable decisions in real time.
            </p>

            {/* Live Operational Status */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-300 font-mono">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>1.2M Events/sec • Live Stream (99.999% SLA)</span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-xs font-mono font-semibold text-gray-300 uppercase tracking-wider mb-4">
              Product
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400 font-medium">
              <li><a href="#story-universe" className="hover:text-white transition-colors">3D Data Universe</a></li>
              <li><a href="#query-playground" className="hover:text-white transition-colors">AI Query Playground</a></li>
              <li><a href="#analytics-dashboard" className="hover:text-white transition-colors">BI Executive Dashboard</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Feature Grid</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing & Plans</a></li>
            </ul>
          </div>

          {/* Connectors */}
          <div>
            <h4 className="text-xs font-mono font-semibold text-gray-300 uppercase tracking-wider mb-4">
              Connectors
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Snowflake Integration</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Stripe Billing BI</a></li>
              <li><a href="#" className="hover:text-white transition-colors">PostgreSQL Real-Time</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Salesforce CRM Sync</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Segment Event Stream</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-mono font-semibold text-gray-300 uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers (Hiring!)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">SOC2 Security Audit</a></li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400 font-mono">
          <div>
            © {new Date().getFullYear()} Pulse Analytics Inc. Designed for Award-Winning Craftsmanship.
          </div>

          {/* Secret Hint */}
          <div className="text-gray-400 flex items-center gap-1.5">
            <span>Hint: Press</span>
            <kbd className="px-2 py-0.5 rounded bg-white/10 text-gray-200 border border-white/20 text-[10px]">
              ↑ ↑ ↓ ↓ ← → ← → B A
            </kbd>
            <span>or</span>
            <kbd className="px-2 py-0.5 rounded bg-white/10 text-gray-200 border border-white/20 text-[10px]">
              Ctrl+Shift+P
            </kbd>
          </div>
        </div>

      </div>
    </footer>
  )
}
