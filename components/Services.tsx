'use client'

import { motion } from 'framer-motion'
import { Code, Sparkles, Shield, Zap, Rocket, Users } from 'lucide-react'

interface Service {
  id: number
  icon: any
  title: string
  description: string
  features: string[]
  color: string
}

const services: Service[] = [
  {
    id: 1,
    icon: Code,
    title: 'Smart Contract Development',
    description: 'Custom smart contracts built with security and efficiency in mind.',
    features: ['ERC20/721/1155 Tokens', 'DeFi Protocols', 'DAO Mechanisms', 'Upgradeable Contracts'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    icon: Sparkles,
    title: 'DApp Development',
    description: 'Full-stack decentralized applications with seamless user experience.',
    features: ['Web3 Integration', 'Wallet Connection', 'Real-time Updates', 'Responsive Design'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    icon: Shield,
    title: 'DeFi Development',
    description: 'Build decentralized finance protocols with advanced trading and yield features.',
    features: ['DEX & AMM', 'Lending Protocols', 'Yield Farming', 'Liquidity Pools'],
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 4,
    icon: Zap,
    title: 'Blockchain Integration',
    description: 'Seamless integration of blockchain functionality into existing systems.',
    features: ['API Development', 'Oracle Integration', 'Cross-chain Solutions', 'Payment Systems'],
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 5,
    icon: Rocket,
    title: 'NFT Solutions',
    description: 'Complete NFT ecosystem development from minting to marketplace.',
    features: ['NFT Marketplace', 'Minting Platform', 'Royalty Systems', 'Metadata Storage'],
    color: 'from-red-500 to-pink-500'
  },
  {
    id: 6,
    icon: Users,
    title: 'Web3 Consulting',
    description: 'Strategic guidance for your blockchain and Web3 initiatives.',
    features: ['Technology Selection', 'Architecture Design', 'Team Training', 'Roadmap Planning'],
    color: 'from-indigo-500 to-purple-500'
  }
]

export default function Services() {
  return (
    <section className="py-16 sm:py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-3 sm:mb-4 mesh-gradient-text">
            Services
          </h2>
          <p className="text-gray-400 text-base sm:text-lg px-4">
            Comprehensive Web3 solutions tailored to your needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="glassmorphic rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:neon-glow-violet transition-all duration-300 group"
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 sm:mb-6 group-hover:shadow-2xl`}
                >
                  <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                </motion.div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3">{service.title}</h3>

                {/* Description */}
                <p className="text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">{service.description}</p>

                {/* Features */}
                <ul className="space-y-1.5 sm:space-y-2">
                  {service.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                      className="flex items-center gap-2 text-xs sm:text-sm text-gray-300"
                    >
                      <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r ${service.color}`} />
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.a
                  href="#contact"
                  whileHover={{ x: 5 }}
                  className={`mt-4 sm:mt-6 text-xs sm:text-sm font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent hover:opacity-80 transition-opacity inline-block cursor-pointer`}
                >
                  Learn More →
                </motion.a>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
