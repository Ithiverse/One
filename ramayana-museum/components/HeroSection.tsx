'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaPlay, FaArrowRight } from 'react-icons/fa'
import { useEffect, useState } from 'react'

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-royal-900 via-purple-900 to-royal-800">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-ramayana-pattern bg-repeat animate-float"></div>
      </div>

      {/* Floating Particles */}
      <div className="particles absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Parallax Glow Effect */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-radial from-saffron-500/30 to-transparent blur-3xl"
        style={{
          left: mousePosition.x - 300,
          top: mousePosition.y - 300,
        }}
        transition={{ type: 'spring', damping: 30 }}
      />

      {/* Content */}
      <div className="container-custom relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-block mb-6"
          >
            <div className="px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
              <span className="text-gold-400 font-semibold text-sm">
                ✨ India's First Ramayana Wax Museum
              </span>
            </div>
          </motion.div>

          {/* Main Heading - English */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-4 text-shadow leading-tight"
          >
            Experience
            <span className="block bg-gradient-to-r from-saffron-400 via-gold-400 to-saffron-500 bg-clip-text text-transparent">
              Ramayana
            </span>
            Like Never Before
          </motion.h1>

          {/* Hindi Subtitle */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl md:text-4xl font-devanagari text-gold-300 mb-6"
          >
            रामायण को जीवंत करें
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Journey through India's greatest epic with 35+ lifelike wax figures 
            in stunning Kerala architecture at the heart of Ayodhya
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Link href="#book" className="btn-primary text-lg flex items-center space-x-2 group">
              <span>Book Your Journey</span>
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button className="px-8 py-3 bg-white/10 backdrop-blur-md text-white font-semibold rounded-full border-2 border-white/30 hover:bg-white/20 transition-all duration-300 flex items-center space-x-2">
              <FaPlay className="text-sm" />
              <span>Watch Virtual Tour</span>
            </button>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-3 gap-6 max-w-2xl mx-auto"
          >
            {[
              { value: '35+', label: 'Wax Figures', labelHi: 'वैक्स फिगर' },
              { value: '5000+', label: 'Sq Ft Area', labelHi: 'वर्ग फुट' },
              { value: '50K+', label: 'Happy Visitors', labelHi: 'खुश आगंतुक' },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="text-3xl font-black text-saffron-400 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
                <div className="text-xs text-gray-400 font-devanagari">{stat.labelHi}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center space-y-2"
        >
          <span className="text-white/60 text-sm">Scroll to Explore</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
