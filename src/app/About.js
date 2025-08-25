'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import AnimatedSection from './ui/AnimatedSection'

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  const timelineEvents = [
    { year: "2024", title: "Genesis", desc: "The vision crystallizes in the digital void" },
    { year: "2025", title: "Emergence", desc: "First protocols activated across multiple dimensions" },
    { year: "2026", title: "Expansion", desc: "Global network of creators and visionaries unite" },
    { year: "2030", title: "Transcendence", desc: "The new paradigm becomes reality" }
  ]

  return (
    <AnimatedSection className="min-h-screen py-20 relative">
      <div className="container mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-sacred text-6xl text-gradient mb-8">The Philosophy</h2>
          <p className="text-xl text-kalki-silver max-w-4xl mx-auto leading-relaxed">
            We are the convergence of ancient wisdom and cutting-edge technology. 
            The Kalki represents the eternal cycle of destruction and creation, 
            manifesting in the digital realm to birth a new era of human potential.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-6xl mx-auto">
          <h3 className="font-cyber text-3xl text-kalki-red mb-12 text-center">EVOLUTIONARY TIMELINE</h3>
          
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-kalki-red to-transparent"></div>
            
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-center mb-16 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <div className="cyber-border p-6 bg-kalki-gray/50 backdrop-blur-sm">
                    <h4 className="font-cyber text-2xl text-kalki-red mb-2">{event.year}</h4>
                    <h5 className="font-sacred text-xl mb-3">{event.title}</h5>
                    <p className="text-kalki-silver">{event.desc}</p>
                  </div>
                </div>
                
                {/* Center Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-kalki-red rounded-full kalki-glow"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
