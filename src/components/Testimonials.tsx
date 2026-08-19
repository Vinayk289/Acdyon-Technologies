/* eslint-disable @next/next/no-img-element, react/no-unescaped-entities */
'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote, ArrowLeft, ArrowRight, TrendingUp, ShieldCheck, Zap, Award } from 'lucide-react'

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      quote: "Pulse Analytics transformed our data workflow completely. Our executive team now gets instant natural language answers directly in Slack instead of waiting 3 days for SQL engineers.",
      name: "Elena Rostova",
      role: "VP of Data & Analytics",
      company: "Apex Fintech",
      metric: "+340% ROI in 30 Days",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    },
    {
      quote: "The autonomous AI anomaly detection surfaced a $180k revenue expansion opportunity that our manual dashboards completely missed. It paid for itself 100x over in week one.",
      name: "Marcus Vance",
      role: "Chief Revenue Officer",
      company: "CloudScale SaaS",
      metric: "$180k Extra ARR Unlocked",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    },
    {
      quote: "Sub-second event processing combined with 3D pipeline visualization makes Pulse the most advanced BI tool we've ever deployed. Our engineering team loves the zero-config setup.",
      name: "Sophia Zhang",
      role: "Head of Infrastructure",
      company: "Hyperion Global",
      metric: "1.2M Events/sec Streamed",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    },
  ]

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 bg-[#06070c] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Award className="w-3.5 h-3.5" />
            Customer Success Stories
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Trusted by Data-Driven Leaders Worldwide
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            See how high-growth enterprises use Pulse Analytics to accelerate revenue and eliminate reporting bottlenecks.
          </p>
        </div>

        {/* Testimonial Card Display */}
        <div className="max-w-4xl mx-auto glass-panel rounded-2xl border border-white/15 p-8 sm:p-12 bg-[#0b0d16]/90 relative">
          <Quote className="absolute top-6 right-8 w-16 h-16 text-indigo-500/10 pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-indigo-500/40 p-1 bg-gradient-to-tr from-indigo-500 to-cyan-400">
                <img
                  src={testimonials[activeIndex].avatar}
                  alt={testimonials[activeIndex].name}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-md bg-indigo-600 text-[10px] font-bold text-white font-mono shadow-md">
                VERIFIED
              </span>
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
              {/* Stars */}
              <div className="flex justify-center md:justify-start gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-lg sm:text-xl text-gray-100 font-medium italic leading-relaxed">
                "{testimonials[activeIndex].quote}"
              </p>

              {/* Author & Metric */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-white/10">
                <div>
                  <h4 className="text-base font-bold text-white">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-xs text-gray-400">
                    {testimonials[activeIndex].role} • <span className="text-cyan-400">{testimonials[activeIndex].company}</span>
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{testimonials[activeIndex].metric}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center space-x-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    activeIndex === idx ? 'w-8 bg-cyan-400' : 'bg-gray-700 hover:bg-gray-500'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={prevTestimonial}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all"
                aria-label="Previous Testimonial"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all"
                aria-label="Next Testimonial"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Enterprise Company Logos Stream */}
        <div className="mt-20 text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-8">
            POWERING DATA TEAMS AT LEADING GLOBAL ENTERPRISES
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {['VERCEL', 'SUPABASE', 'RETOOL', 'LINEAR', 'STRIPE', 'SNOWFLAKE'].map((logo, lIdx) => (
              <span key={lIdx} className="font-extrabold text-xl sm:text-2xl tracking-tighter text-gray-300 hover:text-cyan-400 transition-colors">
                {logo}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
