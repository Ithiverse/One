'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  // Placeholder images - replace with actual museum photos
  const images = [
    { id: 1, title: 'Lord Rama', category: 'Main Characters', url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800' },
    { id: 2, title: 'Sita Swayamvar', category: 'Scenes', url: 'https://images.unsplash.com/photo-1604968097831-9d3f7a81f00d?w=800' },
    { id: 3, title: 'Hanuman', category: 'Main Characters', url: 'https://images.unsplash.com/photo-1548625361-5c30876f6c89?w=800' },
    { id: 4, title: 'Museum Exterior', category: 'Architecture', url: 'https://images.unsplash.com/photo-1564415637254-92c66292cd64?w=800' },
    { id: 5, title: 'Ravana', category: 'Main Characters', url: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800' },
    { id: 6, title: 'Lanka Battle', category: 'Scenes', url: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800' },
    { id: 7, title: 'Kerala Architecture', category: 'Architecture', url: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800' },
    { id: 8, title: 'Food Court', category: 'Facilities', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800' },
  ]

  const categories = ['All', 'Main Characters', 'Scenes', 'Architecture', 'Facilities']
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredImages = activeCategory === 'All'
    ? images
    : images.filter(img => img.category === activeCategory)

  return (
    <section id="gallery" className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-block px-4 py-2 bg-gold-100 rounded-full mb-6">
            <span className="text-gold-600 font-bold text-sm">📸 GALLERY</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-royal-800 mb-4">
            Glimpse Into
            <span className="heading-gradient block">The Epic World</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our stunning collection of lifelike wax figures and beautiful architecture
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeCategory === category
                  ? 'bg-saffron-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedImage(image.id)}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
                index % 3 === 0 ? 'md:row-span-2' : ''
              }`}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-lg">{image.title}</h3>
                  <p className="text-gray-300 text-sm">{image.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-5xl">
              <img
                src={images.find(img => img.id === selectedImage)?.url}
                alt=""
                className="w-full h-auto rounded-xl"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white text-2xl hover:bg-white/30 transition-colors"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">See it all in person!</p>
          <a href="#book" className="btn-primary inline-flex items-center space-x-2">
            <span>Book Your Visit</span>
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
