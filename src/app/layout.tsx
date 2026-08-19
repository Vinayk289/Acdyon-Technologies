/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pulse Analytics — Turn Data Into Decisions. Instantly.',
  description: 'An AI-powered business intelligence platform that transforms millions of raw data points into actionable decisions in real time.',
  keywords: ['pulse analytics', 'ai business intelligence', 'real time analytics', 'data visualization', 'executive dashboard', 'predictive analytics'],
  authors: [{ name: 'Pulse Analytics Team' }],
  openGraph: {
    title: 'Pulse Analytics — Turn Data Into Decisions. Instantly.',
    description: 'Transform millions of data points into actionable insights through AI-powered analytics.',
    type: 'website',
    url: 'https://pulseanalytics.ai',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pulse Analytics — AI Business Intelligence Platform',
    description: 'Turn Data Into Decisions. Instantly.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#06070C] text-gray-100 antialiased selection:bg-indigo-600 selection:text-white min-h-screen relative overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
