'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle, Lock, Zap, Database, ShieldCheck } from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'How quickly can we connect our existing databases and data warehouses?',
      answer: 'Setup takes under 5 minutes. Pulse Analytics features native one-click connectors for Snowflake, PostgreSQL, BigQuery, Redshift, Stripe, Salesforce, and 100+ business APIs. No manual pipeline engineering required.',
    },
    {
      question: 'Is our sensitive company data safe with Pulse AI?',
      answer: 'Absoluted. Pulse Analytics is SOC2 Type II certified and HIPAA compliant. All data in transit and at rest is protected with AES-256 encryption. We offer Zero Data Retention options where AI queries run strictly in your isolated memory space without training global public models.',
    },
    {
      question: 'Do non-technical business users need to know SQL?',
      answer: 'Not at all. Pulse Analytics features a state-of-the-art Natural Language Engine (Pulse LLM v3). Executives, product managers, and marketers can simply ask questions in plain English (e.g. "What was our Q3 churn rate by region?") and receive instant charts and forecasts.',
    },
    {
      question: 'What happens if our event volume spikes unexpectedly during product launches?',
      answer: 'Our cloud architecture auto-scales dynamically to handle sub-second ingestion spikes up to millions of events per second without latency degradation or unexpected bill overages.',
    },
    {
      question: 'Can we schedule automated metric reports to Slack or Email?',
      answer: 'Yes! You can configure automated daily/weekly summaries or custom AI alert triggers sent directly to Slack channels, Email, or Webhooks whenever key metrics deviate from baseline ranges.',
    },
  ]

  return (
    <section id="faq" className="py-24 bg-[#06070c] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Everything You Need to Know
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            Got questions about data security, integration speed, or AI model privacy? We have answers.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx

            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#0c0f1c] border-indigo-500/50 shadow-lg shadow-indigo-950/20'
                    : 'bg-[#080a12] border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-base sm:text-lg text-white"
                >
                  <span>{faq.question}</span>
                  <div className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-cyan-400 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-indigo-500/20' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-sm sm:text-base text-gray-300 leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
