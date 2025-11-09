'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface Chapter {
  title: string
  titleHi: string
  subtitle: string
  description: string
  emoji: string
  color: string
}

export default function TimelineSection() {
  const [activeChapter, setActiveChapter] = useState(0)

  const chapters: Chapter[] = [
    {
      title: 'Janaki Vivaha',
      titleHi: 'जानकी विवाह',
      subtitle: 'The Divine Union',
      description: 'Witness the sacred marriage of Lord Rama and Sita, marked by the breaking of Shiva\'s bow',
      emoji: '💑',
      color: 'from-pink-500 to-red-500',
    },
    {
      title: 'Vanvas',
      titleHi: 'वनवास',
      subtitle: 'The Forest Exile',
      description: 'Experience the 14-year exile journey of Rama, Sita, and Lakshman through the forests',
      emoji: '🌳',
      color: 'from-green-500 to-emerald-600',
    },
    {
      title: 'Sita Haran',
      titleHi: 'सीता हरण',
      subtitle: 'The Abduction',
      description: 'The tragic moment when Ravana deceives and abducts Sita from the golden deer',
      emoji: '😢',
      color: 'from-orange-500 to-red-600',
    },
    {
      title: 'Hanuman Meets Sita',
      titleHi: 'हनुमान सीता मिलन',
      subtitle: 'The Messenger',
      description: 'Hanuman\'s heroic journey across the ocean to find Sita in Ashok Vatika',
      emoji: '🐒',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      title: 'Lanka Dahan',
      titleHi: 'लंका दहन',
      subtitle: 'Burning of Lanka',
      description: 'Hanuman sets Lanka ablaze with his burning tail, demonstrating his devotion',
      emoji: '🔥',
      color: 'from-red-500 to-orange-600',
    },
    {
      title: 'Rama-Ravana Yuddha',
      titleHi: 'राम-रावण युद्ध',
      subtitle: 'The Epic Battle',
      description: 'The ultimate showdown between good and evil on the battlefield of Lanka',
      emoji: '⚔️',
      color: 'from-purple-600 to-indigo-600',
    },
    {
      title: 'Ram Rajya',
      titleHi: 'राम राज्य',
      subtitle: 'The Golden Era',
      description: 'The ideal rule of Lord Rama brings peace, prosperity, and dharma to Ayodhya',
      emoji: '👑',
      color: 'from-gold-400 to-yellow-500',
    },
  ]

  return (
    <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-purple-100 rounded-full mb-6">
            <span className="text-purple-600 font-bold text-sm">📖 EPIC JOURNEY</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-royal-800 mb-4">
            Journey Through
            <span className="heading-gradient block">The Ramayana</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the timeless tale through carefully curated scenes featuring lifelike wax figures
          </p>
        </motion.div>

        {/* Timeline Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {chapters.map((chapter, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setActiveChapter(index)}
              className={`relative bg-gradient-to-br ${chapter.color} p-6 rounded-2xl shadow-xl overflow-hidden group cursor-pointer transition-all duration-300 ${
                activeChapter === index ? 'scale-105 ring-4 ring-white' : 'hover:scale-105'
              }`}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="w-full h-full bg-ramayana-pattern bg-repeat"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 text-white">
                {/* Emoji Icon */}
                <div className="text-5xl mb-3">{chapter.emoji}</div>

                {/* Title */}
                <h3 className="text-2xl font-black mb-1">{chapter.title}</h3>
                <p className="text-lg font-devanagari mb-3 opacity-90">{chapter.titleHi}</p>

                {/* Subtitle */}
                <div className="text-xs font-semibold bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 inline-block mb-3">
                  {chapter.subtitle}
                </div>

                {/* Description */}
                <p className="text-sm text-white/90 leading-relaxed line-clamp-3">
                  {chapter.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <p className="text-lg text-gray-600 mb-6">
            Ready to witness these epic moments in person?
          </p>
          <a href="#book" className="btn-primary inline-flex items-center space-x-2">
            <span>Book Your Experience</span>
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
