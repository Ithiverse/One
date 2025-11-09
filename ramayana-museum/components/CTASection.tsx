'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaTicketAlt, FaPhone, FaWhatsapp } from 'react-icons/fa'

export default function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-br from-saffron-500 via-gold-500 to-orange-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-ramayana-pattern bg-repeat"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-float animation-delay-400"></div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-block text-8xl mb-6"
          >
            🏛️
          </motion.div>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
            Ready to Experience
            <span className="block">The Epic?</span>
          </h2>

          {/* Hindi Subtitle */}
          <p className="text-2xl md:text-3xl font-devanagari text-white/90 mb-8">
            रामायण की महान यात्रा पर चलें
          </p>

          {/* Description */}
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of families who have already experienced India's first 
            Ramayana Wax Museum. Book your tickets now and create memories that last a lifetime!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="#book"
              className="px-10 py-4 bg-white text-saffron-600 font-black text-lg rounded-full hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center space-x-3"
            >
              <FaTicketAlt className="text-xl" />
              <span>Book Tickets Now</span>
            </Link>

            <a
              href="tel:+91XXXXXXXXXX"
              className="px-10 py-4 bg-white/20 backdrop-blur-md text-white font-bold text-lg rounded-full border-2 border-white hover:bg-white/30 transition-all duration-300 flex items-center space-x-3"
            >
              <FaPhone className="text-xl" />
              <span>Call Us</span>
            </a>
          </div>

          {/* WhatsApp Quick Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full text-white"
          >
            <FaWhatsapp className="text-2xl" />
            <div className="text-left">
              <div className="text-xs opacity-80">Quick Help on WhatsApp</div>
              <div className="font-bold">+91 XXXXX XXXXX</div>
            </div>
          </motion.div>

          {/* Urgency Message */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="mt-8 text-white/90 text-sm"
          >
            ⚡ Limited slots available! Book now to secure your preferred time slot
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
