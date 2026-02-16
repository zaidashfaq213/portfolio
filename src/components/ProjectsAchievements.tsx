'use client'

import { useState, useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { Trophy, Users, Star, Target } from 'lucide-react'

interface AchievementCardProps {
  icon: ReactNode
  number: string
  label: string
  description: string
  delay: number
}

function AchievementCard({ icon, number, label, description, delay }: AchievementCardProps) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const targetNumber = parseInt(number.replace('+', ''))
      const duration = 2000
      const increment = targetNumber / (duration / 16)
      let current = 0

      const timer = setTimeout(() => {
        const counter = setInterval(() => {
          current += increment
          if (current >= targetNumber) {
            setCount(targetNumber)
            clearInterval(counter)
          } else {
            setCount(Math.floor(current))
          }
        }, 16)
        return () => clearInterval(counter)
      }, delay)

      return () => clearTimeout(timer)
    }
  }, [isInView, number, delay])

  return (
    <motion.div
      ref={ref}
      className="glass rounded-2xl p-8 text-center card-hover"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center text-white">
        {icon}
      </div>
      <div className="text-4xl font-bold gradient-text mb-2">
        {count}{number.includes('+') ? '+' : ''}
      </div>
      <h3 className="text-xl font-semibold mb-2">{label}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </motion.div>
  )
}

export default function ProjectsAchievements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const achievements = [
    {
      icon: <Trophy className="w-8 h-8" />,
      number: "9+",
      label: "Projects Delivered",
      description: "Successfully completed projects across various industries"
    },
    {
      icon: <Users className="w-8 h-8" />,
      number: "7+",
      label: "Happy Clients",
      description: "Building long-term relationships with satisfied clients"
    },
    {
      icon: <Star className="w-8 h-8" />,
      number: "100%",
      label: "Client Satisfaction",
      description: "Maintaining excellent satisfaction rates through quality work"
    },
    {
      icon: <Target className="w-8 h-8" />,
      number: "2+",
      label: "Years Experience",
      description: "Professional experience in full-stack development"
    }
  ]

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Projects & Achievements</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A track record of successful projects and satisfied clients, demonstrating expertise and commitment to excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <AchievementCard
              key={achievement.label}
              icon={achievement.icon}
              number={achievement.number}
              label={achievement.label}
              description={achievement.description}
              delay={0.2 * index}
            />
          ))}
        </div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="glass rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-center gradient-text">Recent Achievements</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center text-green-600 dark:text-green-400">
                  <Star className="w-6 h-6" />
                </div>
                <h4 className="font-semibold mb-2">Top Rated Developer</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Recognized for exceptional code quality and delivery</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Target className="w-6 h-6" />
                </div>
                <h4 className="font-semibold mb-2">100% On-Time Delivery</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Consistently meeting project deadlines</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <Users className="w-6 h-6" />
                </div>
                <h4 className="font-semibold mb-2">Client Retention</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">High rate of repeat clients and referrals</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
