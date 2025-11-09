'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

interface StatItemProps {
  end: number
  label: string
  labelHi: string
  suffix?: string
  prefix?: string
  duration?: number
}

function AnimatedStat({ end, label, labelHi, suffix = '', prefix = '', duration = 2 }: StatItemProps) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  useEffect(() => {
    if (inView) {
      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = (currentTime - startTime) / (duration * 1000)
        
        if (progress < 1) {
          setCount(Math.floor(end * progress))
          requestAnimationFrame(animate)
        } else {
          setCount(end)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [inView, end, duration])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow border border-gray-100"
    >
      <div className="text-5xl md:text-6xl font-black heading-gradient mb-3">
        {prefix}{count.toLocaleString('en-IN')}{suffix}
      </div>
      <div className="text-lg font-semibold text-gray-700 mb-1">{label}</div>
      <div className="text-sm font-devanagari text-gray-500">{labelHi}</div>
    </motion.div>
  )
}

export default function StatsSection() {
  const stats = [
    {
      end: 135,
      suffix: 'M+',
      label: 'Ayodhya Visitors',
      labelHi: 'अयोध्या आगंतुक',
    },
    {
      end: 100,
      suffix: 'K+',
      label: 'Daily Footfall',
      labelHi: 'दैनिक आगमन',
    },
    {
      end: 35,
      suffix: '+',
      label: 'Wax Figures',
      labelHi: 'मोम की मूर्तियाँ',
    },
    {
      end: 5000,
      suffix: '+',
      label: 'Sq Ft Museum',
      labelHi: 'वर्ग फुट म्यूज़ियम',
    },
  ]

  return (
    <section className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-royal-800 mb-4">
            India's #1 Tourist Destination
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ayodhya has emerged as the most visited place in India, 
            surpassing even the Taj Mahal
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <AnimatedStat key={index} {...stat} />
          ))}
        </div>

        {/* Additional Info Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 p-8 bg-gradient-to-r from-saffron-500 to-gold-500 rounded-3xl shadow-2xl text-center"
        >
          <div className="text-white">
            <div className="text-2xl md:text-3xl font-bold mb-2">
              🎉 Maha Kumbh 2025 Coming Soon!
            </div>
            <div className="text-lg opacity-90 mb-4">
              Expected 400 million visitors to nearby Prayagraj
            </div>
            <div className="text-sm font-semibold">
              Perfect timing for India's first Ramayana Wax Museum!
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
