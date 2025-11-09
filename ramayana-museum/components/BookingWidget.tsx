'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaTicketAlt, FaUsers, FaChild, FaUserTie, FaGraduationCap, FaCalendar } from 'react-icons/fa'

interface TicketCounts {
  adult: number
  child: number
  senior: number
  student: number
}

export default function BookingWidget() {
  const [step, setStep] = useState(1)
  const [selectedDate, setSelectedDate] = useState('')
  const [tickets, setTickets] = useState<TicketCounts>({
    adult: 2,
    child: 0,
    senior: 0,
    student: 0,
  })
  const [addons, setAddons] = useState({
    comboPass: false,
    vipExperience: false,
    audioGuide: false,
  })
  const [contactInfo, setContactInfo] = useState({
    name: '',
    email: '',
    phone: '',
    whatsapp: true,
  })

  const prices = {
    adult: 300,
    child: 200,
    senior: 250,
    student: 250,
    comboPass: 450,
    vipExperience: 500,
    audioGuide: 50,
  }

  const updateTicketCount = (type: keyof TicketCounts, change: number) => {
    setTickets(prev => ({
      ...prev,
      [type]: Math.max(0, prev[type] + change)
    }))
  }

  const calculateTotal = () => {
    let total = 0
    total += tickets.adult * prices.adult
    total += tickets.child * prices.child
    total += tickets.senior * prices.senior
    total += tickets.student * prices.student
    
    if (addons.comboPass) total += (tickets.adult + tickets.child + tickets.senior + tickets.student) * 150
    if (addons.vipExperience) total += (tickets.adult + tickets.child + tickets.senior + tickets.student) * 200
    if (addons.audioGuide) total += (tickets.adult + tickets.child + tickets.senior + tickets.student) * 50
    
    return total
  }

  const handlePayment = async () => {
    const amount = calculateTotal()
    
    // Load Razorpay script
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    document.body.appendChild(script)

    script.onload = () => {
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_xxxxxxxxxx', // Replace with actual key
        amount: amount * 100, // Amount in paise
        currency: 'INR',
        name: 'Ramayana Wax Museum',
        description: 'Museum Ticket Booking',
        image: '/logo.png',
        handler: function (response: any) {
          alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`)
          // Here you would send booking confirmation email
          console.log('Payment Response:', response)
        },
        prefill: {
          name: contactInfo.name,
          email: contactInfo.email,
          contact: contactInfo.phone,
        },
        theme: {
          color: '#FF6B35',
        },
        modal: {
          ondismiss: function() {
            console.log('Payment cancelled')
          }
        }
      }

      const rzp = new (window as any).Razorpay(options)
      rzp.open()
    }
  }

  const totalTickets = tickets.adult + tickets.child + tickets.senior + tickets.student

  return (
    <section id="book" className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-block px-4 py-2 bg-saffron-100 rounded-full mb-6">
            <span className="text-saffron-600 font-bold text-sm">🎫 BOOK YOUR VISIT</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-royal-800 mb-4">
            Plan Your
            <span className="heading-gradient block">Epic Journey</span>
          </h2>
        </motion.div>

        {/* Booking Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
        >
          {/* Progress Bar */}
          <div className="bg-gray-50 px-8 py-4">
            <div className="flex items-center justify-between max-w-2xl mx-auto">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      step >= s
                        ? 'bg-saffron-500 text-white'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`w-16 md:w-32 h-1 mx-2 transition-all ${
                        step > s ? 'bg-saffron-500' : 'bg-gray-300'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between max-w-2xl mx-auto mt-2 text-xs font-semibold text-gray-600">
              <span>Select Tickets</span>
              <span>Contact Info</span>
              <span>Payment</span>
            </div>
          </div>

          {/* Step Content */}
          <div className="p-8">
            {/* STEP 1: Select Tickets */}
            {step === 1 && (
              <div className="space-y-6">
                {/* Date Selection */}
                <div>
                  <label className="block text-lg font-bold text-gray-800 mb-3">
                    <FaCalendar className="inline mr-2" />
                    Select Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-saffron-500 focus:outline-none text-lg"
                  />
                </div>

                {/* Ticket Selection */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Select Tickets</h3>
                  
                  {/* Adult */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-3">
                    <div className="flex items-center space-x-3">
                      <FaUsers className="text-2xl text-saffron-500" />
                      <div>
                        <div className="font-bold text-gray-800">Adult</div>
                        <div className="text-sm text-gray-600">₹{prices.adult} per person</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => updateTicketCount('adult', -1)}
                        className="w-10 h-10 rounded-full bg-white border-2 border-gray-300 font-bold hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="text-xl font-bold w-8 text-center">{tickets.adult}</span>
                      <button
                        onClick={() => updateTicketCount('adult', 1)}
                        className="w-10 h-10 rounded-full bg-saffron-500 text-white font-bold hover:bg-saffron-600"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Child */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-3">
                    <div className="flex items-center space-x-3">
                      <FaChild className="text-2xl text-saffron-500" />
                      <div>
                        <div className="font-bold text-gray-800">Child (5-12 years)</div>
                        <div className="text-sm text-gray-600">₹{prices.child} per person</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => updateTicketCount('child', -1)}
                        className="w-10 h-10 rounded-full bg-white border-2 border-gray-300 font-bold hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="text-xl font-bold w-8 text-center">{tickets.child}</span>
                      <button
                        onClick={() => updateTicketCount('child', 1)}
                        className="w-10 h-10 rounded-full bg-saffron-500 text-white font-bold hover:bg-saffron-600"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Senior */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-3">
                    <div className="flex items-center space-x-3">
                      <FaUserTie className="text-2xl text-saffron-500" />
                      <div>
                        <div className="font-bold text-gray-800">Senior (60+)</div>
                        <div className="text-sm text-gray-600">₹{prices.senior} per person</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => updateTicketCount('senior', -1)}
                        className="w-10 h-10 rounded-full bg-white border-2 border-gray-300 font-bold hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="text-xl font-bold w-8 text-center">{tickets.senior}</span>
                      <button
                        onClick={() => updateTicketCount('senior', 1)}
                        className="w-10 h-10 rounded-full bg-saffron-500 text-white font-bold hover:bg-saffron-600"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Student */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-3">
                    <div className="flex items-center space-x-3">
                      <FaGraduationCap className="text-2xl text-saffron-500" />
                      <div>
                        <div className="font-bold text-gray-800">Student (with ID)</div>
                        <div className="text-sm text-gray-600">₹{prices.student} per person</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => updateTicketCount('student', -1)}
                        className="w-10 h-10 rounded-full bg-white border-2 border-gray-300 font-bold hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="text-xl font-bold w-8 text-center">{tickets.student}</span>
                      <button
                        onClick={() => updateTicketCount('student', 1)}
                        className="w-10 h-10 rounded-full bg-saffron-500 text-white font-bold hover:bg-saffron-600"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Add-ons */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Optional Add-ons</h3>
                  
                  <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-3 cursor-pointer">
                    <div>
                      <div className="font-bold text-gray-800">Combo Pass (Food Court)</div>
                      <div className="text-sm text-gray-600">+₹150 voucher per person</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={addons.comboPass}
                      onChange={(e) => setAddons({...addons, comboPass: e.target.checked})}
                      className="w-6 h-6"
                    />
                  </label>

                  <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-3 cursor-pointer">
                    <div>
                      <div className="font-bold text-gray-800">VIP Experience</div>
                      <div className="text-sm text-gray-600">Skip-the-line + Guided Tour + Souvenir</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={addons.vipExperience}
                      onChange={(e) => setAddons({...addons, vipExperience: e.target.checked})}
                      className="w-6 h-6"
                    />
                  </label>

                  <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer">
                    <div>
                      <div className="font-bold text-gray-800">Audio Guide</div>
                      <div className="text-sm text-gray-600">Available in Hindi & English</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={addons.audioGuide}
                      onChange={(e) => setAddons({...addons, audioGuide: e.target.checked})}
                      className="w-6 h-6"
                    />
                  </label>
                </div>

                {/* Total */}
                <div className="flex items-center justify-between p-6 bg-gradient-to-r from-saffron-500 to-gold-500 rounded-xl text-white">
                  <div>
                    <div className="text-sm opacity-90">Total Amount</div>
                    <div className="text-3xl font-black">₹{calculateTotal().toLocaleString('en-IN')}</div>
                    <div className="text-sm opacity-90">{totalTickets} ticket{totalTickets !== 1 && 's'}</div>
                  </div>
                  <button
                    onClick={() => totalTickets > 0 && selectedDate && setStep(2)}
                    disabled={totalTickets === 0 || !selectedDate}
                    className="px-8 py-3 bg-white text-saffron-600 font-bold rounded-full hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Contact Info */}
            {step === 2 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={contactInfo.name}
                    onChange={(e) => setContactInfo({...contactInfo, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-saffron-500 focus:outline-none"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-saffron-500 focus:outline-none"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-300 focus:border-saffron-500 focus:outline-none"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={contactInfo.whatsapp}
                    onChange={(e) => setContactInfo({...contactInfo, whatsapp: e.target.checked})}
                    className="w-5 h-5"
                  />
                  <span className="text-gray-700">Send ticket confirmation via WhatsApp</span>
                </label>

                <div className="flex space-x-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 border-2 border-gray-300 text-gray-700 font-bold rounded-full hover:bg-gray-50"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => contactInfo.name && contactInfo.email && contactInfo.phone && setStep(3)}
                    disabled={!contactInfo.name || !contactInfo.email || !contactInfo.phone}
                    className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue to Payment →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Payment */}
            {step === 3 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Payment Summary</h3>
                
                {/* Booking Summary */}
                <div className="bg-gray-50 rounded-xl p-6 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Date:</span>
                    <span className="font-semibold">{selectedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Tickets:</span>
                    <span className="font-semibold">{totalTickets} person{totalTickets !== 1 && 's'}</span>
                  </div>
                  {tickets.adult > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Adult × {tickets.adult}</span>
                      <span>₹{(tickets.adult * prices.adult).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  {tickets.child > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Child × {tickets.child}</span>
                      <span>₹{(tickets.child * prices.child).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  {tickets.senior > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Senior × {tickets.senior}</span>
                      <span>₹{(tickets.senior * prices.senior).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  {tickets.student > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Student × {tickets.student}</span>
                      <span>₹{(tickets.student * prices.student).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="border-t border-gray-300 pt-3 flex justify-between text-xl font-bold">
                    <span>Total:</span>
                    <span className="text-saffron-600">₹{calculateTotal().toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 border-2 border-gray-300 text-gray-700 font-bold rounded-full hover:bg-gray-50"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handlePayment}
                    className="flex-1 btn-primary flex items-center justify-center space-x-2"
                  >
                    <span>Pay ₹{calculateTotal().toLocaleString('en-IN')}</span>
                    <FaTicketAlt />
                  </button>
                </div>

                <p className="text-xs text-gray-500 text-center">
                  🔒 Secure payment powered by Razorpay. Your information is safe with us.
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Quick Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 grid md:grid-cols-3 gap-4 text-center"
        >
          <div className="p-4 bg-white rounded-xl shadow">
            <div className="text-2xl mb-2">⏰</div>
            <div className="font-bold text-gray-800">Open Daily</div>
            <div className="text-sm text-gray-600">9:00 AM - 7:00 PM</div>
          </div>
          <div className="p-4 bg-white rounded-xl shadow">
            <div className="text-2xl mb-2">📍</div>
            <div className="font-bold text-gray-800">Near Ram Mandir</div>
            <div className="text-sm text-gray-600">Ayodhya, Uttar Pradesh</div>
          </div>
          <div className="p-4 bg-white rounded-xl shadow">
            <div className="text-2xl mb-2">📞</div>
            <div className="font-bold text-gray-800">Need Help?</div>
            <div className="text-sm text-gray-600">+91 XXXXX XXXXX</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
