'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Send, Briefcase, Phone } from 'lucide-react'
import AnimatedSection from './ui/AnimatedSection'

export default function Revolution() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  const forms = [
    {
      title: "Collaborate",
      icon: Send,
      desc: "Partner with us on revolutionary projects",
      fields: ["Name", "Company", "Project Vision", "Email"]
    },
    {
      title: "Join Us",
      icon: Briefcase, 
      desc: "Become part of The Kalki collective",
      fields: ["Name", "Role", "Portfolio", "Email"]
    },
    {
      title: "Book Us",
      icon: Phone,
      desc: "Engage our services for your transformation",
      fields: ["Name", "Service Needed", "Timeline", "Email"]
    }
  ]

  return (
    <AnimatedSection className="min-h-screen py-20 bg-kalki-black/70">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-sacred text-6xl text-gradient mb-8">Join the Revolution</h2>
          <p className="text-xl text-kalki-silver max-w-3xl mx-auto">
            Ready to transcend the ordinary? Choose your path into The Kalki ecosystem
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {forms.map((form, index) => {
            const Icon = form.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="cyber-border bg-kalki-gray/20 backdrop-blur-sm p-8"
              >
                <div className="text-center mb-8">
                  <Icon className="w-12 h-12 text-kalki-red mx-auto mb-4" />
                  <h3 className="font-cyber text-2xl text-kalki-white mb-2">{form.title}</h3>
                  <p className="text-kalki-silver">{form.desc}</p>
                </div>

                <form className="space-y-4">
                  {form.fields.map((field, fieldIndex) => (
                    <div key={fieldIndex}>
                      <label className="block text-sm font-cyber text-kalki-silver mb-2">
                        {field}
                      </label>
                      {field.includes('Vision') || field.includes('Portfolio') || field.includes('Timeline') ? (
                        <textarea
                          className="w-full px-4 py-3 bg-kalki-void/50 border border-kalki-red/30 focus:border-kalki-red focus:outline-none text-kalki-white placeholder-kalki-silver/50 resize-none"
                          rows="3"
                          placeholder={`Enter your ${field.toLowerCase()}...`}
                        />
                      ) : (
                        <input
                          type={field === 'Email' ? 'email' : 'text'}
                          className="w-full px-4 py-3 bg-kalki-void/50 border border-kalki-red/30 focus:border-kalki-red focus:outline-none text-kalki-white placeholder-kalki-silver/50"
                          placeholder={`Enter your ${field.toLowerCase()}...`}
                        />
                      )}
                    </div>
                  ))}
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full cyber-border px-6 py-3 bg-kalki-red hover:bg-kalki-crimson transition-all duration-300 mt-6"
                  >
                    <span className="font-cyber text-kalki-white">INITIATE {form.title.toUpperCase()}</span>
                  </motion.button>
                </form>
              </motion.div>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}
