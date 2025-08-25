'use client'
import { motion } from 'framer-motion'
import { ChevronDown, Play } from 'lucide-react'
import GeometricPattern from './ui/GeometricPattern'

export default function Landing() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 sacred-geometry opacity-5"></div>
      <GeometricPattern />
      
      {/* Central Red Orb */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute w-96 h-96 bg-gradient-radial from-kalki-red/30 to-transparent rounded-full animate-pulse-red blur-3xl"
      />

      {/* Main Content */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-center z-10 relative"
      >
        <motion.h1 
          className="font-sacred text-8xl md:text-9xl font-bold mb-8 text-gradient"
          initial={{ letterSpacing: "0.5em" }}
          animate={{ letterSpacing: "0.1em" }}
          transition={{ duration: 2 }}
        >
          THE KALKI
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-xl md:text-2xl text-kalki-silver mb-12 max-w-2xl mx-auto"
        >
          Where ancient wisdom meets digital transcendence
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
        >
          <button className="group cyber-border px-8 py-4 bg-kalki-red hover:bg-kalki-crimson transition-all duration-300 transform hover:scale-105">
            <span className="flex items-center gap-2 font-cyber text-lg">
              ENTER DOMAIN
              <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </span>
          </button>
          
          <button className="group cyber-border px-8 py-4 bg-transparent hover:bg-kalki-red/20 transition-all duration-300">
            <span className="flex items-center gap-2 font-cyber text-lg text-kalki-red">
              <Play className="w-5 h-5" />
              WATCH MANIFESTO
            </span>
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center text-kalki-silver">
          <span className="text-sm mb-2">SCROLL TO EXPLORE</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </div>
      </motion.div>
    </section>
  )
}
