'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Film, Cpu, Wrench, Plane, BookOpen, Users } from 'lucide-react'
import AnimatedSection from './ui/AnimatedSection'

export default function Ecosystem() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  const ecosystems = [
    {
      name: "Kalki Studios",
      icon: Film,
      desc: "Cinematic universes that transcend reality",
      color: "from-red-500 to-pink-500"
    },
    {
      name: "Kalki Protocol", 
      icon: Cpu,
      desc: "AI research pushing consciousness boundaries",
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Kalki Labs",
      icon: Wrench,
      desc: "Custom manufacturing for the impossible",
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "Kalki Forge",
      icon: Plane,
      desc: "Transformative travel experiences",
      color: "from-purple-500 to-violet-500"
    },
    {
      name: "Kalki Talent",
      icon: Users,
      desc: "Developing the next generation of visionaries",
      color: "from-orange-500 to-yellow-500"
    },
    {
      name: "Kalki Vision",
      icon: BookOpen,
      desc: "Storytelling that shapes reality",
      color: "from-indigo-500 to-blue-500"
    }
  ]

  return (
    <AnimatedSection className="min-h-screen py-20 bg-kalki-black/50">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-sacred text-6xl text-gradient mb-8">The Ecosystem</h2>
          <p className="text-xl text-kalki-silver max-w-3xl mx-auto">
            Six interconnected realms, each pushing the boundaries of what's possible
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {ecosystems.map((eco, index) => {
            const Icon = eco.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100, rotateX: 45 }}
                animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotateY: 10 }}
                className="group relative cyber-border bg-kalki-gray/30 backdrop-blur-sm p-8 hover:bg-kalki-red/10 transition-all duration-500 cursor-pointer"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${eco.color} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
                
                {/* Icon */}
                <div className="relative z-10">
                  <Icon className="w-12 h-12 text-kalki-red mb-6 group-hover:animate-float" />
                  
                  {/* Content */}
                  <h3 className="font-cyber text-xl text-kalki-white mb-4">{eco.name}</h3>
                  <p className="text-kalki-silver group-hover:text-kalki-white transition-colors">
                    {eco.desc}
                  </p>
                  
                  {/* Hover Effect */}
                  <div className="absolute inset-0 border-2 border-kalki-red opacity-0 group-hover:opacity-20 transition-opacity transform rotate-45"></div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}
