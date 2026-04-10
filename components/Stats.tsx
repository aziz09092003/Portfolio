'use client'

import { motion } from 'framer-motion'
import { Code2, Rocket, Users, Trophy } from 'lucide-react'

const stats = [
  { icon: Code2, value: '50+', label: 'Smart Contracts Deployed' },
  { icon: Rocket, value: '15+', label: 'DApps Launched' },
  { icon: Users, value: '100K+', label: 'Active Users' },
  { icon: Trophy, value: '$5M+', label: 'Total Value Locked' }
]

export default function Stats() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="glassmorphic rounded-2xl p-6 text-center hover:neon-glow-cyan transition-all duration-300"
              >
                <IconComponent className="w-8 h-8 mx-auto mb-3 text-neon-cyan" />
                <div className="text-3xl md:text-4xl font-bold mb-2 mesh-gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
