'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ShoppingCart, CheckSquare, Home, BarChart3, BookOpen, Utensils } from 'lucide-react'

export default function ProjectCategories() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const categories = [
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "E-Commerce Platforms",
      description: "Full-featured online stores with payment integration, inventory management, and responsive design",
      color: "from-blue-500 to-cyan-500",
      features: ["Payment Gateway", "Inventory System", "User Dashboard", "Admin Panel"]
    },
    {
      icon: <CheckSquare className="w-8 h-8" />,
      title: "Task Management SaaS",
      description: "Collaborative project management tools with real-time updates and team collaboration features",
      color: "from-green-500 to-emerald-500",
      features: ["Task Tracking", "Team Collaboration", "Analytics", "Notifications"]
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Real Estate Portals",
      description: "Property listing platforms with advanced search, virtual tours, and agent management",
      color: "from-purple-500 to-pink-500",
      features: ["Property Search", "Virtual Tours", "Agent Profiles", "Lead Management"]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Social Media Analytics",
      description: "Comprehensive analytics dashboards for social media performance tracking and insights",
      color: "from-orange-500 to-red-500",
      features: ["Data Visualization", "Report Generation", "API Integration", "Real-time Stats"]
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Learning Management Systems",
      description: "Educational platforms with course management, progress tracking, and interactive learning",
      color: "from-indigo-500 to-purple-500",
      features: ["Course Management", "Progress Tracking", "Video Streaming", "Assessments"]
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: "Restaurant POS Systems",
      description: "Complete point-of-sale solutions with order management, inventory, and customer analytics",
      color: "from-yellow-500 to-orange-500",
      features: ["Order Management", "Kitchen Display", "Payment Processing", "Analytics"]
    }
  ]

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Project Categories</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Diverse expertise across multiple domains, delivering tailored solutions for various industry needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              className="glass rounded-2xl p-8 card-hover group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 * index }}
              whileHover={{ scale: 1.03 }}
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                {category.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-3">{category.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed">
                {category.description}
              </p>
              
              <div className="space-y-2">
                <h4 className="font-semibold text-sm mb-3">Key Features:</h4>
                {category.features.map((feature, featureIndex) => (
                  <motion.div
                    key={feature}
                    className="flex items-center text-sm"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 + featureIndex * 0.1 }}
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color} mr-3`} />
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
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
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="glass rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 gradient-text">Technology Stack Expertise</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">React.js</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Frontend Framework</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">Node.js</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Backend Runtime</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">MySQL</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Database</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">AWS</div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Cloud Services</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
