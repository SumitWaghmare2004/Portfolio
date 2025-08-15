import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Download, Mail, Phone, MapPin } from 'lucide-react'
import { Button } from '../ui/button'
// import {Assests} from './components/Assests/Google_Logo'


const titles = [
  "CEO & Founder of CodeElevate Academy",
  "Co-Founder of SuPrazo Technologies",
  "Brand Ambassador of RTMNU University",
  "Campus Ambassador of Google",
  "Google & Microsoft Certified Professional",
  "World Record Holder",
  "Technical Speaker & Event Organizer"
]

export function HeroSection() {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleContact = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleWhatsApp = () => {
    window.open('https://wa.me/919665658240', '_blank')
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video Placeholder - Replace with actual HD video */}
      <div className="absolute inset-0 z-0">
        {/* Replace this div with actual video element */}
        <div className="w-full h-full bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
          {/* Animated background particles */}
          <div className="absolute inset-0">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full opacity-20"
                animate={{
                  x: [0, Math.random() * window.innerWidth],
                  y: [0, Math.random() * window.innerHeight],
                }}
                transition={{
                  duration: Math.random() * 20 + 10,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                style={{
                  left: Math.random() * 100 + '%',
                  top: Math.random() * 100 + '%',
                }}
              />
            ))}
          </div>
        </div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Image with Animated Logos */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="relative mb-8 flex justify-center"
        >
          <div className="relative">
            {/* Main Profile Image - Replace with actual image */}
            <motion.div
              className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 p-1"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(59, 130, 246, 0.5)',
                  '0 0 60px rgba(147, 51, 234, 0.8)',
                  '0 0 20px rgba(59, 130, 246, 0.5)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-full h-full rounded-full bg-gray-300 flex items-center justify-center text-4xl font-bold text-gray-600">
                {/* Replace this with actual profile image */}
                <img src="\Sumit_Photo_1.jpg" alt="Microsoft_Logo" className="w-full h-full rounded-full object-cover" />

              </div>
            </motion.div>

            {/* Animated Google Logo */}
            <motion.div
              className="absolute -top-2 -right-2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
              animate={{
                rotate: 360,
                scale: [1, 1.1, 1]
              }}
              transition={{
                rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity }
              }}
            >
              {/* Replace with actual Google SVG logo */}
              <div className="text-blue-600 font-bold text-xs">
                <img src="\Google_Logo.png" alt="Google Logo" className="w-full h-full rounded-full object-cover" />

              </div>
            </motion.div>

            {/* Animated Microsoft Logo */}
            <motion.div
              className="absolute -bottom-2 -left-2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
              animate={{
                rotate: -360,
                scale: [1, 1.1, 1]
              }}
              transition={{
                rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                scale: { duration: 2.5, repeat: Infinity }
              }}
            >
              {/* Replace with actual Microsoft SVG logo */}
              <img src="\Microsoft_Logo.png" alt="Microsoft_Logo" />

            </motion.div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          // className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-white to-purple-400 bg-clip-text text-transparent"
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-white to-purple-400 bg-clip-text text-transparent leading-tight md:leading-[1.3]"
        >
          Sumit Krishna Waghmare

        </motion.h1>


        {/* Animated Titles */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="h-20 flex items-center justify-center mb-8"
        >
          <AnimatePresence mode="wait">
            <motion.h2
              key={currentTitleIndex}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xl md:text-2xl lg:text-3xl font-light text-blue-200 text-center max-w-4xl"
            >
              {titles[currentTitleIndex]}
            </motion.h2>
          </AnimatePresence>
        </motion.div>

        {/* Location */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex items-center justify-center text-blue-200 mb-8"
        >
          <MapPin className="w-5 h-5 mr-2" />
          <span className="text-lg">Nagpur, Maharashtra, India</span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            size="lg"
            onClick={() => window.open('/resume.pdf', '_blank')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Download className="w-5 h-5 mr-2" />
            View Resume
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={handleContact}
            className="border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Mail className="w-5 h-5 mr-2" />
            Contact Me
          </Button>

          <Button
            size="lg"
            onClick={handleWhatsApp}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Phone className="w-5 h-5 mr-2" />
            WhatsApp
          </Button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={scrollToAbout}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white hover:text-blue-200 transition-colors"
          >
            <ChevronDown size={32} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}