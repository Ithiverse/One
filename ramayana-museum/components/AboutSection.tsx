'use client'

import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import { MdTempleHindu, MdFamilyRestroom, MdSchool } from 'react-icons/md'
import { GiIndiaGate } from 'react-icons/gi'

export default function AboutSection() {
  const features = [
    {
      icon: <MdTempleHindu className="text-4xl" />,
      title: 'Only Ramayana Museum',
      titleHi: 'एकमात्र रामायण म्यूज़ियम',
      desc: 'First and only Ramayana-themed wax museum in India',
    },
    {
      icon: <GiIndiaGate className="text-4xl" />,
      title: 'Kerala Architecture',
      titleHi: 'केरल वास्तुकला',
      desc: 'Stunning traditional Kerala-style building design',
    },
    {
      icon: <MdFamilyRestroom className="text-4xl" />,
      title: 'Family Experience',
      titleHi: 'पारिवारिक अनुभव',
      desc: 'Perfect attraction for families, pilgrims, and tourists',
    },
    {
      icon: <MdSchool className="text-4xl" />,
      title: 'Educational',
      titleHi: 'शैक्षिक',
      desc: 'Learn the epic through immersive storytelling',
    },
  ]

  const highlights = [
    'Prime location near Ram Mandir',
    '35+ lifelike wax figures',
    'Interactive audio guides',
    'Food court & play area',
    'Wheelchair accessible',
    'Photography allowed',
  ]

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-2 bg-saffron-100 rounded-full mb-6">
              <span className="text-saffron-600 font-bold text-sm">🎭 ABOUT THE MUSEUM</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-royal-800 mb-6 leading-tight">
              Where Ancient Epic Meets
              <span className="heading-gradient block">Modern Artistry</span>
            </h2>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Step into the world of Lord Rama at India's first and only Ramayana Wax Museum. 
              Located in the heart of Ayodhya, just minutes from the historic Ram Mandir, 
              our museum brings the greatest Indian epic to life through stunning lifesize wax figures.
            </p>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Built in authentic Kerala architectural style on 2.5 acres with 5,000+ sq ft of 
              exhibition space, every corner tells a story from the Ramayana - from Janaki Vivaha 
              to Ram Rajya.
            </p>

            {/* Highlights Checklist */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <FaCheckCircle className="text-saffron-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <a href="#book" className="btn-primary inline-flex items-center space-x-2">
                <span>Plan Your Visit</span>
                <span>→</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200 hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <div className="text-saffron-500 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-royal-700 mb-2">{feature.title}</h3>
                <p className="text-sm font-devanagari text-gold-600 mb-3">{feature.titleHi}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Quote Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 p-8 bg-gradient-to-r from-purple-900 to-royal-900 rounded-3xl text-center"
        >
          <p className="text-2xl md:text-3xl font-cinzel text-gold-300 italic mb-2">
            "कहानी जो साकार हुई"
          </p>
          <p className="text-xl text-gray-300">
            The Story That Came Alive
          </p>
        </motion.div>
      </div>
    </section>
  )
}
