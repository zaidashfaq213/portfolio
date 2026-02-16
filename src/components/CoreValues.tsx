'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Target, Users, Lightbulb } from 'lucide-react'

export default function CoreValues() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Passion-Driven Development",
      description: "Writing code with enthusiasm and commitment to excellence, treating every project as a masterpiece.",
      color: "from-red-500 to-pink-500",
      delay: 0
    },
    
    {
      icon: <Target className="w-8 h-8" />,
      title: "Results-Oriented Approach",
      description: "Focusing on delivering tangible business outcomes and measurable success for every client engagement.",
      color: "from-blue-500 to-cyan-500",
      delay: 0.2
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Client-Centric Service",
      description: "Putting clients first with transparent communication, regular updates, and collaborative decision-making.",
      color: "from-green-500 to-emerald-500",
      delay: 0.4
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation & Problem Solving",
      description: "Embracing creative solutions and cutting-edge technologies to solve complex challenges effectively.",
      color: "from-purple-500 to-indigo-500",
      delay: 0.6
    }
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Core Values</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            The principles that guide every project and client interaction, ensuring consistent quality and satisfaction
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              className="glass rounded-2xl p-8 card-hover group"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: value.delay }}
              whileHover={{ scale: 1.03 }}
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${value.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                {value.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-4">{value.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="glass rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-center gradient-text">Development Philosophy</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Target className="w-6 h-6" />
                </div>
                <h4 className="font-semibold mb-2">Quality First</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Never compromising on code quality and best practices
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center text-green-600 dark:text-green-400">
                  <Users className="w-6 h-6" />
                </div>
                <h4 className="font-semibold mb-2">Collaborative Spirit</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Working together to achieve exceptional results
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <h4 className="font-semibold mb-2">Continuous Learning</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Staying updated with latest technologies and trends
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
