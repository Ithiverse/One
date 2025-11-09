'use client'

import { motion } from 'framer-motion'
import { FaUtensils, FaChild, FaWheelchair, FaCamera, FaWifi, FaParking, FaShoppingBag, FaHeadphones } from 'react-icons/fa'
import { MdSecurity } from 'react-icons/md'

export default function FacilitiesSection() {
  const facilities = [
    {
      icon: <FaUtensils className="text-4xl" />,
      title: 'Food Court',
      titleHi: 'फूड कोर्ट',
      description: 'Sattvic vegetarian menu aligned with pilgrimage theme',
      details: 'Average spend ₹150-200 per person',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: <FaChild className="text-4xl" />,
      title: 'Play Area',
      titleHi: 'खेल क्षेत्र',
      description: 'Supervised children\'s play zone for families',
      details: '₹100 for 30 minutes',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <FaShoppingBag className="text-4xl" />,
      title: 'Gift Shop',
      titleHi: 'उपहार की दुकान',
      description: 'Take home souvenirs and Ramayana memorabilia',
      details: 'Books, miniatures, handicrafts',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <FaHeadphones className="text-4xl" />,
      title: 'Audio Guides',
      titleHi: 'ऑडियो गाइड',
      description: 'Available in Hindi and English',
      details: '50 devices available',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <FaWheelchair className="text-4xl" />,
      title: 'Wheelchair Accessible',
      titleHi: 'व्हीलचेयर सुलभ',
      description: 'Fully accessible for differently-abled visitors',
      details: 'Ramps and wide corridors',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: <FaCamera className="text-4xl" />,
      title: 'Photography Allowed',
      titleHi: 'फोटोग्राफी की अनुमति',
      description: 'Capture memories with wax figures',
      details: 'No flash photography',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: <FaWifi className="text-4xl" />,
      title: 'Free WiFi',
      titleHi: 'मुफ्त वाईफाई',
      description: 'Stay connected throughout your visit',
      details: 'High-speed internet',
      color: 'from-teal-500 to-cyan-500',
    },
    {
      icon: <FaParking className="text-4xl" />,
      title: 'Free Parking',
      titleHi: 'मुफ्त पार्किंग',
      description: 'Ample parking space available',
      details: 'Car, bike & bus parking',
      color: 'from-gray-500 to-gray-700',
    },
    {
      icon: <MdSecurity className="text-4xl" />,
      title: 'CCTV Security',
      titleHi: 'सीसीटीवी सुरक्षा',
      description: '24/7 monitored security',
      details: '15-20 cameras installed',
      color: 'from-red-500 to-rose-600',
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-green-100 rounded-full mb-6">
            <span className="text-green-600 font-bold text-sm">🏛️ FACILITIES</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-royal-800 mb-4">
            Complete
            <span className="heading-gradient block">Day Experience</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Museum + Food Court + Play Area = Perfect family destination
          </p>
        </motion.div>

        {/* Facilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-white p-6 border border-gray-200 hover:shadow-2xl transition-all duration-300"
            >
              {/* Icon with gradient background */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${facility.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                {facility.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-800 mb-1">{facility.title}</h3>
              <p className="text-sm font-devanagari text-gold-600 mb-3">{facility.titleHi}</p>
              <p className="text-gray-700 leading-relaxed mb-2">{facility.description}</p>
              <p className="text-sm text-gray-500">{facility.details}</p>

              {/* Hover glow effect */}
              <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${facility.color} opacity-0 group-hover:opacity-20 rounded-full blur-2xl transition-opacity duration-500`}></div>
            </motion.div>
          ))}
        </div>

        {/* Operating Hours Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-royal-900 to-purple-900 rounded-3xl p-8 text-white"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl mb-2">🕐</div>
              <h3 className="text-xl font-bold mb-2">Operating Hours</h3>
              <p className="text-gray-300">9:00 AM - 7:00 PM</p>
              <p className="text-sm text-gray-400">Open 7 days a week</p>
            </div>
            <div>
              <div className="text-4xl mb-2">⏱️</div>
              <h3 className="text-xl font-bold mb-2">Visit Duration</h3>
              <p className="text-gray-300">3-4 hours average</p>
              <p className="text-sm text-gray-400">Take your time exploring</p>
            </div>
            <div>
              <div className="text-4xl mb-2">📞</div>
              <h3 className="text-xl font-bold mb-2">Contact</h3>
              <p className="text-gray-300">+91 XXXXX XXXXX</p>
              <p className="text-sm text-gray-400">info@ramayanamuseum.com</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
