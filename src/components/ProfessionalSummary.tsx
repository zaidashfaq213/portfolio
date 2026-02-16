'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code, Zap, Users, Award } from 'lucide-react'

export default function ProfessionalSummary() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Modern Technologies",
      description: "Expertise in cutting-edge web development stack"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Performance Focus",
      description: "Building scalable, high-performance applications"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Client Satisfaction",
      description: "100% client satisfaction with timely delivery"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Clean Code",
      description: "Maintainable, well-documented, and efficient code"
    }
  ]

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Professional Summary</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              As a passionate Full Stack Developer with over 2 years of professional experience at Saglinks, 
              I specialize in creating innovative digital solutions that combine cutting-edge technology with 
              exceptional user experiences. My expertise spans across modern web technologies, with a strong 
              focus on performance optimization, scalability, and clean code architecture.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              I am committed to delivering high-quality solutions that drive business growth and exceed client 
              expectations. Whether working with enterprise clients or startups worldwide, I bring a results-oriented 
              approach to every project, ensuring timely delivery and innovative problem-solving.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              className="glass rounded-xl p-6 text-center card-hover"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 dark:bg-primary-900 dark:text-primary-400">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">{item.title}</h3>
              <p className="text-gray-600 text-sm dark:text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 gradient-text text-gray-900 dark:text-gray-100">Available for Freelance Projects</h3>
            <p className="text-gray-600 mb-6 dark:text-gray-400">
              Currently accepting freelance projects from worldwide clients. Let's collaborate to bring your ideas to life!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm dark:bg-primary-900 dark:text-primary-400">
                Remote Friendly
              </span>
              <span className="px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm dark:bg-primary-900 dark:text-primary-400">
                Flexible Hours
              </span>
              <span className="px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm dark:bg-primary-900 dark:text-primary-400">
                Quick Turnaround
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
