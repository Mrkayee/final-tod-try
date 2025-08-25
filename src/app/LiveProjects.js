'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Calendar, Users } from 'lucide-react'
import AnimatedSection from './ui/AnimatedSection'

export default function LiveProjects() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  const projects = [
    {
      name: "Journeyan",
      category: "Travel Platform",
      status: "Active",
      desc: "Revolutionary travel experiences that transform consciousness",
      metrics: { users: "10K+", launched: "2024" },
      image: "/api/placeholder/400/250"
    },
    {
      name: "Coin Lab", 
      category: "Crypto Research",
      status: "Development",
      desc: "Next-generation blockchain protocols for decentralized governance",
      metrics: { research: "50+", launched: "Q2 2025" },
      image: "/api/placeholder/400/250"
    },
    {
      name: "Anon Superstar",
      category: "Digital Identity",
      status: "Beta",
      desc: "Anonymous celebrity platform redefining fame and influence",
      metrics: { creators: "500+", launched: "2024" },
      image: "/api/placeholder/400/250"
    }
  ]

  return (
    <AnimatedSection className="min-h-screen py-20">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-sacred text-6xl text-gradient mb-8">Live Projects</h2>
          <p className="text-xl text-kalki-silver max-w-3xl mx-auto">
            Active manifestations of The Kalki vision, reshaping industries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group cyber-border bg-kalki-gray/20 backdrop-blur-sm overflow-hidden hover:bg-kalki-red/5 transition-all duration-500"
            >
              {/* Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-kalki-red/20 to-kalki-gray/20 relative overflow-hidden">
                <div className="absolute inset-0 cyber-grid opacity-20"></div>
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 text-xs font-cyber rounded-full ${
                    project.status === 'Active' ? 'bg-green-500/20 text-green-300' :
                    project.status === 'Beta' ? 'bg-yellow-500/20 text-yellow-300' :
                    'bg-blue-500/20 text-blue-300'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-cyber text-xl text-kalki-white mb-1">{project.name}</h3>
                    <p className="text-kalki-red text-sm">{project.category}</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-kalki-silver group-hover:text-kalki-red transition-colors cursor-pointer" />
                </div>

                <p className="text-kalki-silver mb-6 leading-relaxed">{project.desc}</p>

                {/* Metrics */}
                <div className="flex justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-kalki-red" />
                    <span className="text-kalki-silver">
                      {project.metrics.users || project.metrics.research || project.metrics.creators}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-kalki-red" />
                    <span className="text-kalki-silver">{project.metrics.launched}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
