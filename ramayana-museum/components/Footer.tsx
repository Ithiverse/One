'use client'

import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Museum', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Book Tickets', href: '#book' },
    { label: 'Contact', href: '#contact' },
  ]

  const usefulLinks = [
    { label: 'Visitor Guidelines', href: '#' },
    { label: 'Group Bookings', href: '#' },
    { label: 'School Programs', href: '#' },
    { label: 'Career', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ]

  const socialLinks = [
    { icon: <FaFacebookF />, href: '#', color: 'hover:bg-blue-600' },
    { icon: <FaInstagram />, href: '#', color: 'hover:bg-pink-600' },
    { icon: <FaTwitter />, href: '#', color: 'hover:bg-blue-400' },
    { icon: <FaYoutube />, href: '#', color: 'hover:bg-red-600' },
    { icon: <FaWhatsapp />, href: '#', color: 'hover:bg-green-600' },
  ]

  return (
    <footer className="bg-gradient-to-b from-royal-900 to-royal-950 text-white">
      {/* Main Footer Content */}
      <div className="container-custom section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-saffron-500 to-gold-500 rounded-full flex items-center justify-center">
                <span className="text-2xl">🏛️</span>
              </div>
              <div>
                <div className="font-bold text-xl">Ramayana</div>
                <div className="text-sm text-gray-400">Wax Museum</div>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              India's first and only Ramayana-themed wax museum, bringing the epic to life through stunning lifesize figures in beautiful Kerala architecture.
            </p>
            <p className="text-sm font-devanagari text-gray-400">
              रामायण को जीवंत करें
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-gold-400">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-saffron-400 transition-colors flex items-center space-x-2"
                  >
                    <span>→</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-gold-400">Information</h3>
            <ul className="space-y-3">
              {usefulLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-saffron-400 transition-colors flex items-center space-x-2"
                  >
                    <span>→</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-gold-400">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-saffron-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300">
                  Near Ram Mandir, Ayodhya<br />
                  Uttar Pradesh - 224123
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhone className="text-saffron-400 flex-shrink-0" />
                <a href="tel:+91XXXXXXXXXX" className="text-gray-300 hover:text-saffron-400 transition-colors">
                  +91 XXXXX XXXXX
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-saffron-400 flex-shrink-0" />
                <a href="mailto:info@ramayanamuseum.com" className="text-gray-300 hover:text-saffron-400 transition-colors">
                  info@ramayanamuseum.com
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="font-bold text-sm mb-3">Follow Us</h4>
              <div className="flex space-x-2">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 bg-white/10 rounded-full flex items-center justify-center ${social.color} transition-all duration-300 hover:scale-110`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/10 pt-12 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-3">Stay Updated</h3>
            <p className="text-gray-300 mb-6">
              Subscribe to get special offers, event updates, and Ramayana stories
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-saffron-400"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-saffron-500 text-white font-bold rounded-full hover:bg-saffron-600 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-400 text-sm text-center md:text-left">
            © {currentYear} Ramayana Wax Museum. All rights reserved.
            <span className="mx-2">|</span>
            <span className="font-devanagari">जय श्री राम</span>
          </div>
          <div className="flex items-center space-x-6 text-sm">
            <Link href="#" className="text-gray-400 hover:text-saffron-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-gray-400 hover:text-saffron-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-400 hover:text-saffron-400 transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>

      {/* Made with love */}
      <div className="bg-royal-950 py-4 text-center">
        <p className="text-gray-500 text-sm">
          Made with ❤️ for preserving Indian culture and heritage
        </p>
      </div>
    </footer>
  )
}
