'use client'

import React, { useState } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import PulseStoryContainer from '@/components/Story3D/PulseStoryContainer'
import QuerySimulator from '@/components/QuerySimulator'
import AnalyticsDashboard from '@/components/AnalyticsDashboard'
import Features from '@/components/Features'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
import WatchDemoModal from '@/components/WatchDemoModal'
import EasterEgg from '@/components/EasterEgg'
import Footer from '@/components/Footer'

export default function Home() {
  const [demoModalOpen, setDemoModalOpen] = useState(false)
  const [signupModalOpen, setSignupModalOpen] = useState(false)

  return (
    <main className="min-h-screen bg-[#06070C] text-gray-100 selection:bg-indigo-600 selection:text-white relative">
      {/* Navigation Header */}
      <Navbar
        onOpenDemo={() => setDemoModalOpen(true)}
        onOpenSignup={() => setSignupModalOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        onOpenDemo={() => setDemoModalOpen(true)}
        onOpenSignup={() => setSignupModalOpen(true)}
      />

      {/* Scroll-Driven 3D Data Particle Storytelling */}
      <PulseStoryContainer />

      {/* AI Natural Language Query Simulator */}
      <QuerySimulator />

      {/* Realistic SaaS Analytics Dashboard Showcase */}
      <AnalyticsDashboard />

      {/* Enterprise Features Grid */}
      <Features />

      {/* Executive Social Proof & Testimonials */}
      <Testimonials />

      {/* Pricing & Interactive ROI Calculator */}
      <Pricing onOpenSignup={() => setSignupModalOpen(true)} />

      {/* FAQ Section */}
      <FAQ />

      {/* Footer */}
      <Footer onOpenSignup={() => setSignupModalOpen(true)} />

      {/* Modals & Secret Easter Egg */}
      <WatchDemoModal
        demoOpen={demoModalOpen}
        signupOpen={signupModalOpen}
        onCloseDemo={() => setDemoModalOpen(false)}
        onCloseSignup={() => setSignupModalOpen(false)}
      />

      <EasterEgg />
    </main>
  )
}
