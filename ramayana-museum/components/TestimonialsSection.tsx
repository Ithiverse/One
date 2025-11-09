'use client'

import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa'

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      nameHi: 'राजेश कुमार',
      location: 'Mumbai',
      rating: 5,
      review: 'Amazing experience! The wax figures are incredibly lifelike. My children loved learning about Ramayana through this interactive museum.',
      avatar: '👨',
    },
    {
      name: 'Priya Sharma',
      nameHi: 'प्रिया शर्मा',
      location: 'Delhi',
      rating: 5,
      review: 'A must-visit in Ayodhya! The Kerala architecture is stunning, and the food court has delicious sattvic food. Perfect for families.',
      avatar: '👩',
    },
    {
      name: 'Amit Patel',
      nameHi: 'अमित पटेल',
      location: 'Ahmedabad',
      rating: 5,
      review: 'Beautifully curated! Each scene from Ramayana is depicted with amazing detail. The audio guide made it even more engaging.',
      avatar: '👨‍💼',
    },
    {
      name: 'Kavita Reddy',
      nameHi: 'कविता रेड्डी',
      location: 'Bangalore',
      rating: 5,
      review: 'Wonderful place for kids to learn about our culture. The staff was helpful and the facilities were clean and well-maintained.',
      avatar: '👩‍🦰',
    },
    {
      name: 'Suresh Verma',
      nameHi: 'सुरेश वर्मा',
      location: 'Lucknow',
      rating: 5,
      review: 'Highly recommended! Just 10 minutes from Ram Mandir. The VIP experience with guided tour was worth every rupee.',
      avatar: '👴',
    },
    {
      name: 'Anita Singh',
      nameHi: 'अनीता सिंह',
      location: 'Varanasi',
      rating: 5,
      review: 'Incredible craftsmanship on the wax figures. It felt like stepping into the actual Ramayana. Will definitely visit again!',
      avatar: '👵',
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
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-yellow-100 rounded-full mb-6">
            <span className="text-yellow-600 font-bold text-sm">⭐ TESTIMONIALS</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-royal-800 mb-4">
            What Our
            <span className="heading-gradient block">Visitors Say</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Over 50,000+ happy visitors have experienced the magic
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow border border-gray-100"
            >
              {/* Rating Stars */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-lg" />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.review}"
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                <div className="w-12 h-12 bg-gradient-to-br from-saffron-400 to-gold-500 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-gray-800">{testimonial.name}</div>
                  <div className="text-sm font-devanagari text-gray-500">{testimonial.nameHi}</div>
                  <div className="text-xs text-gray-500">{testimonial.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center space-x-3 bg-white px-8 py-4 rounded-full shadow-lg">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400 text-xl" />
              ))}
            </div>
            <div className="text-left">
              <div className="text-2xl font-black text-gray-800">4.9/5</div>
              <div className="text-sm text-gray-600">Based on 1,200+ reviews</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
