'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/components/ThemeProvider'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProfessionalSummary from '@/components/ProfessionalSummary'
import Skills from '@/components/Skills'
import ProjectsAchievements from '@/components/ProjectsAchievements'
import ProjectCategories from '@/components/ProjectCategories'
import CoreValues from '@/components/CoreValues'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import Chatbot from '@/components/Chatbot'

export default function Home() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Force dark mode on initial load
    if (typeof window !== 'undefined') {
      document.documentElement.classList.add('dark')
    }
  }, [])

  if (!mounted) return null

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'dark' : ''}`}>
      <div className="bg-gray-900 min-h-screen">
        <Header />
        <main>
          <Hero />
          <ProfessionalSummary />
          <Skills />
          <ProjectsAchievements />
          <ProjectCategories />
          <CoreValues />
          <Testimonials />
          <Contact />
        </main>
        <Chatbot />
      </div>
    </div>
  )
}
