'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Sparkles, Zap, Shield, HelpCircle, ArrowRight, Calculator } from 'lucide-react'

interface PricingProps {
  onOpenSignup: () => void
}

export default function Pricing({ onOpenSignup }: PricingProps) {
  const [isAnnual, setIsAnnual] = useState(true)
  const [monthlyEvents, setMonthlyEvents] = useState<number>(5) // in millions

  // Calculate ROI estimations
  const traditionalCost = Math.round(monthlyEvents * 1200 + 4000)
  const pulseCost = Math.round(isAnnual ? monthlyEvents * 380 + 199 : monthlyEvents * 450 + 249)
  const monthlySavings = Math.max(0, traditionalCost - pulseCost)

  const tiers = [
    {
      name: 'Starter',
      badge: 'For Fast-Growing Startups',
      priceMonthly: 49,
      priceAnnual: 39,
      description: 'Essential AI analytics and streaming dashboard for early-stage teams.',
      features: [
        'Up to 2 Million Events / month',
        '3 Connected Data Sources',
        'Pulse AI Copilot v3.0 (Natural Language)',
        'Real-time Dashboard & Alerts',
        'Standard Email Support',
        '7-day Data Retention Matrix',
      ],
      highlighted: false,
      cta: 'Start 14-Day Free Trial',
    },
    {
      name: 'Pro Engine',
      badge: 'Most Popular for Scaling SaaS',
      priceMonthly: 199,
      priceAnnual: 159,
      description: 'Advanced predictive modeling, multi-team workspaces, and unlimited sources.',
      features: [
        'Up to 20 Million Events / month',
        'Unlimited Data Connectors',
        'Autonomous AI Anomaly Detection',
        'Monte Carlo Growth Forecasting',
        'N-Day Cohort Retention Matrix',
        'Slack & Webhook Automated Reports',
        'Priority 24/7 Support',
      ],
      highlighted: true,
      cta: 'Get Started with Pro',
    },
    {
      name: 'Enterprise Cloud',
      badge: 'Custom Infrastructure',
      priceMonthly: 'Custom',
      priceAnnual: 'Custom',
      description: 'Dedicated VPC deployment, custom SLAs, SOC2 compliance, and dedicated data architect.',
      features: [
        'Unlimited Ingestion (Petabyte Scale)',
        'Dedicated Isolated Cloud Cluster',
        'Custom Fine-Tuned AI Models',
        'SAML SSO & Custom RBAC',
        'SOC2 Type II & HIPAA Compliance',
        'Dedicated Data Architect Support',
        'Zero Data Retention Option',
      ],
      highlighted: false,
      cta: 'Contact Sales Team',
    },
  ]

  return (
    <section id="pricing" className="py-24 bg-[#06070c] relative overflow-hidden">
      {/* Glow Backdrop */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-r from-indigo-600/10 via-purple-600/10 to-cyan-500/10 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5" />
            Transparent Investment
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Predictable Pricing for High-Growth Teams
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            No hidden query fees or surprise overages. Choose the plan that fits your current event volume and scale effortlessly.
          </p>

          {/* Billing Switch */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-white' : 'text-gray-400'}`}>
              Monthly Billing
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-8 rounded-full bg-[#0b0d16] border border-white/20 p-1 flex items-center transition-colors relative"
              aria-label="Toggle Annual Billing"
            >
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className={`w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 shadow-md ${
                  isAnnual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <div className="flex items-center gap-2">
              <span className={`text-sm font-medium ${isAnnual ? 'text-white' : 'text-gray-400'}`}>
                Annual Billing
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold font-mono">
                Save 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className={`rounded-2xl p-8 relative flex flex-col justify-between transition-all duration-300 ${
                tier.highlighted
                  ? 'bg-gradient-to-b from-[#111424] to-[#0b0d16] border-2 border-indigo-500/60 shadow-2xl shadow-indigo-600/20'
                  : 'bg-[#080a12]/90 border border-white/10 hover:border-white/20'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 text-white text-xs font-bold uppercase tracking-wider shadow-md">
                  RECOMMENDED FOR SCALING
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
                </div>
                <p className="text-xs font-mono text-cyan-400 mb-4">{tier.badge}</p>
                <p className="text-sm text-gray-300 mb-6 leading-relaxed">{tier.description}</p>

                <div className="mb-8 pb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white">
                      {typeof tier.priceMonthly === 'number'
                        ? `$${isAnnual ? tier.priceAnnual : tier.priceMonthly}`
                        : tier.priceMonthly}
                    </span>
                    {typeof tier.priceMonthly === 'number' && (
                      <span className="text-sm text-gray-400 font-mono">/month</span>
                    )}
                  </div>
                  {isAnnual && typeof tier.priceMonthly === 'number' && typeof tier.priceAnnual === 'number' && (
                    <span className="text-xs text-emerald-400 font-mono mt-1 block">
                      Billed annually (Save ${ (tier.priceMonthly - tier.priceAnnual) * 12 }/yr)
                    </span>
                  )}
                </div>

                <ul className="space-y-3.5 mb-8">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={onOpenSignup}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                  tier.highlighted
                    ? 'bg-gradient-to-r from-indigo-500 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02]'
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                <span>{tier.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Interactive ROI Calculator Widget */}
        <div className="glass-panel rounded-2xl border border-white/15 p-8 bg-[#0b0d16]/90 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
                <Calculator className="w-3.5 h-3.5" />
                INTERACTIVE ROI ESTIMATOR
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Calculate Your Annual Data Savings
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Traditional BI setups require costly data warehouses, ETL pipelines, and specialized SQL engineers. See how much Pulse Analytics saves your organization.
              </p>

              {/* Event Volume Slider */}
              <div className="pt-4 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-400">Monthly Event Volume:</span>
                  <span className="text-cyan-400 font-bold text-sm">{monthlyEvents} Million Events</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={monthlyEvents}
                  onChange={(e) => setMonthlyEvents(Number(e.target.value))}
                  className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-[11px] font-mono text-gray-400">
                  <span>1M Events</span>
                  <span>25M Events</span>
                  <span>50M Events</span>
                </div>
              </div>
            </div>

            {/* Savings Display Box */}
            <div className="w-full lg:w-auto p-6 rounded-2xl bg-[#06070c] border border-white/10 space-y-4 text-center min-w-[280px]">
              <div className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                ESTIMATED MONTHLY SAVINGS
              </div>
              <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300">
                ${monthlySavings.toLocaleString()}/mo
              </div>
              <div className="text-xs text-emerald-400 font-mono">
                + Save ~140 hrs of manual SQL query engineering
              </div>
              <button
                onClick={onOpenSignup}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-colors"
              >
                Claim Savings & Start Free
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
