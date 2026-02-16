'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { Code, Database, Server, Users } from 'lucide-react'

interface SkillBarProps {
  percentage: number
  label: string
  delay: number
}

function AnimatedSkillBar({ percentage, label, delay }: SkillBarProps) {
  const [width, setWidth] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setWidth(percentage)
      }, delay)
      return () => clearTimeout(timer)
    }
  }, [isInView, percentage, delay])

  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm text-gray-600 dark:text-gray-400">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${width}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Frontend Development",
      percentage: 90,
      color: "from-blue-500 to-cyan-500",
      skills: [
        "HTML, CSS, JavaScript",
        "React.js, Vue.js",
        "Tailwind CSS",
        "Responsive Design"
      ]
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: "Backend Development",
      percentage: 85,
      color: "from-green-500 to-emerald-500",
      skills: [
        "Node.js, PHP",
        "Laravel Framework",
        "REST APIs",
        "Authentication & Security"
      ]
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Database Management",
      percentage: 80,
      color: "from-purple-500 to-pink-500",
      skills: [
        "MySQL, PostgreSQL",
        "Database Design",
        "Query Optimization",
        "Data Migration"
      ]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Professional Skills",
      percentage: 85,
      color: "from-orange-500 to-red-500",
      skills: [
        "Team Management",
        "Content Creation",
        "Collaboration",
        "Project Planning"
      ]
    }
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Technical Skills</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Comprehensive skill set covering modern web development technologies and professional competencies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className="glass rounded-2xl p-8 card-hover"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 * index }}
            >
              <div className="flex items-center mb-6">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center text-white mr-4`}>
                  {category.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{category.title}</h3>
                  <div className="flex items-center">
                    <div className="text-3xl font-bold gradient-text mr-2">{category.percentage}%</div>
                    <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${category.percentage}%` } : {}}
                        transition={{ duration: 1.5, delay: 0.5 + index * 0.2 }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 + skillIndex * 0.1 }}
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color} mr-3`} />
                    <span className="text-gray-700 dark:text-gray-300">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="glass rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 gradient-text">Additional Technologies</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Git & GitHub", "Docker", "AWS", "Firebase", "Redux", "Next.js", 
                "MongoDB", "GraphQL", "WebSocket", "Jest", "Webpack", "Figma"
              ].map((tech, index) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 rounded-full text-sm"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.8 + index * 0.05 }}
                  whileHover={{ scale: 1.1 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
