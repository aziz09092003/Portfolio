'use client'

import { motion } from 'framer-motion'
import { 
  Code2, 
  Blocks, 
  Wallet, 
  Network, 
  Database, 
  Lock,
  FileCode,
  Globe,
  Coins,
  Layers,
  GitBranch,
  Shield
} from 'lucide-react'

interface Skill {
  name: string
  icon: any
  level: number
  color: string
}

const skills: Skill[] = [
  { name: 'Solidity', icon: FileCode, level: 90, color: 'from-blue-500 to-purple-500' },
  { name: 'Web3.js', icon: Code2, level: 85, color: 'from-cyan-500 to-blue-500' },
  { name: 'Ethers.js', icon: Blocks, level: 85, color: 'from-purple-500 to-pink-500' },
  { name: 'Smart Contracts', icon: Lock, level: 92, color: 'from-green-500 to-teal-500' },
  { name: 'React.js', icon: Globe, level: 88, color: 'from-orange-500 to-red-500' },
  { name: 'Node.js', icon: Database, level: 80, color: 'from-yellow-500 to-orange-500' },
  { name: 'Hardhat', icon: Network, level: 90, color: 'from-indigo-500 to-purple-500' },
  { name: 'Remix', icon: Layers, level: 92, color: 'from-pink-500 to-rose-500' },
  { name: 'MetaMask', icon: Wallet, level: 95, color: 'from-amber-500 to-orange-500' },
  { name: 'Python', icon: Code2, level: 75, color: 'from-teal-500 to-cyan-500' },
  { name: 'JavaScript', icon: GitBranch, level: 88, color: 'from-violet-500 to-purple-500' },
  { name: 'MySQL', icon: Database, level: 80, color: 'from-emerald-500 to-green-500' }
]

const blockchains = [
  { name: 'Git & GitHub', color: 'bg-orange-500' },
  { name: 'VS Code', color: 'bg-blue-500' },
  { name: 'Docker', color: 'bg-cyan-500' },
  { name: 'Hardhat', color: 'bg-yellow-500' },
  { name: 'Remix', color: 'bg-purple-500' },
  { name: 'MetaMask', color: 'bg-orange-600' },
  { name: 'Ganache', color: 'bg-amber-500' },
  { name: 'Foundry', color: 'bg-red-500' },
  { name: 'Truffle', color: 'bg-brown-500' }
]

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-3 sm:mb-4 mesh-gradient-text">
            Tech Stack
          </h2>
          <p className="text-gray-400 text-base sm:text-lg px-4">
            Cutting-edge Web3 technologies and frameworks
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, rotateY: 10 }}
                className="glassmorphic rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:neon-glow-cyan transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br ${skill.color} flex items-center justify-center mb-3 sm:mb-4`}
                >
                  <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </motion.div>
                
                <h3 className="font-semibold mb-2 text-sm sm:text-base">{skill.name}</h3>
                
                {/* Progress Bar */}
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.05 }}
                    className={`h-full bg-gradient-to-r ${skill.color}`}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-2">{skill.level}%</p>
              </motion.div>
            )
          })}
        </div>

        {/* Blockchain Networks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glassmorphic rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Supported Tools</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {blockchains.map((chain, index) => (
              <motion.div
                key={chain.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="glassmorphic px-6 py-3 rounded-full flex items-center gap-3 cursor-pointer"
              >
                <div className={`w-3 h-3 rounded-full ${chain.color} animate-pulse`} />
                <span className="font-semibold">{chain.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
