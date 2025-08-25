'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Twitter, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  const [currentQuote, setCurrentQuote] = useState(0)
  
  const quotes = [
    "\"The future belongs to those who transcend the present\" - The Kalki Manifesto",
    "\"Where consciousness meets code, magic happens\" - Digital Vedas",
    "\"We are the bridge between what was and what will be\" - Cyber Sutras",
    "\"In the convergence of myth and technology, we find truth\" - Sacred Algorithms"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="bg-kalki-black border-t border-kalki-red/30 py-16">
      <div className="container mx-auto px-6">
        {/* Rotating Quote */}
        <motion.div
          key={currentQuote}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-sacred text-xl text-kalki-silver italic max-w-4xl mx-auto">
            {quotes[currentQuote]}
          </p>
        </motion.div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-sacred text-3xl text-gradient mb-4">The Kalki</h3>
            <p className="text-kalki-silver mb-6 leading-relaxed">
              A cyber-spiritual empire bridging ancient wisdom and future technology. 
              We are the architects of tomorrow, building bridges between realms.
            </p>
            <div className="flex space-x-4">
              <Twitter className="w-6 h-6 text-kalki-silver hover:text-kalki-red cursor-pointer transition-colors" />
              <Instagram className="w-6 h-6 text-kalki-silver hover:text-kalki-red cursor-pointer transition-colors" />
              <Linkedin className="w-6 h-6 text-kalki-silver hover:text-kalki-red cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cyber text-lg text-kalki-white mb-4">NAVIGATE</h4>
            <ul className="space-y-2">
              {['About', 'Ecosystem', 'Projects', 'Revolution', 'Manifesto'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-kalki-silver hover:text-kalki-red transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-cyber text-lg text-kalki-white mb-4">CONNECT</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-kalki-red" />
                <span className="text-kalki-silver">contact@thekalki.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-kalki-red" />
                <span className="text-kalki-silver">+1 (555) 123-KALKI</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-kalki-red" />
                <span className="text-kalki-silver">Global • Digital • Infinite</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-kalki-red/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-kalki-silver text-sm">
            © 2025 The Kalki Empire. All dimensions reserved.
          </p>
          <p className="text-kalki-silver text-sm mt-4 md:mt-0">
            Built with consciousness • Powered by vision
          </p>
        </div>
      </div>
    </footer>
  )
}
