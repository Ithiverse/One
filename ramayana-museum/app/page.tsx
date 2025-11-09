'use client'

import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import TimelineSection from '@/components/TimelineSection'
import BookingWidget from '@/components/BookingWidget'
import GallerySection from '@/components/GallerySection'
import TestimonialsSection from '@/components/TestimonialsSection'
import StatsSection from '@/components/StatsSection'
import FacilitiesSection from '@/components/FacilitiesSection'
import LocationSection from '@/components/LocationSection'
import CTASection from '@/components/CTASection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <TimelineSection />
      <BookingWidget />
      <GallerySection />
      <FacilitiesSection />
      <TestimonialsSection />
      <LocationSection />
      <CTASection />
    </>
  )
}
