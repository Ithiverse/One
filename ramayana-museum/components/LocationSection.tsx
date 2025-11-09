'use client'

import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaDirections, FaCar, FaTrain, FaPlane } from 'react-icons/fa'

export default function LocationSection() {
  const contactInfo = [
    {
      icon: <FaMapMarkerAlt className="text-2xl" />,
      title: 'Address',
      detail: 'Near Ram Mandir, Ayodhya',
      subdetail: 'Uttar Pradesh - 224123',
    },
    {
      icon: <FaPhone className="text-2xl" />,
      title: 'Phone',
      detail: '+91 XXXXX XXXXX',
      subdetail: 'Available 9 AM - 7 PM',
    },
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: 'Email',
      detail: 'info@ramayanamuseum.com',
      subdetail: 'We reply within 24 hours',
    },
    {
      icon: <FaClock className="text-2xl" />,
      title: 'Opening Hours',
      detail: '9:00 AM - 7:00 PM',
      subdetail: 'Open all 7 days',
    },
  ]

  const directions = [
    {
      icon: <FaCar className="text-3xl" />,
      mode: 'By Car',
      details: [
        'From Lucknow: 2.5 hours (135 km)',
        'From Varanasi: 3.5 hours (200 km)',
        'Free parking available',
      ],
    },
    {
      icon: <FaTrain className="text-3xl" />,
      mode: 'By Train',
      details: [
        'Ayodhya Cantt Railway Station: 10 km',
        'Auto/Taxi available outside station',
        'Direct trains from major cities',
      ],
    },
    {
      icon: <FaPlane className="text-3xl" />,
      mode: 'By Air',
      details: [
        'Ayodhya Airport (Upcoming)',
        'Lucknow Airport: 140 km',
        'Varanasi Airport: 200 km',
      ],
    },
  ]

  return (
    <section id="location" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-blue-100 rounded-full mb-6">
            <span className="text-blue-600 font-bold text-sm">📍 LOCATION</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-royal-800 mb-4">
            Plan Your
            <span className="heading-gradient block">Visit to Ayodhya</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Located in the heart of Ayodhya, just minutes from the historic Ram Mandir
          </p>
        </motion.div>

        {/* Map and Contact Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-xl border border-gray-200"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28556.03515625!2d82.1998!3d26.7997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399a07937e6d2823%3A0x5fc8f683b17f222b!2sAyodhya%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-saffron-500 to-gold-500 rounded-full flex items-center justify-center text-white">
                  {info.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">{info.title}</h3>
                  <p className="text-gray-700">{info.detail}</p>
                  <p className="text-sm text-gray-500">{info.subdetail}</p>
                </div>
              </div>
            ))}

            {/* Get Directions Button */}
            <button className="w-full btn-primary flex items-center justify-center space-x-2 mt-6">
              <FaDirections />
              <span>Get Directions</span>
            </button>
          </motion.div>
        </div>

        {/* How to Reach */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-black text-royal-800 text-center mb-8">
            How to Reach
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {directions.map((direction, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200 hover:shadow-xl transition-shadow"
              >
                <div className="text-saffron-500 mb-4">{direction.icon}</div>
                <h4 className="text-xl font-bold text-gray-800 mb-4">{direction.mode}</h4>
                <ul className="space-y-2">
                  {direction.details.map((detail, i) => (
                    <li key={i} className="text-gray-600 text-sm flex items-start">
                      <span className="text-saffron-500 mr-2">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Distance from Landmarks */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-8 bg-gradient-to-r from-purple-900 to-royal-900 rounded-3xl text-white"
        >
          <h3 className="text-2xl font-bold text-center mb-6">Distance from Key Landmarks</h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl mb-2">🛕</div>
              <div className="font-bold text-lg">Ram Mandir</div>
              <div className="text-gray-300">2.3 km</div>
            </div>
            <div>
              <div className="text-4xl mb-2">🚉</div>
              <div className="font-bold text-lg">Railway Station</div>
              <div className="text-gray-300">10 km</div>
            </div>
            <div>
              <div className="text-4xl mb-2">🏨</div>
              <div className="font-bold text-lg">City Center</div>
              <div className="text-gray-300">3.5 km</div>
            </div>
            <div>
              <div className="text-4xl mb-2">🛣️</div>
              <div className="font-bold text-lg">NH27 Highway</div>
              <div className="text-gray-300">5 km</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
