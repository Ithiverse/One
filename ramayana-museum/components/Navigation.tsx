'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FaBars, FaTimes, FaTicketAlt } from 'react-icons/fa'
import { MdLanguage } from 'react-icons/md'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [language, setLanguage] = useState<'en' | 'hi'>('en')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Home', labelHi: 'होम', href: '/' },
    { label: 'The Museum', labelHi: 'म्यूज़ियम', href: '#about' },
    { label: 'Gallery', labelHi: 'गैलरी', href: '#gallery' },
    { label: 'Plan Visit', labelHi: 'यात्रा योजना', href: '#location' },
    { label: 'Contact', labelHi: 'संपर्क', href: '#contact' },
  ]

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en')
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass-nav shadow-lg py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container-custom flex items-center justify-between px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-saffron-500 to-gold-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <span className="text-2xl">🏛️</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-royal-600 leading-tight">
                {language === 'en' ? 'Ramayana' : 'रामायण'}
              </span>
              <span className="text-xs text-gray-600 font-medium">
                {language === 'en' ? 'Wax Museum' : 'वैक्स म्यूज़ियम'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="text-gray-700 hover:text-saffron-500 font-semibold transition-colors relative group"
              >
                {language === 'en' ? item.label : item.labelHi}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-saffron-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 px-3 py-2 rounded-full border-2 border-gray-300 hover:border-saffron-500 transition-colors"
            >
              <MdLanguage className="text-xl" />
              <span className="text-sm font-semibold">{language === 'en' ? 'HI' : 'EN'}</span>
            </button>
            
            <Link href="#book" className="btn-primary flex items-center space-x-2">
              <FaTicketAlt />
              <span>{language === 'en' ? 'Book Tickets' : 'टिकट बुक करें'}</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-2xl text-royal-600 hover:text-saffron-500 transition-colors"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-200 shadow-lg"
          >
            <div className="container-custom px-4 py-4 space-y-4">
              {navItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-gray-700 hover:text-saffron-500 font-semibold transition-colors"
                >
                  {language === 'en' ? item.label : item.labelHi}
                </Link>
              ))}
              
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <button
                  onClick={toggleLanguage}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border-2 border-gray-300"
                >
                  <MdLanguage className="text-xl" />
                  <span className="font-semibold">
                    {language === 'en' ? 'Switch to Hindi' : 'Switch to English'}
                  </span>
                </button>
                
                <Link
                  href="#book"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <FaTicketAlt />
                  <span>{language === 'en' ? 'Book Tickets' : 'टिकट बुक करें'}</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Spacer to prevent content from hiding under fixed nav */}
      <div className="h-20"></div>
    </>
  )
}
