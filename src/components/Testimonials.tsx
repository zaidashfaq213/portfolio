'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Quote, Star, Calendar, Briefcase } from 'lucide-react'

interface Review {
  id: number
  name: string
  rating: number
  comment: string
  date: string
  project: string
  category: string
}

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const reviewsPerSlide = 3

  const reviews: Review[] = [
    {
      id: 1,
      name: 'Catherine',
      rating: 5,
      comment: 'Zaid created an impressive social media growth platform for my business. The user experience, analytics dashboard, and automation tools he built were beyond anything I expected. He understood my requirements perfectly and delivered a polished, high-performing product on time.',
      date: '2024-09-04',
      project: 'Social Media Growth Website',
      category: 'client'
    },
    {
      id: 2,
      name: 'Tony',
      rating: 5,
      comment: 'Working with Zaid on my interview preparation website was a fantastic experience. He built clean, responsive pages, integrated quizzes, and added a content management system that made everything easy to update. Highly professional and always quick to respond.',
      date: '2024-10-15',
      project: 'Interview Preparation Website',
      category: 'client'
    },
    {
      id: 3,
      name: 'Daniel',
      rating: 5,
      comment: 'Zaid designed a beautiful and modern website for my beauty salon. The booking system, service showcase, and elegant UI helped us get more clients instantly. His creativity and technical skills truly shine in this project!',
      date: '2024-11-20',
      project: 'Beauty Salon Website',
      category: 'client'
    },
    {
      id: 4,
      name: 'Aqib Javaid',
      rating: 5,
      comment: 'Zaid is an essential part of our team at Saglinks. He consistently delivers high-quality code, modern UI designs, and optimized backend APIs. His ability to handle complex tasks with speed and accuracy makes him one of the most reliable developers we\'ve worked with.',
      date: '2025-01-15',
      project: 'Software Agency (Saglinks)',
      category: 'client'
    },
    {
      id: 5,
      name: 'John',
      rating: 5,
      comment: 'Zaid built a video-sharing platform for us similar to TikTok, and the results were outstanding. The video upload system, feed algorithm, and smooth animations worked flawlessly. This was a highly technical project, and he delivered it with perfection.',
      date: '2025-03-12',
      project: 'Short-Form Video Platform',
      category: 'client'
    },
    {
      id: 6,
      name: 'Amna',
      rating: 5,
      comment: 'Zaid developed a complete LMS for my education business, including course management, quizzes, dashboards, and secure authentication. The system is clean, fast, and easy for both students and teachers. I\'m extremely satisfied with his work!',
      date: '2025-07-26',
      project: 'Learning Management System (LMS)',
      category: 'client'
    },
    {
      id: 7,
      name: 'Maryam',
      rating: 5,
      comment: 'The finance management system Zaid built for me has completely streamlined our processes. From expense tracking to automated reports and analytics, everything works perfectly. His understanding of business workflows is truly impressive.',
      date: '2025-09-01',
      project: 'Finance Management System',
      category: 'client'
    }
  ]

  const getAvatarGradient = (name: string) => {
    const gradients: { [key: string]: string } = {
      'Catherine': 'from-pink-500 to-rose-500',
      'Tony': 'from-blue-500 to-cyan-500',
      'Daniel': 'from-green-500 to-emerald-500',
      'Aqib Javaid': 'from-purple-500 to-indigo-500',
      'John': 'from-orange-500 to-red-500',
      'Amna': 'from-teal-500 to-cyan-500',
      'Maryam': 'from-indigo-500 to-purple-500'
    }
    return gradients[name] || 'from-blue-500 to-blue-600'
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }


  const totalSlides = Math.ceil(reviews.length / reviewsPerSlide)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const getCurrentReviews = () => {
    const start = currentSlide * reviewsPerSlide
    return reviews.slice(start, start + reviewsPerSlide)
  }

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [currentSlide])

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
              Client Testimonials
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Real feedback from clients who trusted me with their projects
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="max-w-7xl mx-auto relative">
          {/* Reviews Carousel */}
          <div className="overflow-hidden">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {getCurrentReviews().map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 flex flex-col"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getAvatarGradient(review.name)} flex items-center justify-center text-white font-bold shadow-lg`}>
                        {getInitials(review.name)}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{review.name}</h4>
                        <div className="flex items-center gap-1 mt-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <Quote className="w-8 h-8 text-blue-500/20 dark:text-blue-400/20" />
                  </div>

                  {/* Comment */}
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4 flex-grow text-sm">
                    {review.comment}
                  </p>

                  {/* Footer */}
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Briefcase className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                      <span className="font-medium">{review.project}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(review.date)}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              onClick={prevSlide}
              className="p-3 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Previous reviews"
            >
              <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {[...Array(totalSlides)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide
                      ? 'w-8 bg-blue-600 dark:bg-blue-500'
                      : 'w-2 bg-gray-300 dark:bg-gray-600'
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={nextSlide}
              className="p-3 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-md hover:shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Next reviews"
            >
              <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="text-center bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent mb-2">
              7+
            </div>
            <p className="text-gray-600 dark:text-gray-400">Happy Clients</p>
          </div>
          <div className="text-center bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent mb-2">
              5.0
            </div>
            <p className="text-gray-600 dark:text-gray-400">Average Rating</p>
          </div>
          <div className="text-center bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent mb-2">
              100%
            </div>
            <p className="text-gray-600 dark:text-gray-400">Satisfaction</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
